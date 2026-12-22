// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const nvRsGuide = {
  slug: 'guides/nv-rs-fallout-new-vegas-guide/',
  category: 'games',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  author: 'Jeff Xun',
  featuredProjects: ['nv-rs'],
  searchTerms: 'nv-rs nvforever fallout new vegas rust fnv decomp gpl-3.0 handover v1.1 xnvse mo2 辐射 新维加斯 对比 存档 模组',
  locales: {
    en: {
      link: 'nv-rs vs NVForever guide',
      title: 'nv-rs vs NVForever: Fallout New Vegas Rust Engines (2026)',
      description: 'Updated status for slaterain/nv-rs v1.1 (GPL-3.0, Dec 4 handover, 11,009 native funcs) compared side by side with clean-room NVForever v0.10.1.',
      eyebrow: 'Comparison Guide',
      h1: 'nv-rs vs NVForever: where both Rust New Vegas engines stand',
      lead: 'If you checked our nv-rs card recently, it is out of date. Back on October 14, 2026, slaterain/nv-rs looked experimental and MIT/Apache-2.0. By December 22, it ships playable v1.1 builds for Windows, Linux, and Apple Silicon macOS under GPL-3.0-or-later, and its maintainer stepped back on December 4. Meanwhile, people keep searching “nv-rs vs nvforever.” Here is the side-by-side breakdown from both GitHub repos.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own New Vegas copy required. No playtest claimed.',
      scopeText: 'Neither project ships game files or loads arbitrary NVSE .dll plugins. All facts below come from slaterain/nv-rs (v1.1, commit f03e427) and LootJunkieAzza/NVForever (v0.10.1) as checked December 22, 2026.',
      figures: {
        compare: {
          src: '/guides/nvrs-comparison-en.svg',
          width: 920,
          height: 462,
          alt: 'Side-by-side comparison of nv-rs v1.1 and NVForever v0.10.1 covering license, engine approach, maintainer activity, release builds, script extenders, and privacy.',
          caption: 'Public GitHub state as of December 22, 2026. NVForever is covered here for comparison and is not yet a standalone Awesome REA directory entry.',
        },
      },
      sections: [
        {
          id: 'nvrs-changes',
          heading: '1. What changed in nv-rs since October 2026',
          paragraphs: [
            'Our older catalog listing (checked October 14, 2026) still reads MIT OR Apache-2.0, Windows-only testing, and no original save support. Live upstream at slaterain/nv-rs moved fast before pausing in mid-December: code contributed before October 16 stays under MIT/Apache notices, while the project license moved to GPL-3.0-or-later.',
            'Release v1.1 (December 5, 2026) ships ready-to-unpack archives for Windows x64, Linux x86-64 (glibc 2.34+, Vulkan, ALSA), and macOS Apple Silicon (macOS 11+). It expects Fallout: New Vegas 1.4.0.525 from Steam, GOG, or Epic, imports existing saves read-only, and keeps its own userdata directory so the game folder stays untouched.',
            'One subtle number mismatch to notice if you read both docs: the v1.1 release notes (December 5) mention roughly 5,100 functions running natively, whereas HANDOVER.md on main (pushed December 12) lists all 47,770 FalloutNV.exe functions translated into Rust and 11,009 of them rewritten as native Rust (leaving 36,761 across 628 batches).',
          ],
          cards: [
            {
              id: 'nv-rs',
              note: 'Catalog entry reflects 2026-10-14 (MIT/Apache, early routes, Rust/Bevy). Upstream v1.1 (2026-12-05) moved to GPL-3.0-or-later, translated exe + wgpu, Win/Linux/Mac, and entered handover on Dec 4.',
            },
          ],
        },
        {
          id: 'handover',
          heading: '2. Maintainer handover and AI-written code notes',
          paragraphs: [
            'On December 4, 2026, maintainer slaterain stepped back from day-to-day development and published HANDOVER.md. The last commit on main landed on December 12 (commit f03e427, six player fixes covering freezes, crashes, exit abort, and texture decoding), with 26 open issues and 38 open pull requests, and no newer release after v1.1.',
            'Two transparency points stand out in the README and LEGAL.md. First, the author openly states nv-rs was built almost entirely with AI coding agents (mainly Claude), guided by direct checks against the original game binary and recordings. Second, LEGAL.md tracks where every piece of translated logic comes from: FalloutNV.exe analysis, publicly circulating Xbox 360 debug symbols, and momusdigital/fnv_decomp. Note that LEGAL.md at f03e427 still says fnv_decomp granted no license when allowed on November 2, 2026; checking GitHub’s license API on December 22, 2026 shows fnv_decomp now carries a CC0-1.0 LICENSE file.',
          ],
        },
        {
          id: 'comparison',
          heading: '3. nv-rs vs NVForever: which route fits you?',
          paragraphs: [
            'Search queries ask “nv-rs vs nvforever” and “which one is most developed.” Both are GPL-3.0-or-later Rust projects that require your own legal Fallout: New Vegas installation and leave the original folder untouched, yet they take very different engineering paths.',
            'nv-rs starts by mechanically translating the entire 1.4.0.525 executable to Rust, then swapping hot pieces into clean native Rust. That aims for tight original behavior (including quirky bugs until turned off by the fixes preset), though parts of the codebase remain tied to the original exe’s logic. NVForever (LootJunkieAzza/NVForever) follows an OpenMW-style clean-room reimplementation in Rust and Bevy, shipping no Bethesda or Gamebryo code and documenting its gaps system by system in docs/status.md.',
          ],
          figure: 'compare',
          table: {
            headers: ['Item', 'nv-rs (slaterain)', 'NVForever (LootJunkieAzza)'],
            rows: [
              ['Latest release', 'v1.1 (2026-12-05); main pushed Dec 12', 'v0.10.1 (2026-12-20); active daily commits'],
              ['Maintainer status', 'Handover published 2026-12-04', 'Actively maintained (471 stars on Dec 22)'],
              ['Architecture', 'Translated FalloutNV.exe + native Rust + wgpu', 'Clean-room OpenMW-style Rust / Bevy engine'],
              ['Game requirement', 'Fallout: New Vegas 1.4.0.525 (Steam/GOG/Epic)', 'Own copy of FNV base game (DLC optional)'],
              ['Prebuilt binaries', 'Windows x64, Linux x86-64, macOS arm64', 'Windows x64, Linux x86-64 (+ SHA256SUMS.txt)'],
              ['macOS & Android', 'macOS arm64 prebuilt (xattr quarantine step)', 'macOS arm64 source build; Android doc experimental'],
              ['Script extenders', 'xNVSE, JIP LN, UIO, JG built in (no .dlls)', 'xNVSE, JIP LN, JG built in (no .dlls)'],
              ['Mod managers', 'MO2, Vortex, Amethyst (Linux)', 'Own MO2-style manager + read-only --mo2 mode'],
            ],
          },
          afterParagraphs: [
            'Short answer if you are picking today: if you want a prebuilt Apple Silicon macOS package or logic translated directly from 1.4.0.525, nv-rs v1.1 already exists on disk, though day-to-day maintenance is paused after handover. If you want an actively updated clean-room engine with a built-in MO2-style mod manager and SHA256 checksums on releases, NVForever is receiving commits right now. We have not playtested either engine head-to-head, so compare open bugs for your mod list before committing a long save.',
          ],
        },
        {
          id: 'mods-limits',
          heading: '4. Script extenders, mod managers, and missing pieces',
          paragraphs: [
            'Neither engine loads compiled Windows .dll plugins inside Data/NVSE/Plugins. In nv-rs, xNVSE 6.4.9, JIP LN NVSE 57.30, UI Organizer 2.30, and JohnnyGuitar NVSE 5.28 are partially translated into Rust (with notices in LEGAL.md); unsupported DLL plugins are named in the log and skipped. Mod Organizer 2, Vortex, and Linux Amethyst Mod Manager all work read-only with nv-rs’s own manager profile.',
            'Native drawing in nv-rs (skipping the modelled Direct3D 9 layer) is still off by default in v1.1 because of unresolved stutter questions documented in HANDOVER.md. The README also lists co-op and VR as planned (with co-op noted as having no design yet), and Tale of Two Wastelands only appears as a player report plus one v1.0.1 startup fix.',
          ],
        },
        {
          id: 'safety-privacy',
          heading: '5. Crash telemetry, Smart App Control, and macOS warnings',
          paragraphs: [
            'nv-rs handles Windows 11 security better than many unsigned hobby tools. Its v1.1 release notes state plainly: if Smart App Control blocks unsigned builds on your PC, “we don’t ask you to turn it off.” On macOS, clearing the quarantine attribute on the unpacked nv-rs folder only affects that folder’s download flag.',
            'On first start, nv-rs asks once whether to send crash reports to Sentry (Send automatically, Ask each time, or Never send). Leaving it unanswered sends nothing, and every local report writes envelope.txt so you can inspect the stripped paths and placeholders yourself. NVForever likewise ships unsigned Windows binaries and recommends checking SHA256SUMS.txt with Get-FileHash before running.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/nv-rs/', label: 'nv-rs catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
      ],
    },
    'zh-CN': {
      link: 'nv-rs 与 NVForever 对比指南',
      title: 'nv-rs 与 NVForever 对比：《辐射：新维加斯》Rust 引擎现状',
      description: '依据 2026-12-22 一手仓库核对：slaterain/nv-rs v1.1（GPL-3.0、12/04 维护交接、11,009 原生函数）与净室重写 NVForever v0.10.1 逐项对比。',
      eyebrow: '对比指南',
      h1: 'nv-rs 与 NVForever：《辐射：新维加斯》两条 Rust 路线现状',
      lead: '如果你最近点进过本站的 nv-rs 条目，上面的信息已经过时了。10 月 14 日我们核对时，它还是 MIT/Apache-2.0 的实验性项目，连原版存档都不支持；到了 12 月 22 日，nv-rs 已经发到 v1.1，覆盖 Windows、Linux 和 Apple Silicon Mac，协议也换成了 GPL-3.0-or-later，而且作者已经在 12 月 4 日宣布退居日常维护二线。不少搜索用户同时在问“nv-rs vs nvforever 哪个更好”，下面按两家仓库一手现状直接拆开比。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版游戏，未做实机通关测试。',
      scopeText: '两个项目都不包含任何游戏文件，也不直接加载第三方 NVSE .dll 插件。所有事实核对自 slaterain/nv-rs（v1.1 / commit f03e427）与 LootJunkieAzza/NVForever（v0.10.1），核对日期 2026-12-22。',
      figures: {
        compare: {
          src: '/guides/nvrs-comparison-zh.svg',
          width: 920,
          height: 462,
          alt: '左右对照 nv-rs v1.1 与 NVForever v0.10.1 在开源协议、实现思路、维护状态、发布平台、脚本扩展与隐私方面的差别。',
          caption: '截至 2026-12-22 的两家 GitHub 仓库公开状态。NVForever 仅作技术对比引用，暂未单独录入 Awesome REA 目录。',
        },
      },
      sections: [
        {
          id: 'nvrs-changes',
          heading: '1. nv-rs 从 10 月到现在到底变了多少',
          paragraphs: [
            '站内 10 月 14 日的旧卡片还写着 MIT 或 Apache-2.0、仅测 Windows、不支持原版存档。其实上游在暂停前冲得很快：2026 年 10 月 16 日之前的贡献仍保留 MIT/Apache 说明，项目整体已切到 GPL-3.0-or-later。',
            '12 月 5 日发布的 v1.1 直接提供 Windows x64、Linux x86-64（glibc 2.34+、Vulkan、ALSA）和 Apple Silicon macOS（macOS 11+）三端压缩包。它要求自备 Steam、GOG 或 Epic 的 1.4.0.525 版《辐射：新维加斯》，只读导入原有存档，所有新存档和设置都写在自己的 userdata 目录里，不碰原游戏文件夹。',
            '顺便交代一个文档数字差异：12 月 5 日的 v1.1 发布页写着约 5,100 个函数已跑原生 Rust，而 12 月 12 日主分支的 HANDOVER.md 统计的是全部 47,770 个 FalloutNV.exe 函数都已转译为 Rust，其中 11,009 个完成了原生重写，剩下 36,761 个拆在 628 个批次里。',
          ],
          cards: [
            {
              id: 'nv-rs',
              note: '站内目录条目仍为 2026-10-14 快照（MIT/Apache、Rust/Bevy）。上游 v1.1（2026-12-05）已切 GPL-3.0-or-later、转译原程序 + wgpu、支持三端，并在 12 月 4 日发布交接文档。',
            },
          ],
        },
        {
          id: 'handover',
          heading: '2. 作者 12 月 4 日交接，以及 AI 代码与来源说明',
          paragraphs: [
            '维护者 slaterain 在 2026 年 12 月 4 日停止了日常开发，并写下详细的 HANDOVER.md。主分支最近一次提交停在 12 月 12 日（f03e427，六项玩家修复：冻结、崩溃、退出异常中止与纹理解码），截至 12 月 22 日有 26 个开放 Issue、38 个待合并 PR，v1.1 之后暂未发新版。',
            '透明度做得倒是挺直白。README 直接承认项目几乎全由 AI 编程代理（主要是 Claude）编写，由维护者靠对照原程序与实机录像把关。LEGAL.md 还逐条记下了行为来源：反编译分析、公开流传的 Xbox 360 调试符号，以及社区项目 momusdigital/fnv_decomp。小细节补充：f03e427 版本的 LEGAL.md 仍写着自 2026 年 11 月 2 日允许参考时 fnv_decomp 无授权文件，但 12 月 22 日查 GitHub License API，fnv_decomp 现在已有 CC0-1.0 的 LICENSE 文件。',
          ],
        },
        {
          id: 'comparison',
          heading: '3. nv-rs 和 NVForever 怎么选',
          paragraphs: [
            '搜“nv-rs vs nvforever”的人最关心到底哪个更靠谱。两家都是 GPL-3.0-or-later、都用 Rust 写、都要自备正版游戏且不改动原目录，但底层思路完全不在一条线上。',
            'nv-rs 走的是“原程序转译”路线：把 1.4.0.525 的可执行文件机械转成 Rust，再一批批重写成原生代码。好处是更容易贴合原版行为，代价是部分实现依然跟原版 exe 的逻辑绑在一起。NVForever（LootJunkieAzza/NVForever）走的是类似 OpenMW 的净室重实现路线，基于 Bevy 引擎，明确不带 Bethesda 或 Gamebryo 代码，各系统进度逐项写在 docs/status.md 里。',
          ],
          figure: 'compare',
          table: {
            headers: ['对比项', 'nv-rs（slaterain）', 'NVForever（LootJunkieAzza）'],
            rows: [
              ['最新版本与动态', 'v1.1（12-05），末次提交 12-12', 'v0.10.1（12-20），仍在日更'],
              ['维护状态', '作者 12-04 发布交接书退居二线', '活跃维护（截至 12-22 共 471 星）'],
              ['工程路线', '转译 FalloutNV.exe + 原生 Rust + wgpu', 'OpenMW 式净室重写（Rust / Bevy）'],
              ['游戏版本要求', '自备 1.4.0.525（Steam/GOG/Epic）', '自备本体（DLC 可选）'],
              ['预编译下载', 'Win x64 / Linux x86-64 / macOS arm64', 'Win x64 / Linux x86-64（附 SHA256SUMS）'],
              ['Mac 与安卓', 'Mac arm64 已有现成包（需放行隔离）', 'Mac arm64 源码编译；安卓文档为实验性质'],
              ['脚本扩展', '内置 xNVSE/JIP/UIO/JG（不载 .dll）', '内置 xNVSE/JIP/JG（不载 .dll）'],
              ['模组管理器', '兼容 MO2、Vortex、Amethyst', '自带类 MO2 管理器 + 只读 --mo2 模式'],
            ],
          },
          afterParagraphs: [
            '直接给判断：如果你用的是 Apple Silicon Mac 想下现成包，或者更看重紧贴原版 1.4.0.525 行为的转译结果，nv-rs v1.1 现在就能拿到手，只是要接受它暂时没有日常发版；如果你想要还在日更、带校验和文件与内置模组管理器的净室引擎，NVForever 眼下势头更活。本站没做两者的实机帧率或通关对比，开长档前建议先翻一遍自己常用 Mod 在两边 Issue 里的报错记录。',
          ],
        },
        {
          id: 'mods-limits',
          heading: '4. 脚本扩展、Mod 管理器与没做完的部分',
          paragraphs: [
            '两边都一样：放在 Data/NVSE/Plugins 里的第三方 Windows .dll 插件目前都没法加载。nv-rs 已经用 Rust 改写并内置了 xNVSE 6.4.9、JIP LN NVSE 57.30、UI Organizer 2.30 和 JohnnyGuitar NVSE 5.28 的部分功能（第三方声明全写在 LEGAL.md）；不认识的 DLL 会写在日志里直接跳过。Mod Organizer 2、Vortex 和 Linux 的 Amethyst 都能以只读模式联动 nv-rs。',
            '另外别对“未来规划”抱过高预期。nv-rs 主分支虽然写了绕过模拟 Direct3D 9 的原生渲染路径，但因为卡顿问题没查清，v1.1 默认还是关着的。README 把联机和 VR 都列为规划项（其中明确写了联机尚无设计方案）；《废土合集》（Tale of Two Wastelands）目前也只有玩家反馈和 v1.0.1 修过的一次首帧冲突。',
          ],
        },
        {
          id: 'safety-privacy',
          heading: '5. 崩溃上报与 Windows/Mac 安全弹窗',
          paragraphs: [
            '在安全边界上，nv-rs 的态度比不少开源小项目克制。v1.1 发布页直接写明：如果 Windows 11 的智能应用控制拦住了未签名程序，“我们不要求你关掉它”。Mac 端给解压目录执行 xattr 去隔离标记也只影响这个文件夹本身，不会改系统全局防护。',
            '隐私方面，nv-rs 首次启动会问一次要不要通过 Sentry 发崩溃报告（自动发送 / 每次询问 / 永不发送）。不选就不会发，本地还会留一份脱敏后的 envelope.txt，方便你自己看它到底想发什么。NVForever 同样未做 Windows 签名，下载后建议先用 Get-FileHash 对一遍 SHA256SUMS.txt。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/nv-rs/', label: '查看 nv-rs 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '静态重编译、反编译与引擎重写区别' },
      ],
    },
  },
};
