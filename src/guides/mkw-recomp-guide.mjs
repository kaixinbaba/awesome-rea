// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const mkwRecompGuide = {
  slug: 'guides/mkw-recomp-guide/',
  category: 'games',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  author: 'Jeff Xun',
  featuredProjects: ['mkw-recomp'],
  searchTerms: 'mkw-recomp mario kart world pc recomp v0.1.29 1.0.0 1.8.0 1.9.0 noavx2 arm64 steam deck gpu performance 马力欧卡丁车世界 马里奥赛车世界 静态重编译 帧率 配置',
  locales: {
    en: {
      link: 'mkw-recomp versions & GPU data',
      title: 'mkw-recomp Guide: v0.1.29, GPU Data & Requirements',
      description: 'mkw-recomp v0.1.29 (MIT): 1.0.0/1.8.0/1.9.0 support, experimental above-60 fps, AVX2 vs noavx2 packages, RecompLauncher GPU medians, and caveats.',
      eyebrow: 'Field Guide',
      h1: 'mkw-recomp on PC: v0.1.29 updates, package picks, and real GPU log medians',
      lead: 'mkw-recomp (adriadam10/mkw-recomp, MIT, 2,398 stars) statically recompiles Mario Kart World for Switch 2 into a native Linux or Windows binary. It is not an emulator. Our directory card still reflects a November 11, 2026 snapshot that only mentioned version 1.0.0, while release v0.1.29 (December 29, 2026) already covers 1.0.0, 1.8.0, and 1.9.0, adds experimental frame rates above 60 fps on 1.9.0, and ships Linux ARM64 builds.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Switch 2 copy required. No runtime test here.',
      scopeText: 'This guide cites GitHub release v0.1.29 (tag 915b22069734), main HEAD 6373597e9106, release.yml, docs/project/roadmap.md, and docs/project/performance.md checked January 1, 2027. No dump, firmware, or decryption instructions appear on this site.',
      figures: {
        overview: {
          src: '/guides/mkw-recomp-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of mkw-recomp v0.1.29 showing supported game revisions and runtime-only CI packaging, Windows and Linux archive options, and RecompLauncher player-log GPU medians.',
          caption: 'Key facts for mkw-recomp v0.1.29 before you download or compile anything. Snapshot checked January 1, 2027.',
        },
      },
      sections: [
        {
          id: 'revisions',
          heading: '1. Supported game revisions and why the release ZIP is 228 MB',
          paragraphs: [
            'A common surprise on the Releases page is file size. Each v0.1.29 download weighs between 153 MB and 240 MB (binary MiB), which makes suspicious readers wonder if commercial game code snuck inside. Open .github/workflows/release.yml and the reason sits right at the top: every build passes --runtime-only. Those archives bundle the start screen, native runtime, LLVM/Clang compiler toolchain, and Steam Runtime sysroot libraries so your PC can translate and compile your own game copy locally. Nothing from Nintendo ships in GitHub releases.',
            'You can verify provenance yourself with GitHub CLI build attestation (gh attestation verify mkw.exe --repo adriadam10/mkw-recomp), since Actions signs each release artifact. On the licensing side, the repository carries an MIT license covering only the author and contributor code; it grants zero rights to game files.',
            'Game revision matching is strict because each patch is a distinct executable. Release v0.1.29 supports 1.0.0, 1.8.0, and 1.9.0. If you own an unmerged or newer patch, setup rejects it until someone with that exact legal copy runs the analysis tools and contributes the mapping (tracked in Issue #19). Keep one detail straight when reading hype posts: the experimental 90/120/144/165/240 fps mode in v0.1.29 works on game 1.9.0 only, and movies, time trials, and LAN races remain locked at 60 fps.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'mkw-recomp',
              note: 'Catalog entry still shows checked 2026-11-11 (version 1.0.0 only). As of January 1, 2027, GitHub stands at v0.1.29 (tag 915b22069734, main 6373597e9106) with 77 open issues and 67 open PRs.',
            },
          ],
        },
        {
          id: 'packages',
          heading: '2. Pick the right download and check hardware basics',
          paragraphs: [
            'Grabbing the wrong archive causes instant crashes on older CPUs. Standard x86-64 packages require AVX2 instructions. If your processor only has SSE4.2, pick the noavx2 build instead. macOS users have no prebuilt download today. On Linux, both x86-64 and ARM64 ship as AppImages (requiring glibc 2.31 or newer, covering Debian 11, Ubuntu 20.04, and SteamOS).',
            'Plan for roughly 30 GB of free disk space, a Vulkan 1.3 GPU (VK_EXT_mesh_shader recommended), and 16 GB of RAM. The maintainer tested the Windows v0.1.29 setup end to end on a 6-thread PC against game 1.0.0: first-time generation, compilation, and warm-up took about 20 minutes and built 13,636 shader libraries and compute pipelines (767 compute) with zero failures. Updating later from v0.1.5 onward keeps saves backed up inside backups/ and recompiles only changed parts.',
          ],
          table: {
            headers: ['Asset in v0.1.29', 'Size', 'CPU & OS floor', 'Notes from upstream'],
            rows: [
              ['mkw-recomp-0.1.29-windows-x64.zip', '227.5 MiB', 'Win 10/11 x64, AVX2', 'Standard desktop build; unpack to writable folder'],
              ['mkw-recomp-0.1.29-windows-x64-noavx2.zip', '227.5 MiB', 'Win 10/11 x64, SSE4.2', 'For older x86-64 CPUs missing AVX2 (#82)'],
              ['mkw-recomp-0.1.29-x86_64.AppImage', '240.3 MiB', 'Linux x64, AVX2, glibc 2.31+', 'Data stored under ~/.local/share/mkw-recomp'],
              ['mkw-recomp-0.1.29-x86_64-noavx2.AppImage', '240.3 MiB', 'Linux x64, SSE4.2, glibc 2.31+', 'Older x64 laptops, desktops, and mini PCs'],
              ['mkw-recomp-0.1.29-aarch64.AppImage', '152.8 MiB', 'Linux ARMv8.2+ (LSE, FP16, DotProd)', 'Tested on an Adreno 740 handheld'],
            ],
          },
          afterParagraphs: [
            'If you run mkw-recomp inside Docker or Podman on Linux, allow userfaultfd in the seccomp profile; Docker blocks it by default and drops speed sharply. Also note that on Windows, Switch 2 controllers over USB need WinUSB bound to Interface 1 (never Interface 0) with Zadig, while Bluetooth works directly.',
          ],
        },
        {
          id: 'performance',
          heading: '3. What real player logs say about frame rates',
          paragraphs: [
            'Most YouTube clips show one cherry-picked track on a flagship rig. adriadam10/mkw-recomp takes a stricter route in docs/project/performance.md. For GitHub performance reports (performance.tsv), it pulls numbers straight from attached mkw.log files instead of typed text, noting that self-reported figures were often faster than the logs. Separately, it aggregates player logs submitted through RecompLauncher reviews.',
            'Two numbers matter together: race speed (1.00x equals console pace; anything below 0.98x plays in slow motion when locked to fixed steps) and mean FPS / 1% lows. By release, problem reports fell steeply from 66% on v0.1.7 (29 reviews, 89% of 9 logs below 0.98x) to 22% on v0.1.18 (325 reviews), 11% on v0.1.23 (411 reviews), and 9% on both v0.1.26 (482 reviews) and v0.1.27 (141 reviews). The GPU table below pools logs across releases up through v0.1.27 (not v0.1.29 alone) and shows a sharp gap between discrete cards and handhelds:',
          ],
          table: {
            headers: ['GPU (RecompLauncher logs)', 'Reviews', 'With problems', 'Game logs', 'Speed (median)', 'FPS mean / 1% low'],
            rows: [
              ['RTX 5080', '80', '8%', '14', '1.00x', '60 / 55'],
              ['RTX 4090', '45', '11%', '11', '1.00x', '60 / 51'],
              ['RTX 5070', '131', '11%', '21', '1.00x', '60 / 53'],
              ['RX 9070 XT', '120', '20%', '24', '0.99x', '60 / 49'],
              ['RX 9060 XT', '72', '14%', '18', '1.00x', '59 / 41'],
              ['RTX 3060', '167', '14%', '34', '0.99x', '56 / 29'],
              ['RX 6600', '50', '28%', '12', '0.97x', '53 / 22'],
              ['Radeon Graphics (iGPU)', '73', '29%', '14', '0.92x', '28 / 7'],
              ['Steam Deck', '9', '100%', '9', '0.87x', '30 / 15'],
            ],
          },
          afterParagraphs: [
            'Notice the Steam Deck row: every single one of its 9 RecompLauncher reviews reported an issue, with median speed at 0.87x and 30 fps average. Integrated Radeon graphics average 28 fps with 7 fps 1% lows. If you only own a handheld or older laptop GPU, lower expectations before spending twenty minutes compiling shaders. Note that older logs prior to 0.1.12 include menus in the speed average, which pulls some rows toward 1.00x; v0.1.29 also adds profile-guided optimization cutting CPU time in game code by roughly 8% to 9% on measured rigs, though GPU-bound cards will not speed up.',
          ],
        },
        {
          id: 'whats-new',
          heading: '4. What v0.1.29 actually changed (and how it differs from emulators)',
          paragraphs: [
            'The core AArch64-to-C lifter started from the MIT-licensed totk-pc-recomp codebase and extended it for ARMv8.1 to v8.3 instructions (LSE atomics, CAS, LDAPR). Instead of emulating the GPU on the fly, it maps Switch 2 NVN2 calls directly onto Vulkan and translates SM86 shaders to SPIR-V ahead of time. Out of 699 NVN2 functions, 529 share names with NVN1 and 170 are new.',
            'v0.1.29 stands out for four practical player upgrades: experimental uncapped frame rates (90, 120, 144, 165, 240, display rate, or custom ini values) on game 1.9.0 with physics rescaled from over a thousand hand-read sites (#1433–#1457) so karts stop losing speed on jumps; split-screen players each seeing their own controller glyphs (#1426, tested only on simulated pads so far); a Dynamic detail-distance slider for 1.8.0 and 1.9.0; and DLSS fixes at 2160 lines (#1413 keeps every view visible with 3 or 4 players; #1417 sets Quality mode internal resolution to 2560x1440 instead of 2793x1571).',
            'Optional upscalers (DLSS, FSR 3.1, FSR 4, XeSS on Windows) are not bundled inside the release ZIP. Windows downloads NVIDIA, AMD, and Intel libraries only when you toggle them on; FSR 4 on Linux asks you to supply AMD’s Vulkan library yourself.',
          ],
        },
        {
          id: 'caveats',
          heading: '5. Known rough edges and open issues to read first',
          paragraphs: [
            'Before filing bugs or expecting console polish, scan the roadmap and the 77 open issues:',
          ],
          table: {
            headers: ['Area', 'Current gap (Jan 1, 2027)', 'Where tracked'],
            rows: [
              ['Online multiplayer', 'None. LAN races work; Nintendo online servers do not.', 'README.md, v0.1.29 notes'],
              ['AMD GPU hangs', 'Upload batches split; breadcrumbs added, some hangs remain.', 'docs/project/roadmap.md'],
              ['Menu accuracy', 'Mode, character, and vehicle select still need console parity checks.', 'docs/project/roadmap.md'],
              ['Visual & audio bugs', '3 shader translator bugs, occasional kart shadow flicker, movie audio cuts.', 'docs/project/roadmap.md'],
              ['Recent player reports', 'Logitech G29 FFB test loop (#1539), 2P split-screen bug (#1535), exit code 71 crash (#1533).', 'GitHub Issues'],
              ['AI development disclosure', 'Author notes most typing used Claude Code under human review/testing.', 'README.md'],
            ],
          },
          afterParagraphs: [
            'If you run into trouble, pull the three logs requested by the bug template: logs/mkw.log, logs/launcher.log, and logs/setup.log (next to mkw.exe on Windows or under ~/.local/share/mkw-recomp on Linux). One more sanity note: mods pulled through the optional GameBanana tab can carry native .dll or .so plugins inside plugin/, which execute arbitrary code on your PC. Turn those on only when you inspect and trust the source.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/totk-recomp-guide/', label: 'TotK Recomp v0.5.4 vs v0.6.0-rc4' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'mkw-recomp 版本与显卡实测',
      title: 'mkw-recomp 指南：v0.1.29 版本、实测性能与常见坑',
      description: '核对 mkw-recomp v0.1.29（MIT）：1.0.0/1.8.0/1.9.0 支持差异、超 60 帧实验选项、noavx2 与 ARM64 包、玩家日志显卡中位数与无联机边界。',
      eyebrow: '实用指南',
      h1: 'mkw-recomp 电脑版现状：v0.1.29 选哪个包、显卡能跑多少帧',
      lead: 'mkw-recomp（adriadam10/mkw-recomp，MIT 许可，2,398 星）把 Switch 2《马力欧卡丁车世界》静态重编译成原生 Linux 和 Windows 程序，不走模拟器解释执行。站内目录卡目前还停在 2026-11-11 的快照（当时只支持 1.0.0），而上游在 2026-12-29 发出的 v0.1.29 已经覆盖 1.0.0、1.8.0 和 1.9.0 三个版本，并加入了仅限 1.9.0 的超 60 帧实验模式；Linux ARM64 包也继续随版本发布。',
      readTime: '6 分钟阅读',
      tocLabel: '目录跳转',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '须自备合法 Switch 2 拷贝；本站未做实机试玩。',
      scopeText: '本文数字和限制均核对自 GitHub 发布版 v0.1.29（915b22069734）、main 分支 6373597e9106、release.yml、docs/project/roadmap.md 与 docs/project/performance.md（核查日期 2027-01-01）。本站不提供任何提取、密钥或下载教程。',
      figures: {
        overview: {
          src: '/guides/mkw-recomp-overview-zh.svg',
          width: 920,
          height: 460,
          alt: 'mkw-recomp v0.1.29 三栏速览：支持的游戏版本与仅含运行时的打包机制、Windows 与 Linux 三套发布包及硬件门槛、RecompLauncher 玩家日志显卡帧率中位数。',
          caption: '下载或编译前先看这三栏：v0.1.29 打包机制、选包门槛与玩家日志实测中位数（2027-01-01 核查）。',
        },
      },
      sections: [
        {
          id: 'revisions',
          heading: '1. 支持哪几个补丁版本？为什么发布包有两百多 MB',
          paragraphs: [
            '第一次点开 Releases 页的人，多半会被 153 MB 到 240 MB（二进制 MiB）的包体吓一跳，怀疑里面是不是偷偷塞了游戏文件。其实翻开 .github/workflows/release.yml 就能看明白：所有构建任务都显式带了 --runtime-only 参数，打进包里的是启动界面、原生运行时、LLVM/Clang 编译工具链和 Steam Runtime 系统库，方便你在自己电脑上把自有拷贝现场编译成原生程序，不含任天堂游戏代码或素材。',
            '如果你习惯验明正身，上游给每个发布包和 mkw.exe 都挂了 GitHub Actions 构建证明，可以用 gh attestation verify mkw.exe --repo adriadam10/mkw-recomp 直接验证。MIT 许可同样只覆盖仓库自身代码，不涉及游戏本体权利。',
            '版本匹配很严格，因为每次官方更新的可执行文件都不一样。v0.1.29 目前只认 1.0.0、1.8.0 和 1.9.0；如果是其他补丁版本，需要等拥有该版本合法拷贝的贡献者跑工具补齐映射（跟踪在 Issue #19）。另外看宣传时留意一个细节：v0.1.29 主打的 90/120/144/165/240 帧实验模式只对 1.9.0 生效，而且过场动画、计时赛和局域网联机依然锁定 60 帧。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'mkw-recomp',
              note: '站内卡片仍为 2026-11-11 快照（仅记录 1.0.0）。截至 2027-01-01，上游已到 v0.1.29（915b22069734 / main 6373597e9106），开放 77 个 Issue 与 67 个 PR。',
            },
          ],
        },
        {
          id: 'packages',
          heading: '2. 怎么挑安装包，老 CPU 与存储空间别踩坑',
          paragraphs: [
            '下错包是新手最容易遇到的启动报错来源。常规 x86-64 包默认要求处理器支持 AVX2 指令集；老款只带 SSE4.2 的处理器，必须下文件名里带 noavx2 的包。macOS 目前没有现成发布包；Linux 端 x86-64 和 ARM64 都走 AppImage，要求 glibc 2.31 或更新版本（Debian 11、Ubuntu 20.04 及 SteamOS 都满足）。',
            '本地准备至少约 30 GB 可用空间、支持 Vulkan 1.3 的显卡（建议带 VK_EXT_mesh_shader）和 16 GB 内存。维护者发布 v0.1.29 前用 6 线程 Windows 电脑配 1.0.0 拷贝跑完了整套流程：生成、编译加着色器预热大约耗时 20 分钟，构建了 13,636 个着色器库和计算管线（其中 767 个计算管线），零失败。从 0.1.5 起升级会先把存档自动备到 backups/ 目录，并且只重编变动部分。',
          ],
          table: {
            headers: ['v0.1.29 文件名', '大小', 'CPU 与系统门槛', '上游备注'],
            rows: [
              ['mkw-recomp-0.1.29-windows-x64.zip', '227.5 MiB', 'Win 10/11 x64，AVX2', '主力桌面版，解压到可写目录'],
              ['mkw-recomp-0.1.29-windows-x64-noavx2.zip', '227.5 MiB', 'Win 10/11 x64，SSE4.2', '给缺 AVX2 的老款 x64 处理器（#82）'],
              ['mkw-recomp-0.1.29-x86_64.AppImage', '240.3 MiB', 'Linux x64，AVX2，glibc 2.31+', '默认数据目录 ~/.local/share/mkw-recomp'],
              ['mkw-recomp-0.1.29-x86_64-noavx2.AppImage', '240.3 MiB', 'Linux x64，SSE4.2，glibc 2.31+', '适合无 AVX2 的老款 Linux 主机'],
              ['mkw-recomp-0.1.29-aarch64.AppImage', '152.8 MiB', 'Linux ARMv8.2+（LSE/FP16/DotProd）', '上游在 Adreno 740 掌机做过实测'],
            ],
          },
          afterParagraphs: [
            '在 Docker 或 Podman 里跑 Linux 版时，记得在 seccomp 里放行 userfaultfd，否则默认拦截后速度会掉几倍。Windows 端如果要用 USB 连接 Switch 2 手柄，需要用 Zadig 给 Interface 1（千万别动 Interface 0）换装 WinUSB 驱动；蓝牙连接则无需折腾。',
          ],
        },
        {
          id: 'performance',
          heading: '3. 别信单条视频，看玩家日志汇总的真实帧率',
          paragraphs: [
            '视频网站上剪辑过的几秒实机很难反映平均水平。上游在 docs/project/performance.md 里做得很实在：针对 GitHub 性能报告（performance.tsv），直接从附件 mkw.log 抓数字，不采信用户手填的文字帧数（并明说文字常比日志偏快）；另一部分则汇总了 RecompLauncher 回传的玩家日志。',
            '看这份数据要同时盯两列：比赛速度（1.00x 为主机原速，固定步长下低于 0.98x 就会慢动作）和平均帧率 / 1% 最低帧。先看版本演进趋势：用户报障比例从 0.1.7 的 66%（29 条评价，9 份日志里 89% 低于 0.98x），一路降到 0.1.18 的 22%（325 条）、0.1.23 的 11%（411 条），再到 0.1.26（482 条）和 0.1.27（141 条）的 9%。下面显卡表汇总的是截至 0.1.27 的跨版本日志（并非 v0.1.29 单版成绩），独显和掌机差距非常直白：',
          ],
          table: {
            headers: ['显卡（RecompLauncher 日志）', '评价数', '报障比例', '有效日志', '速度中位', '平均 / 1% 最低帧'],
            rows: [
              ['RTX 5080', '80', '8%', '14', '1.00x', '60 / 55'],
              ['RTX 4090', '45', '11%', '11', '1.00x', '60 / 51'],
              ['RTX 5070', '131', '11%', '21', '1.00x', '60 / 53'],
              ['RX 9070 XT', '120', '20%', '24', '0.99x', '60 / 49'],
              ['RX 9060 XT', '72', '14%', '18', '1.00x', '59 / 41'],
              ['RTX 3060', '167', '14%', '34', '0.99x', '56 / 29'],
              ['RX 6600', '50', '28%', '12', '0.97x', '53 / 22'],
              ['Radeon Graphics（核显）', '73', '29%', '14', '0.92x', '28 / 7'],
              ['Steam Deck', '9', '100%', '9', '0.87x', '30 / 15'],
            ],
          },
          afterParagraphs: [
            '重点看 Steam Deck 那一行：9 份评价全部报障，速度中位只有 0.87x、平均 30 帧；Radeon 核显平均 28 帧、1% 最低帧掉到 7。如果你打算拿老轻薄本核显或 Steam Deck 顶上，建议先降预期。另外 0.1.12 之前的旧日志把菜单算进了速度均值，会显得偏接近 1.00x；v0.1.29 引入了 PGO 训练配置，上游测得游戏代码 CPU 耗时约省 8% 到 9%，不过卡在显卡瓶颈上的机器不会因此涨帧。',
          ],
        },
        {
          id: 'whats-new',
          heading: '4. v0.1.29 改了什么，跟模拟器有什么本质区别',
          paragraphs: [
            '底层的 AArch64→C 提升器源自 MIT 许可的 totk-pc-recomp，再针对 ARMv8.1 到 v8.3 做了扩写（LSE 原子操作、CAS、LDAPR 等）。图形层没有走模拟器动态翻译，而是直接把 Switch 2 的 NVN2 接口映射到 Vulkan，并提前离线把 SM86 着色器转成 SPIR-V。699 个 NVN2 函数里有 529 个与 NVN1 同名，另外 170 个是新增接口。',
            'v0.1.29 对普通玩家影响最大的改动有四件：1.9.0 上新增实验性超 60 帧（90/120/144/165/240、显示器刷新率或 ini 自定义），上游人工读了一千多处步长逻辑（#1433–#1457）来修掉高帧率落地减速；分屏时每位玩家显示自己手柄对应的按键图标（#1426，目前仅在模拟手柄测过，待实体手柄验证）；1.8.0 与 1.9.0 新增动态细节距离档位；以及两项 2160 线 DLSS 修复（#1413 修好 3/4 人分屏视角遮挡；#1417 把 Quality 档内部渲染分辨率由 2793x1571 调回 2560x1440）。',
            '至于 DLSS、FSR 3.1、FSR 4 和 Windows 端 XeSS，发布包里并没有预装闭源动态库。Windows 下只有在设置里主动勾选，才会去厂商官方源拉取；Linux 下用 FSR 4 需要玩家自备 AMD 的 Vulkan 版库文件。',
          ],
        },
        {
          id: 'caveats',
          heading: '5. 开玩前先扫一眼这些已知短板',
          paragraphs: [
            '对照路线图和 77 个开放 Issue，现阶段明显还不能当成成品主机移植：',
          ],
          table: {
            headers: ['模块', '已知问题（2027-01-01）', '出处'],
            rows: [
              ['联网模式', '不支持任天堂官方在线联机；仅支持局域网 LAN 竞速。', 'README、v0.1.29 说明'],
              ['AMD 显卡挂起', '已拆分上传批次并加了故障追踪，但部分驱动仍可能挂死。', 'docs/project/roadmap.md'],
              ['菜单还原度', '模式、角色、车辆选择界面还没逐屏对照主机校完。', 'docs/project/roadmap.md'],
              ['画面与声音', '尚存 3 个着色器翻译 bug、偶发车辆阴影闪烁与过场音频断续。', 'docs/project/roadmap.md'],
              ['近期社区报错', 'G29 力反馈自检死循环（#1539）、双人分屏异常（#1535）、退出码 71 崩溃（#1533）。', 'GitHub Issues'],
              ['AI 辅助开发声明', '作者坦诚大部分代码由 Claude Code 编写，经人工审查与实测后合入。', 'README'],
            ],
          },
          afterParagraphs: [
            '真遇到崩溃提单，记得按模板附上 logs/mkw.log、logs/launcher.log 和 logs/setup.log 三个日志（Windows 在 mkw.exe 同目录，Linux 在 ~/.local/share/mkw-recomp）。顺手提醒一条安全边界：启动器内置的 GameBanana 模组页允许安装带 plugin/ 目录的原生 .dll 或 .so 插件，这类插件会直接跑在你系统里，没确认源码可信前别随便打开。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/totk-recomp-guide/', label: 'TotK Recomp v0.5.4 与 v0.6.0-rc4 对比' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '五分钟核查重编译仓库靠谱程度' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与重写引擎怎么区分' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏' },
      ],
    },
  },
};
