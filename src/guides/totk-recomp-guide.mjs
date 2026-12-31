// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const totkRecompGuide = {
  slug: 'guides/totk-recomp-guide/',
  category: 'games',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  author: 'Jeff Xun',
  featuredProjects: ['totk-recomp'],
  searchTerms: 'totk recomp totk-pc-recomp tears of the kingdom static recomp v0.5.4 v0.6.0-rc4 linux appimage windows vulkan switch 2 王国之泪 静态重编译 版本 区别 配置',
  locales: {
    en: {
      link: 'TotK Recomp v0.5.4 vs v0.6.0-rc4',
      title: 'TotK Recomp Guide: v0.5.4 vs v0.6.0-rc4 & Specs',
      description: 'Compare TotK Recomp v0.5.4 and v0.6.0-rc4: supported updates (1.1.0 to 1.4.3), Vulkan 1.3 and 36 GiB disk specs, Linux/DLSS notes, and open bugs.',
      eyebrow: 'Game Port Guide',
      h1: 'TotK Recomp on Windows and Linux: v0.5.4 vs v0.6.0-rc4, real specs, and open limits',
      lead: 'If you search for “TotK Recomp” right now, two tags compete for attention on GitHub: stable v0.5.4 (December 23, 2026) and prerelease v0.6.0-rc4 (December 29, 2026), which sits 394 commits ahead of main. Stick with v0.5.4 if you want the version the maintainer actually recommends today; try v0.6.0-rc4 only if you need update 1.1.1, the standalone totk-config tool, or the newer shrine and castle floor fixes. Also ignore “Switch 2 recomp” headlines: this repo targets the 2023 Nintendo Switch release.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own legal copy required. Source check only.',
      scopeText: 'This guide inspects valentderah/totk-pc-recomp (MIT, 9,542 stars) at v0.5.4 (9cca9c9ab923), v0.6.0-rc4 (5fc12477597b), main (b0bafd03e489), docs/architecture.md, and GitHub issues checked December 30, 2026. We do not run builds or explain how to obtain game files or console keys.',
      figures: {
        overview: {
          src: '/guides/totk-recomp-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview comparing TotK Recomp v0.5.4 and v0.6.0-rc4, Windows and Linux local setup specs, and community-tested limits plus top open GitHub issues.',
          caption: 'Key differences between the recommended stable build and the 0.6.0 release candidate, checked December 30, 2026.',
        },
      },
      sections: [
        {
          id: 'editions',
          heading: '1. v0.5.4 vs v0.6.0-rc4 (and clearing up the Switch 2 rumor)',
          paragraphs: [
            'Search queries keep asking for a “Tears of the Kingdom Switch 2 recomp.” Check docs/architecture.md and recomplauncher.json and that label falls apart immediately: TotK Recomp targets the original 2023 Nintendo Switch base title (0100F2C0115B6000) plus cumulative update (0100F2C0115B6800). It is not a Switch 2 port.',
            'Between the two current GitHub downloads, the maintainer puts a blunt warning at the top of v0.6.0-rc4: it is a test build, and v0.5.4 stays the recommended default until 0.6.0 is finished. Updating keeps your existing files, saves, and totk.ini, then rebuilds totk.exe and shaders in place.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'totk-recomp',
              note: 'Catalog entry still reads checked 2026-11-02. Current upstream tags are v0.5.4 (recommended, Dec 23) and v0.6.0-rc4 (prerelease, Dec 29, 394 commits ahead of main).',
            },
          ],
          table: {
            headers: ['Area', 'v0.5.4 (recommended)', 'v0.6.0-rc4 (test build)'],
            rows: [
              ['Release date / commit', '2026-12-23 · 9cca9c9ab923', '2026-12-29 · 5fc12477597b (+394 ahead of main)'],
              ['Supported game updates', '1.1.0, 1.2.1, 1.4.3', '1.1.0, 1.1.1, 1.2.1, 1.4.3 (adds 1.1.1 patch table)'],
              ['Settings UI', 'In-game F1 menu + totk.ini', 'Adds pre-launch totk-config.exe / totk --config + search'],
              ['Upscaling & frame gen', 'FSR 1/3.1/4, DLSS/DLAA, XeSS (Win)', 'Adds DLSS + FSR 3 FG combo, DLSS 4.5 M/L, skips FXAA before upscaling (below native)'],
              ['Achievements & extras', '4 save profiles, live button prompts', '96-goal Achievements tab (pauses with cheats), local read-only port'],
              ['Major visual/crash fixes', 'RDNA 3/4 Ultrahand fix, Adreno 4K boot', 'Shrine/castle floor flicker, destructible-rock crash, RDNA 2 minimap'],
            ],
          },
          afterParagraphs: [
            'One subtle detail if you test v0.6.0-rc4: it flips more than twenty new tuning switches on by default, including load_op_clear, pipe_ways, draw_runs, ubo_lean, feedback_depth_first, and destruct_guard. The release notes list the exact totk.ini rollback keys in case an update breaks rendering on your driver.',
          ],
        },
        {
          id: 'how-it-works',
          heading: '2. Why Setup builds locally instead of shipping a game EXE',
          paragraphs: [
            'Rather than distributing translated game binaries, TotK Recomp ships a local Setup archive (Windows zip: 172 MB for v0.5.4 or 174 MB for rc4; Linux AppImage: 252 MB or 255 MB). On your machine, Setup combines two MIT ancestors: the ARM64-to-C lifter and NEON lowering from LAS Recomp, and the TotK-specific host layer and NVN front end from MacNativeGames (replacing Apple Metal with a custom Vulkan 1.3 back end).',
            'Because the compiled totk.exe is built from your own files, the README is plain about the boundary: the output contains the game, stays strictly for personal use, and must not be shared. The MIT license covers only the project’s own code, never Nintendo’s game or third-party SDK libraries.',
            'Three practical build facts stand out in docs/architecture.md: it drops the Switch dynamic loader and replaces movie playback with BSD-licensed libvpx (skipping GPL FFmpeg); it runs the game’s Zstandard decompression through native host libzstd; and it models three virtual CPU cores because TotK assumes Horizon’s three-core scheduling rules.',
          ],
        },
        {
          id: 'specs',
          heading: '3. Real hardware, OS, and disk requirements before you start',
          paragraphs: [
            'Do not treat a 174 MB download as the footprint. Setup needs roughly 36 GiB free while unpacking, merging, lifting, and compiling shaders (about 17 GB of that is temporary workspace on Windows), settling around 20 GiB after installation finishes.',
            'On GPUs, Vulkan 1.3 is required. The README singles out VK_EXT_external_memory_host as strongly recommended: without that extension, the renderer has to copy memory pools instead of importing them directly, costing frame rate. Also note optional upscaler DLLs are fetched during Setup only if ticked: NVIDIA DLSS comes from github.com/NVIDIA/DLSS on RTX cards, AMD FSR 4 SDK libraries come from GPUOpen on supported Windows Radeons, and Intel XeSS expects libxess.dll placed manually next to totk.exe.',
          ],
          table: {
            headers: ['Item', 'Windows', 'Linux (community-tested)'],
            rows: [
              ['OS minimum', 'Windows 10 or later (x86-64)', 'Linux 6.7+, glibc 2.34+ (Ubuntu 22.04 / Debian 12 / SteamOS 3)'],
              ['CPU', 'x86-64 with SSE4.2 (AVX2/FMA builds faster)', 'Same; Steam Deck runs Setup from Desktop Mode'],
              ['GPU', 'Vulkan 1.3 (VK_EXT_external_memory_host advised)', 'Vulkan 1.3 (older ANV auto-disables feedback_depth_first)'],
              ['Disk space', '~36 GiB free during setup, ~20 GiB after', '~36 GiB free during setup, ~20 GiB after'],
              ['Game files', 'Own legal Switch copy + 1.1.0, 1.2.1, or 1.4.3 (1.1.1 on rc4)', 'Same; 1.2.1 and 1.4.3 saves carry over between them'],
            ],
          },
          afterParagraphs: [
            'SmartScreen warnings happen on Windows because the Setup binary is unsigned hobby software. That alone is common; still check you downloaded directly from the official GitHub Releases page and do not disable antivirus protections.',
          ],
        },
        {
          id: 'caveats',
          heading: '4. Read the maintainer’s own “not tested here” disclaimers',
          paragraphs: [
            'What makes this repo easier to evaluate than hyped teaser projects is how openly it admits gaps. Both v0.5.4 and v0.6.0-rc4 start with the exact same warning box: the maintainer does not test the Linux build personally and does not own an RTX GPU to test DLSS. Both rely on community bug reports and attached logs.',
            'The README also discloses its development process plainly: most code and documentation are written by AI coding agents (Claude Code) under the maintainer’s direction, and the maintainer plays each build before deciding what merges. That helps explain why release notes are unusually detailed and why some driver-specific regressions need rapid RC cycles.',
            'As of December 30, 2026, the repo carries 259 open issues and 95 open pull requests (GitHub’s combined badge shows 354; live counts move daily). Several active threads are worth scanning before committing time to a setup:',
          ],
          table: {
            headers: ['Issue', 'Topic', 'Status (Dec 30, 2026)'],
            rows: [
              ['#1032 (46 comments)', 'GPU device lost (VK_ERROR_DEVICE_LOST, -4)', 'Open umbrella tracker; updated Dec 27'],
              ['#1134 (31 comments)', 'Flickering dark squares on shrine floors', 'Open; fix shipped as default in v0.6.0-rc4 (#2105)'],
              ['#813 (13 comments)', 'DualSense gyro behaves intermittently on Linux', 'Open; motion retry tweaks also landing in rc4'],
              ['#330 (12 comments)', 'Certain mechanics bugged above 60 fps', 'Open; default stays 60 fps (144 fps experimental)'],
              ['#1419 (11 comments)', 'libdecor-0.so.0 dependency on Linux / Batocera', 'Open packaging request'],
            ],
          },
          afterParagraphs: [
            'On Intel integrated GPUs running older Linux Mesa drivers, v0.6.0-rc4 automatically disables feedback_depth_first below Mesa ANV 26.2.8 / 26.3.2 to avoid black floor holes. On Snapdragon X / Adreno X1 Windows laptops, drivers older than 31.0.121.0 now trigger a startup warning rather than failing silently.',
          ],
        },
        {
          id: 'mods-limits',
          heading: '5. Mods, saves, and what we did not verify',
          paragraphs: [
            'TotK Recomp supports emulator-style RomFS mods, TKMM merged output, and ExeFS code patches (.ips and .pchtxt) placed under the mods folder; enabling a code patch triggers a local rebuild. HD texture packs expand the texture heap automatically, though the README only lists HDPacks.com 4K Texture Pack v1.0 on 1.4.3 and 1.2.1 as tested. It also documents optional Atmosphère cheat files (note that v0.6.0-rc4 pauses its built-in achievements tracker while any cheat is active).',
            'Keep expectations sober. Early development here means occasional crashes, GPU resets on edge drivers, and physics quirks above 60 fps still happen. Everything above comes strictly from public source, tags, and issue records on December 30, 2026; we did not compile, run, or benchmark the game.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/totk-recomp/', label: 'View TotK Recomp catalog entry' },
        { href: '/guides/recomp-status/', label: 'Recomp status by game' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in five minutes' },
        { href: '/method/', label: 'How Awesome REA checks sources' },
      ],
    },
    'zh-CN': {
      link: 'TotK Recomp v0.5.4 与 v0.6.0-rc4 对比',
      title: 'TotK Recomp 指南：v0.5.4 与 rc4 区别及配置',
      description: '对照 TotK Recomp 推荐版 v0.5.4 与测试版 v0.6.0-rc4：补丁版本（1.1.0–1.4.3）、Vulkan 1.3 与 36 GiB 空间要求、Linux/DLSS 未自测提示与高频问题。',
      eyebrow: '游戏移植指南',
      h1: 'TotK Recomp 到底该下 v0.5.4 还是 v0.6.0-rc4？配置门槛与已知坑对照',
      lead: '现在去 GitHub 看 TotK Recomp（王国之泪 PC 静态重编译），页面上最容易让人犹豫的是两个版本：12 月 23 日发的正式推荐版 v0.5.4，以及 12 月 29 日发的测试版 v0.6.0-rc4（比 main 多出 394 个提交）。想稳妥折腾就先装 v0.5.4；只有在你需要 1.1.1 补丁支持、独立启动前配置器 totk-config，或者撞上了神庙/海拉鲁城堡地板闪烁时，再去试 v0.6.0-rc4。顺便辟个谣：网传“Switch 2 重编译”是误读，这个仓库只针对 2023 年 Switch 版。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版拷贝，本文只核对公开源码与记录。',
      scopeText: '下文所有版本、参数与 Issue 均核自 valentderah/totk-pc-recomp（MIT，9,542 星）的 v0.5.4（9cca9c9ab923）、v0.6.0-rc4（5fc12477597b）、main（b0bafd03e489）及 docs/architecture.md，核查日期 2026-12-30。我们不编译运行游戏，也不写如何获取游戏文件或密钥。',
      figures: {
        overview: {
          src: '/guides/totk-recomp-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏汇总 TotK Recomp v0.5.4 与 v0.6.0-rc4 差异、Windows 与 Linux 本地构建硬件要求，以及仅社区测试范围与高频开放 Issue。',
          caption: '推荐稳定版 v0.5.4 与测试版 v0.6.0-rc4 的主要差别及硬件要求。快照日期：2026-12-30。',
        },
      },
      sections: [
        {
          id: 'editions',
          heading: '1. v0.5.4 对比 v0.6.0-rc4，先澄清“Switch 2 版”误会',
          paragraphs: [
            '搜索日志里冒出过不少“tears of the kingdom switch 2 recomp”这类问法。翻开仓库的 docs/architecture.md 和 recomplauncher.json 就能一眼证伪：它针对的是 2023 年 Switch 原版（0100F2C0115B6000）及累积更新（0100F2C0115B6800），跟 Switch 2 没有任何关系。',
            '回到选哪个版本：作者在 v0.6.0-rc4 说明页开头就挂了提醒，rc4 仍是测试构建，0.6.0 正式发版前默认推荐还是 v0.5.4。升级不用重来，直接把新安装器指向原目录，会保留游戏文件、存档和 totk.ini，只重编 totk.exe 和着色器。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'totk-recomp',
              note: '本站条目复核日期停在 2026-11-02；上游最新为 v0.5.4（12-23 推荐稳定版）和 v0.6.0-rc4（12-29 预览测试版，领先 main 394 个提交）。',
            },
          ],
          table: {
            headers: ['对比项', 'v0.5.4（推荐）', 'v0.6.0-rc4（测试候选）'],
            rows: [
              ['日期与提交', '2026-12-23 · 9cca9c9ab923', '2026-12-29 · 5fc12477597b（领先 main 394 提交）'],
              ['支持游戏更新', '1.1.0、1.2.1、1.4.3', '1.1.0、1.1.1、1.2.1、1.4.3（补齐 1.1.1 表）'],
              ['配置界面', '游戏内 F1 菜单 + totk.ini', '新增启动前 totk-config.exe / totk --config 与搜索'],
              ['超分与帧生成', 'FSR 1/3.1/4、DLSS/DLAA、XeSS（Win）', 'DLSS 可搭配 FSR 3 帧生成、DLSS 4.5 M/L、低于原生时跳过前置 FXAA'],
              ['进度与附加项', '4 个存档位、动态按键图标', '96 项成就统计页（开金手指自动暂停）、可选只读本地端口'],
              ['重点修复', 'AMD RDNA 3/4 究极手修复、Adreno 启动', '神庙/城堡地板闪烁、碎石崩溃、RDNA 2 小地图噪点'],
            ],
          },
          afterParagraphs: [
            '如果你想试 v0.6.0-rc4，心里先有个数：它一口气默认开了二十多项渲染和调度新参数（比如 load_op_clear、pipe_ways、draw_runs、ubo_lean、feedback_depth_first 和 destruct_guard）。好在作者把每个回退开关都列在了发行说明的折叠栏里，出画面问题可以一条条退回旧行为。',
          ],
        },
        {
          id: 'how-it-works',
          heading: '2. 为什么它发的是安装器，不是直接给你一个游戏 EXE',
          paragraphs: [
            'TotK Recomp 的 Release 附件很小：Windows 压缩包 172 MB（v0.5.4）/ 174 MB（rc4），Linux AppImage 252 MB / 255 MB。它不在网上分发编译好的商业游戏程序，而是打包了本地构建工具：CPU 侧拿了 LAS Recomp 的 ARM64 转 C 与 NEON 翻译器（MIT），宿主层和 NVN 前端拿了 MacNativeGames 的方案（MIT），再把 Apple Metal 换成自研 Vulkan 1.3 后端。',
            '因为 totk.exe 是拿你自己提供的文件在本机现编出来的，README 把边界说得很死：产物里包含游戏本身，仅限自己玩，不要外传。仓库的 MIT 许可只管作者自己写的代码，不管任天堂的游戏内容和第三方 SDK。',
            '架构文档里还有三个工程细节挺实在：移除了 Switch 动态加载器，过场视频改用 BSD 许可的 libvpx（避开 GPL 版 FFmpeg）；1.4.3 大量 zstd 压缩资源直接走宿主原生 libzstd 解压；并且用 3 个虚拟核模拟 Switch 调度规则，因为游戏线程依赖“同核独占”的无锁假设。',
          ],
        },
        {
          id: 'specs',
          heading: '3. 动手前看清硬盘、显卡和可选组件门槛',
          paragraphs: [
            '别被 174 MB 的安装包体积骗了。安装器在解包、合并、代码翻译和着色器预编期间要吃掉约 36 GiB 空余空间（Windows 上仅临时合并工作区就占约 17 GB），全部装完后会回落到 20 GiB 左右。',
            '显卡硬性要求 Vulkan 1.3，而且 README 特别点名建议支持 VK_EXT_external_memory_host：缺了这个扩展，渲染器只能把内存池拷来拷去，帧率会掉一截。另外超分库不是硬捆绑的：检测到 RTX 显卡时安装器会默认勾选并从 NVIDIA 官方 GitHub 拉取 nvngx_dlss.dll（取消勾选可跳过），AMD 显卡在 Windows 上默认勾选拉取 FSR 4 SDK，Intel XeSS 则需要自己把 libxess.dll 放到 totk.exe 旁边。',
          ],
          table: {
            headers: ['条件', 'Windows', 'Linux（仅社区测试）'],
            rows: [
              ['系统版本', 'Windows 10 及以上（x86-64）', 'Linux 6.7+、glibc 2.34+（Ubuntu 22.04 / Debian 12 / SteamOS 3）'],
              ['CPU', '支持 SSE4.2（有 AVX2/FMA 会更快）', '同左；Steam Deck 需切桌面模式跑安装器'],
              ['显卡', 'Vulkan 1.3（建议带 VK_EXT_external_memory_host）', 'Vulkan 1.3（Intel 核显建议 Mesa ANV 26.2.8+）'],
              ['磁盘空间', '安装时约 36 GiB，装完约 20 GiB', '安装时约 36 GiB，装完约 20 GiB'],
              ['游戏本体', '自备正版 + 1.1.0/1.2.1/1.4.3（rc4 增 1.1.1）', '同左；1.2.1 与 1.4.3 存档互通'],
            ],
          },
          afterParagraphs: [
            'Windows 上 SmartScreen 报“未知应用”是因为个人项目没有商业代码签名证书。遇到这种弹窗属于常态，但务必确认文件下自官方 GitHub Releases，别为了装它去关系统杀毒。',
          ],
        },
        {
          id: 'caveats',
          heading: '4. 先读作者自己写的免责提示，再决定要不要折腾',
          paragraphs: [
            '这个项目让人省心的地方在于不藏短板。v0.5.4 和 v0.6.0-rc4 的发布说明开头都有同一段警告：作者本人没测过 Linux 版本，也没有 RTX 显卡测 DLSS，这两块完全依赖社区玩家回传日志排查。',
            'README 还坦白交代了开发方式：项目大多数代码和文档由 AI 编码助手（Claude Code）在维护者指导下写出，维护者自己逐个玩过构建版本后决定是否合入。这也解释了为什么更新说明写得特别细，同时驱动兼容修补要靠一串 RC 候选版反复打磨。',
            '截至 2026 年 12 月 30 日，仓库共有 259 个开放 Issue 和 95 个开放 PR（GitHub 合并显示 354，实时数字会随新提交波动）。几个讨论最多的坑提前心里有数：',
          ],
          table: {
            headers: ['Issue', '主要现象', '状态（2026-12-30）'],
            rows: [
              ['#1032（46 条评论）', '显卡丢失崩溃（VK_ERROR_DEVICE_LOST，-4）', '开放总追踪单；12-27 仍在更新'],
              ['#1134（31 条评论）', '神庙门口地面黑色闪烁方块', '开放；rc4 已默认合入修复（#2105）'],
              ['#813（13 条评论）', 'Linux 下 DualSense 陀螺仪时好时坏', '开放；rc4 新增连接重试逻辑'],
              ['#330（12 条评论）', '超过 60 帧后部分游戏机制异常', '开放；默认仍锁 60 帧（144 帧为实验项）'],
              ['#1419（11 条评论）', 'Batocera 等环境缺 libdecor-0.so.0', '开放中的打包需求'],
            ],
          },
          afterParagraphs: [
            '另外两个对特定设备很实用的兜底：在老版本 Mesa ANV 驱动（低于 26.2.8 / 26.3.2）的 Intel 核显上，rc4 会自动关掉 feedback_depth_first 防止地面黑洞；在 Snapdragon X / Adreno X1 笔记本上，驱动低于 31.0.121.0 会主动弹窗提醒，免得静默花屏。',
          ],
        },
        {
          id: 'mods-limits',
          heading: '5. Mod 兼容、金手指边界与本文未验证项',
          paragraphs: [
            '把模拟器格式的 RomFS Mod、TKMM 合并包或者 ExeFS 代码补丁（.ips / .pchtxt）解压放进 mods 目录就能在菜单里开关排序；如果包含代码补丁，游戏会在启动前自动触发本地重编。高清材质包会自动扩大纹理堆，但作者目前只标明测过 1.4.3 和 1.2.1 上的 HDPacks.com 4K Texture Pack v1.0。文档里也支持加载 Atmosphère 格式金手指文件（在 v0.6.0-rc4 里，只要开启任一金手指，内置成就统计就会自动暂停）。',
            '别把它当成零毛病的正式版 PC 游戏：目前仍是早期开发阶段，显卡偶发重置、异常驱动掉帧和高帧率机制 bug 都还存在。本文全部事实来自 2026-12-30 的公开源码、发行说明与 Issue 记录，我们没有实际编译、运行或跑分。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/totk-recomp/', label: '查看 TotK Recomp 收录条目' },
        { href: '/zh/guides/recomp-status/', label: '按游戏查看重编译进度' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/method/', label: 'Awesome REA 的来源审核方法' },
      ],
    },
  },
};
