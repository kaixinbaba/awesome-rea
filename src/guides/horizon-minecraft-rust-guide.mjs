// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const horizonMinecraftRustGuide = {
  slug: 'guides/horizon-minecraft-rust-guide/',
  category: 'games',
  datePublished: '2026-12-27',
  dateModified: '2026-12-27',
  author: 'Jeff Xun',
  featuredProjects: ['horizon', 'forza-horizon1-reimagined'],
  searchTerms: 'horizon minecraft rust edition rewritten in rust lgpl 26.4.1 launcher horizonlauncher.net oxcollector hmod mods pumpkin server 极限竞速 地平线 我的世界 rust 重写 开源',
  locales: {
    en: {
      link: 'Horizon (Minecraft in Rust)',
      title: 'Horizon (Minecraft in Rust): 26.4.1, LGPL, Safety & Mods',
      description: 'Checked Dec 27, 2026: Horizon targets Minecraft 26.4.1 under LGPL-3.0-or-later, official downloads vs fake stealers, .hmod mods, and real benchmarks.',
      eyebrow: 'Project Guide',
      h1: 'Horizon guide: Minecraft in Rust, LGPL license change, fake downloads, and real benchmarks',
      lead: 'Before downloading any “Minecraft Rust Edition” installer, verify the URL. Horizon (horizon-rust/horizon, 16,169 stars) is an unofficial from-scratch Rust rewrite of Minecraft: Java Edition 26.4.1, and it moved from MIT to LGPL-3.0-or-later on November 15, 2026. In November 2026, a look-alike site (horizonlauncher.net) pushed a credential stealer named “oxcollector” disguised as the Horizon launcher. Only trust playhorizon.dev and github.com/horizon-rust/horizon/releases.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Java Edition account required. No runtime test claimed.',
      scopeText: 'All commit hashes, benchmark figures, license notes, and security advisories below come from horizon-rust/horizon (HEAD dc8643a492c0, launcher@0.2.139, Nightly 2026-12-25) checked December 27, 2026. No Mojang code or assets are distributed.',
      figures: {
        overview: {
          src: '/guides/horizon-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of Horizon: official download security and oxcollector warning, 26.4.1 nightly release line and LGPL-3.0-or-later license shift, and the three .hmod mod kinds alongside client and server benchmarks.',
          caption: 'Official sources, release status, license change, and mod model for horizon-rust/horizon. Checked December 27, 2026.',
        },
      },
      sections: [
        {
          id: 'official-sources-and-disambiguation',
          heading: '1. Real download sources, fake sites, and the Forza Horizon mix-up',
          paragraphs: [
            'Search queries for “minecraft rust” and “horizon minecraft” are noisy, and attackers know it. In docs/security.md, the Horizon maintainers document a November 2026 campaign that impersonated the project using the look-alike domain horizonlauncher.net and a fake GitHub repo. It delivered a PowerShell dropper and a Rust stealer called “oxcollector” targeting Discord tokens, browser credentials, and crypto wallets.',
            'Treat only these sources as official: playhorizon.dev (and playhorizon.dev/download), github.com/horizon-rust/horizon/releases, install scripts on dl.playhorizon.dev/install/, and discord.gg/playhorizon. Releases ship with Ed25519-signed SHA256SUMS (Nightlies add SHA256SUMS.v2.sig bound to the exact date and commit). Do not grab installers from third-party file hosts or search ads.',
            'One catalog housekeeping note too: “Horizon” here is Minecraft in Rust, not Forza Horizon 1: ReImagined (an Xbox 360 static recompilation of the 2012 racing game, also listed in Awesome REA).',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'horizon',
              note: 'Catalog card still shows 26.3 and MIT from 2026-11-02. Upstream now pins Minecraft 26.4.1 and switched to LGPL-3.0-or-later on 2026-11-15.',
            },
            {
              id: 'forza-horizon1-reimagined',
              note: 'Unrelated Xbox 360 racing recompilation (GPL-3.0-or-later) that builds locally from a 2012 Forza Horizon copy.',
            },
          ],
        },
        {
          id: 'versions-and-license',
          heading: '2. Why you see both 26.3 and 26.4.1, and why the license changed',
          paragraphs: [
            'Readers comparing older posts often stumble on conflicting numbers. research-lock.json and README.md now target Minecraft: Java Edition 26.4.1 (updated via commit c79112827764 on December 20, 2026, protocol 779, DataVersion 5141). Several docs such as docs/status.md, docs/microsoft-account.md, and the README’s Official SMP section (“any 26.3+ client”) still mention 26.3, and October/December benchmarks were run against 26.3. Check which Minecraft version a server or mod expects before launching.',
            'Release numbering shifted too. Since October 28, 2026, the game publishes Nightlies only (latest seen: Nightly 2026-12-25 · 0342a42, pre-release), while the launcher keeps semantic versions (launcher@0.2.139 on December 26, 2026). Every Nightly carries both SHA256SUMS.sig and SHA256SUMS.v2.sig so an older Nightly cannot be served as a fresh one.',
            'On licensing, PR #17111 (merged November 15, 2026) moved Horizon’s original work from MIT to GNU LGPL-3.0-or-later. Code merged before the move stays available under MIT (preserved in LICENSES/MIT.txt), and third-party dependencies keep their own licenses listed in THIRD_PARTY_NOTICES.md.',
          ],
          table: {
            headers: ['Detail', 'Older snapshot (Nov 2, 2026)', 'Current upstream (Dec 27, 2026)'],
            rows: [
              ['Minecraft target', 'Java Edition 26.3', 'Java Edition 26.4.1 (protocol 779; some docs still say 26.3)'],
              ['License', 'MIT', 'LGPL-3.0-or-later (pre-move code stays MIT)'],
              ['Game releases', 'Semver tags (e.g., v0.2.97)', 'Nightly-only since Oct 28 (Nightly 2026-12-25 · 0342a42)'],
              ['Launcher release', 'Early 0.2.x line', 'launcher@0.2.139 (Dec 26, 2026)'],
              ['Account gate', 'Microsoft account required', 'Same: must own Java Edition; no offline names'],
              ['AI development', 'Not summarized on old card', 'docs/security.md discloses AI agents author most PRs'],
            ],
          },
        },
        {
          id: 'mods-and-parity',
          heading: '3. Can Horizon run Java mods? How .hmod packages work',
          paragraphs: [
            'Regular Forge or Fabric Java jars do not run directly in the Rust engine. Instead, Horizon ships its own .hmod package format (a zip containing horizon-mod.toml, assets/, and data/) in three tiers:',
          ],
          table: {
            headers: ['Mod type', 'What sits inside .hmod', 'How it runs'],
            rows: [
              ['Content mod', 'assets/ and data/ (blocks, items, recipes, loot, tags, models, textures, worldgen)', 'Read at startup; no code runs'],
              ['Native mod', 'A Rust crate using horizon-mod-api beside its content', 'Compiled by launcher for exact game build; full speed, full trust'],
              ['WebAssembly mod', 'mod.wasm compiled from the same Rust API', 'Sandboxed with time and memory caps; no local compiler needed'],
            ],
          },
          afterParagraphs: [
            'What about running Java mods unchanged? docs/mods.md notes a separate, optional Java bridge download that is never installed or turned on by default, and says leaving beta requires MSPT and memory benchmarks against the Java client running the same mods (issue #13914).',
            'On vanilla fidelity, docs/status.md lists 0 open player-visible gaps out of the 833 found by port_ledger.py on 26.3, plus score 1 across all 14 harness subsystems (last audited October 13, 2026). Remember the caveat right inside that doc: a score of 1 means the harnesses cover and pass those tests, not that nothing else differs from vanilla, and the port ledger audit still references 26.3 while main has moved to 26.4.1.',
          ],
        },
        {
          id: 'benchmarks-honest',
          heading: '4. Published benchmarks: where Horizon wins and where it trails',
          paragraphs: [
            'The repo publishes reproducible client and server benchmarks with full JSON logs. Treat them as the maintainers’ own measurements on specific hardware rather than universal numbers:',
            'Client (October 29–30, 2026, Ryzen 7 9800X3D + RTX 5080, Windows 11, 1280×720, Horizon v0.2.97 on Vulkan vs Java 26.3 OpenGL 3.3 with and without Sodium/Lithium/FerriteCore/ImmediatelyFast): at render distances 8 and 16, average FPS ran 18% to 42% above vanilla with steady memory 38% to 46% smaller (1,082 MB vs 1,913 MB at RD 8; 1,730 MB vs 2,799 MB at RD 32) and title startup 2.4× to 2.6× faster (3.0 s vs 7.7 s at RD 8; 3.4× to 3.8× vs modded 10.8–11.1 s). One honest blemish: at RD 32 over the ocean, Horizon’s 1% and 0.1% lows fell below both vanilla and modded (155 / 68 FPS vs 236 / 99 vanilla and 325 / 117 modded).',
            'Dedicated server (December 7, 2026, Ryzen 5 5600X pinned to 4 cores / 8 threads, Linux, 100 mixed bots, view/sim distance 10): Horizon and Pumpkin (another Rust server) were the only two of five servers to hold 20.0 TPS.',
          ],
          table: {
            headers: ['Server (100 bots, 2026-12-07)', 'MSPT avg / P99', 'TPS', 'CPU %', 'RSS MB', 'Join P50 / max'],
            rows: [
              ['Horizon (Rust)', '46.7 / 61.2 ms', '20.0', '182%', '1,252', '82 / 168 ms'],
              ['Pumpkin (Rust)', '44.2 / 66.6 ms', '20.0', '242%', '1,397', '24 / 228 ms'],
              ['Paper (Java 25, 4 GB heap)', '73.9 / 131.5 ms', '14.6', '351%', '4,757', '148 / 3,008 ms'],
              ['Fabric + Lithium (Java 25)', '70.4 / 96.8 ms', '14.2', '380%', '4,284', '148 / 2,470 ms'],
              ['Vanilla (Java 25)', '74.6 / 92.7 ms', '13.4', '340%', '4,167', '130 / 2,206 ms'],
            ],
          },
          afterParagraphs: [
            'In the separate 25-bot full-speed explore pass, Horizon generated 329 new chunks/s (versus 172 Pumpkin, 79 Vanilla, 66 Fabric + Lithium, 24 Paper default), though it let average tick time slip to 56.4 ms (17.7 TPS) to push terrain out. Note also: Pumpkin ticks slightly faster up to 50 bots and starts in 0.13 s vs Horizon’s 1.56 s idle, while the servers differ in rule fidelity (Paper tweaks vanilla behavior by default).',
          ],
        },
        {
          id: 'security-limits',
          heading: '5. Security model and what to check before installing',
          paragraphs: [
            'Horizon is unusually blunt about its own supply chain in docs/security.md: maintainer-run AI agents write, review, and merge most pull requests, and signed releases go straight to players after the smoke test (no 6-hour beta anymore). As the doc puts it, hashes prove bytes came from Horizon’s pipeline, not that code is free of bugs.',
            'To run Horizon legally, you need a Microsoft account that owns Minecraft: Java Edition (no offline names), plus Windows (x64 or ARM64), macOS 12+, or Linux x86-64. Download only from playhorizon.dev or GitHub Releases, move the macOS app into Applications (and on Windows extract ZIPs or use the setup executable) so self-updates succeed, and keep Java Edition 26.4.1 prepared once via the official launcher.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/horizon/', label: 'View Horizon catalog entry' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in 5 minutes' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'Horizon（Rust 版 Minecraft）指南',
      title: 'Horizon 指南：Rust 版 Minecraft 26.4.1、LGPL 改证、防假冒与实测基准',
      description: '2026-12-27 一手核对：Horizon 目标升至 Minecraft 26.4.1、许可由 MIT 改为 LGPL-3.0-or-later，提醒 horizonlauncher.net 窃密假站并解读 .hmod 模组与跑分。',
      eyebrow: '项目指南',
      h1: 'Horizon 指南：Rust 重写 Minecraft 的版本、LGPL 改证、假站防坑与跑分真相',
      lead: '搜“Minecraft Rust Edition”准备下启动器前，先盯紧域名。horizon-rust/horizon（16,169 星）是用 Rust 从零重写 Minecraft: Java Edition 26.4.1 的非官方项目，2026 年 11 月 15 日刚从 MIT 切到 LGPL-3.0-or-later。更重要的是，2026 年 11 月出现过仿冒域名 horizonlauncher.net 和假 GitHub 仓库，投放名为 “oxcollector” 的窃密木马。请只认 playhorizon.dev 和 github.com/horizon-rust/horizon/releases。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需正版微软账号，不做运行实测。',
      scopeText: '下文提交号、跑分、许可证与安全通告均核对自 horizon-rust/horizon（HEAD dc8643a492c0、launcher@0.2.139、Nightly 2026-12-25），核查日期 2026-12-27。不提供任何 Mojang 代码或资源。',
      figures: {
        overview: {
          src: '/guides/horizon-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏总览图：Horizon 官方下载来源与 oxcollector 假站警告、26.4.1 与 LGPL-3.0-or-later 变更、以及三种 .hmod 模组和客户端/服务端实测跑分摘要。',
          caption: 'horizon-rust/horizon 官方来源、改证时间点、模组结构与跑分要点。核查日期：2026-12-27。',
        },
      },
      sections: [
        {
          id: 'official-sources-and-disambiguation',
          heading: '1. 先认准官方下载源，避开窃密假站和“地平线”混淆',
          paragraphs: [
            '“minecraft rust”“horizon minecraft”这类词热度高，假站盯得很紧。上游在 docs/security.md 里专门记下了 2026 年 11 月的一波仿冒攻击：攻击者用相似域名 horizonlauncher.net 和假 GitHub 仓库投放 PowerShell 下载器与 Rust 窃密程序 “oxcollector”，专偷 Discord 令牌、浏览器凭证和加密钱包。',
            '官方认可的入口只有四个：playhorizon.dev（及 /download）、github.com/horizon-rust/horizon/releases、dl.playhorizon.dev/install/ 安装脚本和 discord.gg/playhorizon。正式包附带 Ed25519 签名的 SHA256SUMS，Nightly 还会多一份绑定具体日期与提交号的 SHA256SUMS.v2.sig。别碰第三方网盘或搜索广告里的同名包。',
            '另外顺带排个雷：这里说的 Horizon 是 Rust 版 Minecraft，和站内另一款赛车重编译项目 Forza Horizon 1: ReImagined（Xbox 360《极限竞速：地平线》）完全无关。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'horizon',
              note: '本站条目仍停在 2026-11-02 的 26.3 / MIT 快照；上游已迁到 26.4.1 并于 2026-11-15 切为 LGPL-3.0-or-later。',
            },
            {
              id: 'forza-horizon1-reimagined',
              note: '另一款无关的 Xbox 360 赛车重编译（GPL-3.0-or-later），需自备 2012 年原版盘文件。',
            },
          ],
        },
        {
          id: 'versions-and-license',
          heading: '2. 为什么网上同时有 26.3 和 26.4.1，许可证又为何改了',
          paragraphs: [
            '看旧帖子容易被版本号绕晕。research-lock.json 和 README.md 已切到 Minecraft: Java Edition 26.4.1（2026 年 12 月 20 日提交 c79112827764，协议 779，DataVersion 5141）。但 docs/status.md、docs/microsoft-account.md、README 的 Official SMP 段（写着 “any 26.3+ client”）以及 10 月和 12 月的基准测试仍锚定 26.3，联机或装模组前看清服主用的是哪一版。',
            '发版方式也改了。从 2026 年 10 月 28 日起游戏本体只发 Nightly（最新为 Nightly 2026-12-25 · 0342a42，预发布），启动器保留语义版本号（12 月 26 日已到 launcher@0.2.139）。每份 Nightly 同时带 SHA256SUMS.sig 和 SHA256SUMS.v2.sig，防止旧包冒充当日新包。',
            '许可证方面，PR #17111（2026 年 11 月 15 日合入）把 Horizon 原创代码从 MIT 改为 GNU LGPL-3.0-or-later。此前已合入的代码仍按 MIT 保留（见 LICENSES/MIT.txt），第三方依赖则各自沿用 THIRD_PARTY_NOTICES.md 里的原许可。',
          ],
          table: {
            headers: ['项目', '旧快照（2026-11-02）', '当前上游（2026-12-27）'],
            rows: [
              ['目标 Minecraft 版本', 'Java 版 26.3', 'Java 版 26.4.1（协议 779；部分旧文档仍写 26.3）'],
              ['开源许可证', 'MIT', 'LGPL-3.0-or-later（改证前代码保留 MIT）'],
              ['游戏发版节奏', '语义版本（如 v0.2.97）', '10-28 起仅发 Nightly（当前 2026-12-25 · 0342a42）'],
              ['启动器版本', '早期 0.2.x', 'launcher@0.2.139（2026-12-26）'],
              ['正版账号校验', '需微软账号', '不变：必须拥有 Java 版，无离线昵称模式'],
              ['AI 参与程度', '旧卡片未展开', 'docs/security.md 坦白大多数 PR 由 AI 代理编写'],
            ],
          },
        },
        {
          id: 'mods-and-parity',
          heading: '3. 能直接装 Java 版 Mod 吗？.hmod 三种形态讲清楚',
          paragraphs: [
            '传统的 Forge 或 Fabric Java jar 包不能直接在 Rust 引擎里跑。Horizon 自己定义了一套 .hmod 格式（本质是含 horizon-mod.toml、assets/ 和 data/ 的 zip），分三类：',
          ],
          table: {
            headers: ['模组类型', '.hmod 包里装什么', '怎么运行'],
            rows: [
              ['内容模组', 'assets/ 与 data/（方块、物品、配方、战利品、标签、贴图、地形）', '启动时直接读取，不含代码'],
              ['原生模组', '基于 horizon-mod-api 的 Rust crate', '启动器按当前游戏版本本地编译，性能与权限都满'],
              ['WebAssembly 模组', '同一套 Rust API 编出的 mod.wasm', '在带时间与内存限制的沙箱里跑，不用装编译器'],
            ],
          },
          afterParagraphs: [
            '如果想原封不动跑 Java Mod，docs/mods.md 提到会提供单独的可选 Java 桥接下载，默认绝不安装也不启用；它要想摘掉 Beta 标签，还得先过跟同模组 Java 客户端的 MSPT 和内存对照基准（Issue #13914）。',
            '至于还原度，docs/status.md 写着针对 26.3 的 port_ledger.py 共记录 833 个玩家可见差异，当前 0 个未关，14 个测试子系统得分全为 1（上次审计 2026-10-13）。不过文档自己也打了预防针：得分 1 只说明现有差异测试全过了，不代表游戏零差异，而且这套审计仍锚定 26.3，main 分支已经迈向 26.4.1。',
          ],
        },
        {
          id: 'benchmarks-honest',
          heading: '4. 实测跑分：赢在哪里，哪一项反而落后',
          paragraphs: [
            '仓库把客户端和服务端跑分脚本与原始 JSON 全公开了，看数字时记得对上测试机和游戏版本：',
            '客户端（2026-10-29～30，Ryzen 7 9800X3D + RTX 5080，Win11，1280×720，Horizon v0.2.97 Vulkan 对比 Java 26.3 OpenGL 3.3 与 Sodium 等四件套）：视距 8 和 16 时，平均帧率比原版高 18% 到 42%，稳态内存少 38% 到 46%（RD 8 为 1,082 MB 对 1,913 MB；RD 32 为 1,730 MB 对 2,799 MB），进标题快 2.4 到 2.6 倍（RD 8 为 3.0 秒对 7.7 秒；对比模组端 10.8–11.1 秒快 3.4 到 3.8 倍）。没遮掩的短板也有：视距 32 飞过海洋时，Horizon 的 1% 和 0.1% 低帧反而掉到原版和模组端下面（155 / 68 FPS，低于原版 236 / 99 与模组端 325 / 117）。',
            '独立服务端（2026-12-07，Ryzen 5 5600X 绑 4 核 8 线程，Linux，100 个混合机器人，视距与模拟距离 10）：五款服务端里只有 Horizon 和另一款 Rust 服务端 Pumpkin 守住了 20.0 TPS。',
          ],
          table: {
            headers: ['服务端（100 机器人，12-07）', '平均 / P99 MSPT', 'TPS', 'CPU 占用', '内存 RSS', '进服 P50 / 最慢'],
            rows: [
              ['Horizon（Rust）', '46.7 / 61.2 ms', '20.0', '182%', '1,252 MB', '82 / 168 ms'],
              ['Pumpkin（Rust）', '44.2 / 66.6 ms', '20.0', '242%', '1,397 MB', '24 / 228 ms'],
              ['Paper（Java 25，4 GB 堆）', '73.9 / 131.5 ms', '14.6', '351%', '4,757 MB', '148 / 3,008 ms'],
              ['Fabric + Lithium（Java 25）', '70.4 / 96.8 ms', '14.2', '380%', '4,284 MB', '148 / 2,470 ms'],
              ['Vanilla（Java 25）', '74.6 / 92.7 ms', '13.4', '340%', '4,167 MB', '130 / 2,206 ms'],
            ],
          },
          afterParagraphs: [
            '在另一组 25 个全速跑图机器人的吞吐测试里，Horizon 每秒生成 329 个新区块（Pumpkin 172、Vanilla 79、Fabric + Lithium 66、默认 Paper 24），代价是把平均 tick 放宽到 56.4 ms（17.7 TPS）。反过来说，50 个机器人以内 Pumpkin tick 更短，空载启动也更快（0.13 秒对 Horizon 1.56 秒），但各端对原版规则的严格程度不同（Paper 默认会改动部分原版行为）。',
          ],
        },
        {
          id: 'security-limits',
          heading: '5. 供应链实话与上手前提醒',
          paragraphs: [
            'docs/security.md 把风险讲得很直白：目前大部分 PR 由维护者驱动的 AI 代理撰写、审阅并合入，且取消了早期的 6 小时 Beta 缓冲，烟雾测试一过就推给玩家。文档明确写道：哈希只证明字节身份、签名只证明构建出自 Horizon 流水线，都不代表代码本身安全无缺陷。',
            '玩之前必须备好拥有 Minecraft: Java 版的微软账号（不支持离线昵称），系统支持 Windows（x64/ARM64）、macOS 12+ 或 Linux x86-64。只从 playhorizon.dev 或 GitHub Releases 取包，macOS 把应用拖进“应用程序”目录、Windows 解压 ZIP 或走安装器，免得自更新因只读路径失败；第一次运行前先用官方启动器备好并启动一次 Java 版 26.4.1。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/horizon/', label: '查看 Horizon 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断一个重编译仓库靠不靠谱' },
        { href: '/zh/categories/games/', label: '浏览全部游戏条目' },
      ],
    },
  },
};
