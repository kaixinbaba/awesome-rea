import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const origin = 'https://awesomerea.com';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
async function files(dir, prefix = '') {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) result.push(...await files(`${dir}/${entry.name}`, `${name}/`));
    else if (entry.isFile() && !['_headers', '_redirects'].includes(name)) result.push(name);
    else if (!entry.isFile()) throw new Error(`Unexpected artifact entry: ${name}`);
  }
  return result.sort();
}
const manifest = new Map(await Promise.all((await files('dist')).map(async name => [name, sha256(await readFile(`dist/${name}`))])));
assert(manifest.has('index.html') && manifest.has('zh/404.html'), 'Expected bilingual build artifact');
// Check the exact cache-busting URLs visitors load, not just the bare file URLs.
const homepage = await readFile('dist/index.html', 'utf8');
for (const name of ['styles.css', 'locale.js', 'analytics.js', 'app.js']) {
  const hash = manifest.get(name);
  assert(hash && homepage.includes(`"/${name}?v=${hash.slice(0, 12)}"`), `Missing versioned asset: ${name}`);
  manifest.set(`${name}?v=${hash.slice(0, 12)}`, hash);
}

const concurrency = 16;
const retryDelays = [3000, 5000, 8000, 12000, 15000, 15000, 20000];

async function runPool(items, worker) {
  let cursor = 0;
  const failures = [];
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const item = items[cursor++];
      try {
        await worker(item);
      } catch (error) {
        failures.push({ item, error });
      }
    }
  }));
  return failures;
}

async function verifyDeploymentMetadata() {
  if (!process.env.GITHUB_SHA) return undefined;
  const { GITHUB_SHA, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN } = process.env;
  assert(/^[a-f0-9]{40}$/.test(GITHUB_SHA), 'Invalid expected commit');
  assert(CLOUDFLARE_ACCOUNT_ID && CLOUDFLARE_API_TOKEN, 'Missing release credentials');
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/awesomerea`, {
    headers: { Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}` }, signal: AbortSignal.timeout(10000),
  });
  assert.equal(r.status, 200, 'Cloudflare project verification HTTP status');
  const data = await r.json();
  assert.equal(data.success, true, 'Cloudflare project verification failed');
  const d = data.result.canonical_deployment;
  assert.equal(d?.environment, 'production');
  assert.equal(d?.latest_stage?.status, 'success');
  assert.equal(d?.deployment_trigger?.metadata?.branch, 'main');
  assert.equal(d?.deployment_trigger?.metadata?.commit_hash, GITHUB_SHA, 'Production commit differs from this main workflow');
  return { id: d.id, commit: GITHUB_SHA };
}

function buildChecks() {
  const checks = [];
  for (const [file, hash] of manifest) {
    const path = '/' + (file.endsWith('index.html') ? file.slice(0, -10) : file);
    checks.push({
      label: path,
      run: async () => {
        const r = await fetch(origin + path, { signal: AbortSignal.timeout(10000) });
        assert.equal(r.status, 200, path);
        assert.equal(sha256(Buffer.from(await r.arrayBuffer())), hash, `Production bytes differ: ${path}`);
        if (path === '/') {
          const csp = r.headers.get('content-security-policy');
          assert(csp?.includes('https://www.googletagmanager.com') && csp.includes('https://www.google-analytics.com') && csp.includes('https://www.clarity.ms') && csp.includes('https://*.clarity.ms') && csp.includes('https://analytics.murdoku.fans') && csp.includes('https://www.pvuv.ai') && csp.includes('https://in.pvuv.ai'), 'Required analytics CSP');
          assert(csp.includes('https://pagead2.googlesyndication.com') && csp.includes('https://fundingchoicesmessages.google.com') && csp.includes('https://*.adtrafficquality.google'), 'Required AdSense/CMP CSP');
          const scriptSrc = csp.match(/script-src ([^;]+)/)?.[1] || '';
          assert(!scriptSrc.includes('unsafe-'), 'Unsafe script-src CSP');
          assert.equal(r.headers.get('x-frame-options'), 'DENY');
        }
      },
    });
  }
  for (const [path, file] of [['/missing-deployment-check', '404.html'], ['/zh/deep/missing-deployment-check', 'zh/404.html']]) {
    checks.push({
      label: `404 ${path}`,
      run: async () => {
        const r = await fetch(origin + path, { signal: AbortSignal.timeout(10000) });
        assert.equal(r.status, 404, path);
        assert.equal(sha256(Buffer.from(await r.arrayBuffer())), manifest.get(file), path);
      },
    });
  }
  checks.push({
    label: 'redirect awesomerea.pages.dev',
    run: async () => {
      const redirect = await fetch('https://awesomerea.pages.dev/zh/?deployment-check=1', { redirect: 'manual', signal: AbortSignal.timeout(10000) });
      assert.equal(redirect.status, 301);
      assert.equal(redirect.headers.get('location'), `${origin}/zh/?deployment-check=1`);
    },
  });
  return checks;
}

// Verify concurrently and retry only pending checks so one lagging edge file never restarts the whole manifest.
const startTime = Date.now();
const allChecks = buildChecks();
let pending = allChecks;
let deployment;
let metadataVerified = !process.env.GITHUB_SHA;
const maxAttempts = retryDelays.length + 1;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
  let metadataError;
  if (!metadataVerified) {
    try {
      deployment = await verifyDeploymentMetadata();
      metadataVerified = true;
    } catch (error) {
      metadataError = error;
    }
  }
  const failures = metadataVerified ? await runPool(pending, check => check.run()) : null;
  if (failures) pending = failures.map(f => f.item);
  if (metadataVerified && pending.length === 0) {
    const durationSeconds = Number(((Date.now() - startTime) / 1000).toFixed(1));
    console.log(`PASS: ${allChecks.length} production file/404/redirect checks in ${durationSeconds}s${deployment ? `; production ${deployment.id}, main ${deployment.commit}` : ''}`);
    break;
  }
  if (attempt === maxAttempts) {
    if (metadataError) throw metadataError;
    const sample = failures.slice(0, 5).map(f => f.item.label).join(', ');
    throw new Error(`${pending.length} production checks still failing after ${attempt} attempts (${sample}): ${failures[0].error.message}`, { cause: failures[0].error });
  }
  const reason = metadataError ? metadataError.message : `${pending.length} pending (${failures[0].error.message})`;
  console.error(`Production verification attempt ${attempt}/${maxAttempts}: ${reason}`);
  await delay(retryDelays[attempt - 1]);
}
