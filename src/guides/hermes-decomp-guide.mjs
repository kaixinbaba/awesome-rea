// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const hermesDecompGuide = {
  slug: 'guides/hermes-decomp-guide/',
  category: 'dev-tools',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  author: 'Jeff Xun',
  featuredProjects: ['hermes-decomp'],
  searchTerms: 'hermes decompiler hbc decompiler hbc-decompiler hermes bytecode react native mcp offline online hbc 98 hbc 99 字节码 反编译 工具',
  locales: {
    en: {
      link: 'hermes-decomp & HBC guide',
      title: 'hermes-decomp Guide: HBC 40-99, Offline CLI & v99 Bugs',
      description: 'Checked against hermes-decomp v0.2.4 (MIT, 2026-10-01): offline CLI/MCP usage, bytecode patch limits, missing Intel Mac binary, and HBC 99 bugs.',
      eyebrow: 'Tool Guide',
      h1: 'hermes-decomp guide: offline HBC decompiling, patch limits, and HBC 99 caveats',
      lead: 'If you searched for “hermes decompiler online” or “hbc-decompiler,” know three things before downloading anything. First, hbc-decompiler is actually a command from a separate project, P1sec/hermes-dec (AGPL-3.0, not listed here), not SymbioticSec/hermes-decomp. Second, SymbioticSec/hermes-decomp runs strictly locally as a Rust CLI, TUI, and MCP server; there is no hosted browser uploader. Third, while v0.2.4 parses every module on a large HBC 98 reference bundle, open community reports from November and December 2026 document silent wrong output on HBC 99.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Authorized .hbc bundles only. No runtime test claimed.',
      scopeText: 'Every release asset, flag, benchmark, and open bug cited below comes from SymbioticSec/hermes-decomp (v0.2.4, commit ad4c924, checked December 25, 2026). Open issues are community reports we have not reproduced locally.',
      figures: {
        overview: {
          src: '/guides/hermes-decomp-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Four-part diagram of SymbioticSec/hermes-decomp v0.2.4: pipeline from .hbc to JS/IR/MCP, supported read/analyze/write command groups, HBC 96 versus HBC 97-98 versus HBC 99 compatibility caveats, and install check notes including the missing macos-x86_64 archive.',
          caption: 'Checked against SymbioticSec/hermes-decomp v0.2.4 (commit ad4c924) and open issues #27, #34, #35, and PR #36 on December 25, 2026.',
        },
      },
      sections: [
        {
          id: 'offline-vs-online',
          heading: '1. Why you will not find an official web uploader',
          paragraphs: [
            'People regularly search “hermes decompiler online” expecting a drag-and-drop web form. SymbioticSec/hermes-decomp is not a web app. It ships as two Rust binaries compiled from one workspace: hermes-decomp (CLI and terminal UI) and hermes-mcp (a Model Context Protocol server for AI assistants), plus the hbc-decomp Rust crate.',
            'Running offline is usually what you want for mobile app audits you are authorized to perform, because the .hbc bundle never hits a random third-party server. One practical catch: if you wire hermes-mcp into a cloud-hosted coding assistant, any decompiled snippet or string table the model reads leaves your machine through that provider, and the server registers 7 write and audit tools (secrets, frida_hooks, emit_hasm, patch_string, inject_stub, patch_function, create_hbc) alongside its 21 analysis tools.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'hermes-decomp',
              note: 'Catalog entry matches v0.2.4 (2026-10-01, MIT). Default branch tip is ad4c924; last GitHub push recorded 2026-10-14.',
            },
          ],
        },
        {
          id: 'install-catch',
          heading: '2. Install options and one missing v0.2.4 macOS archive',
          paragraphs: [
            'Release v0.2.4 (published October 1, 2026) bundles both hermes-decomp and hermes-mcp inside each archive alongside SHA256SUMS. Before assuming prebuilt coverage matches the README table, check the actual release asset list: the README mentions macos-x86_64, yet v0.2.4 only publishes linux-x86_64, linux-arm64, macos-arm64, and windows-x86_64.',
            'On an Intel Mac, build from source with Rust 1.70 or newer via cargo build --release. If you do grab a release archive, run shasum -a 256 -c SHA256SUMS before launching it. An optional self-updater (hermes-decomp update --check) is also documented; opt into notices with HERMES_DECOMP_UPDATE_CHECK=1.',
          ],
        },
        {
          id: 'commands',
          heading: '3. Start with triage commands before decompiling the whole bundle',
          paragraphs: [
            'A real React Native bundle can hold tens of thousands of functions. Dumping the entire file to JavaScript right away slows down your first pass, so start with metadata, strings, or targeted module slices. The first run saves a <input>.hdcache file right next to the bundle (keyed by SHA-256 of both the bytecode and the binary): USAGE.md cites roughly 0.2 s cache reloads, and the v0.2.4 release notes report that --modules or --json inspections now finish in seconds instead of triggering a full rebuild after lifting the msgpack decoder depth limit.',
          ],
          table: {
            headers: ['Goal', 'Command pattern', 'Good to know'],
            rows: [
              ['Header & HBC version', 'hermes-decomp info app.hbc', 'Run versions to list opcode tables 40-99'],
              ['Search strings / refs', 'hermes-decomp xref app.hbc --query "token"', 'Works without reading millions of JS lines'],
              ['Single function or slice', 'hermes-decomp decompile app.hbc --modules 100-150', 'Add --deep for extra naming passes (slower)'],
              ['Compare two builds', 'hermes-decomp bin-diff v1.hbc v2.hbc', 'Use --stable on decompile to shrink diffs'],
              ['Audit helpers', 'secrets / frida-hooks / tui', 'frida-hooks emits before/after/agent.js + run.sh'],
              ['MCP for AI tools', 'hermes-mcp --transport http', '28 tools in source (21 read/analyze + 7 write/audit); HTTP :8744/mcp'],
            ],
          },
          afterParagraphs: [
            'Full-bundle decompile sends progress stages to stderr. Pass --no-cache if you want to skip or ignore the sidecar .hdcache file. Also note open issue #34 (November 16, 2026), which reports superlinear slowdowns on oversized Metro factory functions and flags that .hdcache can currently only be written beside the input file.',
          ],
        },
        {
          id: 'hbc-versions',
          heading: '4. HBC 98 vs HBC 99: read the open issues before trusting output',
          paragraphs: [
            'The README advertises “Supports HBC 40 to 99,” which reads like equal maturity across every version. Check the v0.2.4 release notes and open GitHub issues to see the real split:',
          ],
          table: {
            headers: ['Bytecode line', 'Decompile status (docs & issues)', 'Bytecode patch support'],
            rows: [
              ['HBC 40-96 (legacy)', 'Full opcode tables; verifiable via standalone facebook/hermes VM', 'Full: same-length & resizing string patches, asm, inject-stub, create'],
              ['HBC 97-98 (modern)', 'v0.2.4 parsed 17,781/17,781 modules in HBC 98 test bundle', 'Same-length string patches only; resize stops cleanly with error'],
              ['HBC 99 (npm release)', 'Open issues #27 & #35 report silent misdecoding on main (ad4c924)', 'Same-length only; #35/#36 note 36- vs 37-byte header mismatch'],
            ],
          },
          afterParagraphs: [
            'On HBC 98, the v0.2.4 changelog documents a jump from 2,089 unparseable modules down to 0 and unrendered { ... } bodies dropping from 370,854 to 274 on a 17,781-module reference bundle. Undeclared identifiers fell from 331,732 to 85,079, closure_N placeholders from 598,388 to 118,852, and argN parameters from 293,231 to 116,975, while line count shrank from 4.3M to 2.76M.',
            'HBC 99 (such as npm hermes-compiler@260318099.0.x) is a different story right now. On November 16, 2026, open issue #27 reported four mismatches on main (ad4c924) where the CLI exits 0 while altering meaning: a pre-release Bytecode99.json table decodes === as >=, Builtins99.json omits Symbol, eval, and setFunctionName, literal tag 0x60 reads as ByteString instead of undefined, and parse_large_header_modern still reads the removed NumCacheNewObject field. Follow-up issue #35 and unmerged PR #36 (December 18, 2026) measured that header mismatch as 37 vs 36 bytes on a 50,334-function bundle: 21,133 overflowed functions got bogus exception tables instead of 2,295, and 122 panicked in BTreeMap::range. Verify critical branches against disassembly or official hbcdump until those fixes land.',
          ],
        },
        {
          id: 'write-limits',
          heading: '5. Decompiled JavaScript is read-only (no JS-to-HBC round-trip)',
          paragraphs: [
            'A common misconception is that you can decompile app.hbc to out.js, edit a line in your editor, and re-pack it. You cannot. The write commands (emit-hasm, asm, patch-string, patch-function, inject-stub, create) edit raw bytecode or HASM disassembly directly. They never run hermesc on reconstructed JavaScript.',
            'On modern bundles (HBC 97 and above, with 12-byte function headers), resizing strings, resizing functions, inject-stub resize, and create all refuse to run because relocating out-of-line large function headers is unimplemented. And if you need to test a patched modern file against a real VM, docs/USAGE.md notes there is no prebuilt host VM for Linux or Windows: the repo only supplies a macOS verifier script built against the hermes-ios Apple framework, leaving Android libhermes.so or a source build of Hermes on other platforms.',
          ],
        },
        {
          id: 'faq-limits',
          heading: 'Quick safety and verification checks',
          paragraphs: [
            'Use hermes-decomp only on apps you built, own, or hold written authorization to inspect. Remember that output JS is a reconstruction, not original source, and open issues #31–#33 also list edge cases around try/catch/finally, -O for-of loops, and array spread rendering. When a finding really matters (such as a security review), cross-check the decompiled line with hermes-decomp disasm --show-offsets.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/hermes-decomp/', label: 'hermes-decomp catalog entry' },
        { href: '/guides/open-source-re-toolchain-map/', label: 'Open-source RE toolchain map' },
        { href: '/categories/dev-tools/', label: 'Browse all developer & security tools' },
      ],
    },
    'zh-CN': {
      link: 'hermes-decomp 与 HBC 指南',
      title: 'hermes-decomp 指南：HBC 40–99、离线命令与 v99 已知坑',
      description: '依据 SymbioticSec/hermes-decomp v0.2.4（MIT，2026-10-01）整理：离线 CLI/MCP 用法、改包边界、Intel Mac 缺包提醒与 HBC 99 社区报告的误解码问题。',
      eyebrow: '工具指南',
      h1: 'hermes-decomp 指南：React Native 字节码离线反编译与 HBC 99 避坑',
      lead: '搜 “hermes decompiler online” 或 “hbc-decompiler” 的人，动手前先记住三件事：第一，hbc-decompiler 其实是另一个项目 P1sec/hermes-dec（AGPL-3.0，站内未收录）的命令名，别和这里的 SymbioticSec/hermes-decomp 混为一谈；第二，SymbioticSec/hermes-decomp 是纯本地运行的 Rust 命令行、终端界面和 MCP 服务，没有官方网页版上传入口；第三，v0.2.4 虽然把 HBC 98 参考包修到了全模块可解析，但 2026 年 11–12 月的开放 Issue 显示，它在 HBC 99 上仍会出现静默误解码。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '仅限自有或获授权分析的 .hbc 文件，未做本机运行实测。',
      scopeText: '下文版本号、安装包清单、性能数字与开放 Issue 均来自 SymbioticSec/hermes-decomp（v0.2.4，commit ad4c924，2026-12-25 核对）；Issue 数据属于社区报告，本站未自行复现。',
      figures: {
        overview: {
          src: '/guides/hermes-decomp-overview-zh.svg',
          width: 920,
          height: 460,
          alt: 'SymbioticSec/hermes-decomp v0.2.4 四模块速查图：从 .hbc 到 JS/IR/MCP 的流水线、读取与分析与改字节码命令分组、HBC 96/97–98/99 版本兼容性差异，以及缺少 macos-x86_64 预编译包等安装提醒。',
          caption: '2026-12-25 核对自 SymbioticSec/hermes-decomp v0.2.4（commit ad4c924）及开放 Issue #27、#34、#35 与未合并 PR #36。',
        },
      },
      sections: [
        {
          id: 'offline-vs-online',
          heading: '1. 为什么没有“在线版”，以及隐私边界在哪',
          paragraphs: [
            '不少人搜 “hermes decompiler online”，是想找个拖文件就能看的网页。SymbioticSec/hermes-decomp 并不是网站，而是由同一 Rust 工作区编译出的两个本地程序：hermes-decomp（CLI 与 TUI）和 hermes-mcp（给 AI 编程助手用的 MCP 服务），外加 hbc-decomp 库。',
            '做获授权的 App 安全审计时，离线跑反而是好事，至少 .hbc 包不用上传到陌生服务器。不过如果你把 hermes-mcp 接进了云端大模型助手，助手读取并回传给模型的函数片段、字符串表，依然会经过对应的模型服务商；而且源码里 hermes-mcp 不只带 21 个读取/分析工具，还注册了 7 个审计与字节码改写工具（secrets、frida_hooks、emit_hasm、patch_string、inject_stub、patch_function、create_hbc）。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'hermes-decomp',
              note: '站内收录卡对应 v0.2.4（2026-10-01，MIT）；默认分支最新提交为 ad4c924，GitHub 最近推送时间 2026-10-14。',
            },
          ],
        },
        {
          id: 'install-catch',
          heading: '2. 安装渠道与 v0.2.4 缺少 Intel Mac 包的细节',
          paragraphs: [
            '正式版 v0.2.4（2026-10-01）的每个压缩包里都同时放了 hermes-decomp 和 hermes-mcp，并附带 SHA256SUMS 校验文件。别光看 README 的平台表：文档里列了 macos-x86_64，但点开 v0.2.4 Releases 实际只有 linux-x86_64、linux-arm64、macos-arm64 和 windows-x86_64 四个包。',
            '如果你用 Intel Mac，直接装 Rust 1.70+ 后跑 cargo build --release 自己编译。下载现成包建议先跑 shasum -a 256 -c SHA256SUMS。程序还自带 hermes-decomp update --check 检查更新；设置环境变量 HERMES_DECOMP_UPDATE_CHECK=1 可在启动时提示新版。',
          ],
        },
        {
          id: 'commands',
          heading: '3. 别上来就反编译整包，先做分流排查',
          paragraphs: [
            '正式发布的 React Native 包动辄几万个函数，直接全量输出 JS 既慢又难找重点。建议先查文件头、字符串交叉引用或单个模块。首次运行会在输入文件旁边生成 <input>.hdcache 缓存（按字节码与程序自身的 SHA-256 绑定）：USAGE.md 写明缓存加载本身约 0.2 秒；v0.2.4 放开了 msgpack 解码深度限制后，发布说明记录 --modules 或 --json 查询通常只需数秒，不再像以前那样悄悄失效并重跑整包。',
          ],
          table: {
            headers: ['你想查什么', '常用命令', '实用备注'],
            rows: [
              ['看文件头与 HBC 版本', 'hermes-decomp info app.hbc', '跑 versions 可查 40–99 指令表'],
              ['搜关键字与引用', 'hermes-decomp xref app.hbc --query "token"', '不用翻几百万行 JS 就能定位入口'],
              ['反编译部分模块', 'hermes-decomp decompile app.hbc --modules 100-150', '加 --deep 恢复更多变量名，耗时更长'],
              ['比对新旧版本', 'hermes-decomp bin-diff v1.hbc v2.hbc', '配合 --stable 减少跨版本命名抖动'],
              ['审计与动态联动', 'secrets / frida-hooks / tui', 'frida-hooks 会导出脚本与 run.sh'],
              ['接给 AI 助手', 'hermes-mcp --transport http', '源码共 28 个工具（21 读/分析 + 7 改写/审计）；HTTP :8744'],
            ],
          },
          afterParagraphs: [
            '全包反编译时会把进度打到 stderr，不想读写旁边的 .hdcache 就加 --no-cache。另外提醒一下开放 Issue #34（2026-11-16）：超大的 Metro 工厂函数会触发超线性耗时，而且目前缓存只能写在输入文件同目录，只读目录会有点麻烦。',
          ],
        },
        {
          id: 'hbc-versions',
          heading: '4. HBC 98 和 HBC 99 的实际差距：别盲信“全支持”',
          paragraphs: [
            'README 首页写着“支持 HBC 40 到 99”，听上去各版本成熟度差不多。翻开 v0.2.4 更新日志和 GitHub 开放 Issue，能看出明显分水岭：',
          ],
          table: {
            headers: ['字节码版本', '反编译现状（日志与社区 Issue）', '改写字节码能力'],
            rows: [
              ['HBC 40–96（旧格式）', '指令表完整；可配合官方独立 hermes VM 实测', '支持等长/变长改串、asm、inject-stub、create'],
              ['HBC 97–98（新格式）', 'v0.2.4 在 17,781 模块 HBC 98 参考包上 0 解析失败', '仅支持等长改字符串；变长操作会直接报错停止'],
              ['HBC 99（npm 正式版）', '开放 Issue #27/#35 报告 main(ad4c924) 静默误解码', '仅等长；#35/#36 指出大函数头 36/37 字节偏移问题'],
            ],
          },
          afterParagraphs: [
            'HBC 98 的提升很实打实：v0.2.4 发布说明列出，在一份 17,781 个模块的参考包上，解析失败模块从 2,089 降到了 0，未渲染的函数空洞（{ ... }）从 370,854 降到了 274，未声明标识符从 331,732 降到 85,079，closure_N 占位从 598,388 降到 118,852，总行数也从 430 万压缩到 276 万。',
            '但面对 HBC 99（如 npm hermes-compiler@260318099.0.x），目前千万别直接照单全收。2026-11-16 提交的 Issue #27 报告了 4 处不会崩溃、命令仍返回 0、却改写代码语义的问题：Bytecode99.json 是预发布快照（把 === 解成 >=）；Builtins99.json 少了 Symbol、eval 和 setFunctionName；字面量标签 0x60 被误读成 ByteString 而非 undefined；parse_large_header_modern 仍在读已移除的 NumCacheNewObject 字段。12-18 的 Issue #35 和尚未合并的 PR #36 在一份 50,334 函数的包上实测出这是 37 字节与 36 字节的大函数头偏移：原本只有 2,295 个溢出函数带异常表，误读后飙到了 21,133 个，还导致 122 个函数在 BTreeMap::range 崩掉。等这些修复合入前，遇到关键分支务必拿反汇编或官方 hbcdump 对一遍。',
          ],
        },
        {
          id: 'write-limits',
          heading: '5. 反编译出来的 JS 不能直接改完编回去',
          paragraphs: [
            '很多新手以为流程是“解出 out.js → 改两行 → 打包回 .hbc”。这个工具不做 JS 回编。它的写入命令（emit-hasm、asm、patch-string、patch-function、inject-stub、create）只直接改字节码或 HASM 汇编，压根不会调 hermesc 编译你改过的 JS。',
            '在新格式包（HBC 97 及以上，12 字节函数头）上，变长改字符串、改动函数体积、inject-stub 扩容和 create 都会直接中止报错，因为大函数头重定位还没实现。如果想拿真机 VM 验证改好的新格式包，docs/USAGE.md 说明 Linux 和 Windows 上没有现成的独立宿主 VM；仓库只提供 macOS 下链接 hermes-ios framework 的验证脚本，其他平台只能自己编 Hermes 或放到匹配 libhermes.so 的安卓测试机上跑。',
          ],
        },
        {
          id: 'faq-limits',
          heading: '合规与核验底线',
          paragraphs: [
            '只对自己开发、拥有或拿到书面授权的包使用 hermes-decomp。反编译 JS 终归是近似还原，不是原始源码；另外开放 Issue #31–#33 还记录了 try/catch/finally、带 -O 的 for-of 循环和数组展开等还原缺陷。真要做关键结论（比如安全排查或合规审计），一定用 hermes-decomp disasm --show-offsets 复核原始指令。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/hermes-decomp/', label: '查看 hermes-decomp 收录条目' },
        { href: '/zh/guides/open-source-re-toolchain-map/', label: '开源逆向工程工具链地图' },
        { href: '/zh/categories/dev-tools/', label: '浏览全部开发与安全工具' },
      ],
    },
  },
};
