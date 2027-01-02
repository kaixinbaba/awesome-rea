// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const gtaVcsRecompGuide = {
  slug: 'guides/gta-vcs-recomp-guide/',
  category: 'games',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  author: 'Jeff Xun',
  featuredProjects: ['gta-vcs-recomp'],
  searchTerms: 'gta vcs recomp vice city stories pc port v0.3.1 macos apple silicon linux steam deck distrobox slus-21590 recomplauncher 罪恶都市物语 静态重编译 安装 报错',
  locales: {
    en: {
      link: 'GTA VCS Recomp v0.3.1 setup',
      title: 'GTA VCS Recomp v0.3.1: Setup, Sizes & Post-Release Fixes',
      description: 'GTA VCS Recomp v0.3.1 (GPL-3.0): half-size Windows and macOS downloads, Linux Distrobox mode, USA SLUS-21590 rules, and 26 main commits since Dec 27.',
      eyebrow: 'Field Guide',
      h1: 'GTA VCS Recomp v0.3.1: what shrank, how each OS builds it, and what landed on main',
      lead: 'GTA VCS Recomp (gothamor/gta-vcs-recomp, GPL-3.0, 909 stars) statically recompiles the PS2 USA release of Grand Theft Auto: Vice City Stories (SLUS-21590) into a native Windows, Linux, or Apple Silicon Mac binary. It is not the original Vice City (VC). Our directory card still points to a November 2, 2026 snapshot mentioning only Windows launcher releases, while v0.3.1 (December 27, 2026) cuts the Windows and macOS downloads by more than half, drops FFmpeg, and adds an experimental Distrobox path for SteamOS and Bazzite.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own USA PS2 disc required. No playtest claimed here.',
      scopeText: 'Every number below comes from gothamor/gta-vcs-recomp release v0.3.1 (tag target 826fa832596f), main HEAD a6c2ae39e7c6, launcher.yml, docs/LINUX.md, docs/MACOS.md, and docs/LAUNCHER.md checked January 2, 2027. No ISO download or dumping guide appears on this site.',
      figures: {
        overview: {
          src: '/guides/gta-vcs-recomp-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of GTA VCS Recomp v0.3.1 covering archive size drops from v0.3.0, Windows/Linux/macOS build requirements, and 26 commits added on main through January 2, 2027.',
          caption: 'Quick check before pulling GTA VCS Recomp: archive sizes, per-OS toolchains, and what sits on main outside v0.3.1.',
        },
      },
      sections: [
        {
          id: 'release-diff',
          heading: '1. v0.3.0 to v0.3.1: why the archives dropped by half',
          paragraphs: [
            'If you downloaded v0.3.0 in mid-November, the v0.3.1 release page looks noticeably lighter. That is not missing runtime code. Between those two tags the project wrote its own MPEG-2 decoder for intro movies and committed pre-generated SPIR-V and MSL shader text directly in the tree, removing FFmpeg from all three platforms and dropping glslang from Linux.',
            'Checking .github/workflows/launcher.yml confirms there is no game code or game data inside any published file. The workflow packages source, launcher, scripts, and platform support files only; your own PC reads SLUS_215.90 from your disc image during local compilation.',
            'One warning before upgrading: v0.3.1 changes how the game is compiled, so updating triggers one full rebuild (the same wait as a first build). Memory cards stay untouched.',
          ],
          table: {
            headers: ['Release file', 'v0.3.0 size', 'v0.3.1 size', 'Change', 'v0.3.1 downloads'],
            rows: [
              ['windows.zip', '80.9 MiB', '36.7 MiB', '-54.6% (2.20x smaller)', '2,781'],
              ['macos-arm64.dmg', '44.7 MiB', '20.4 MiB', '-54.3% (2.19x smaller)', '146'],
              ['x86_64.AppImage', '36.5 MiB', '27.1 MiB', '-25.8% (1.35x smaller)', '450'],
            ],
          },
          afterParagraphs: [
            'Note on the title mix-up: search logs keep sending “gta vc recomp” queries to this page. Vice City Stories (VCS) and Vice City (VC) are separate games. If you are looking at GTA III, San Andreas, or trying to compare open-source GTA projects side by side, read our GTA comparison guide linked at the bottom instead.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'gta-vcs-recomp',
              note: 'Catalog entry still shows checked 2026-11-02 (Windows launcher only). As of January 2, 2027, GitHub stands at v0.3.1 with a macOS arm64 DMG and a Linux AppImage, plus 76 open issues and 24 open PRs.',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '2. Platform requirements and the first-build gotchas',
          paragraphs: [
            'The launcher keeps setup identical on all three desktop systems: pick a build folder, point it at your USA PS2 disc image (SLUS-21590), grab missing build tools, compile locally, and press Play. Where players get stuck is almost always folder paths, old CPUs, or read-only Linux images.',
            'On Windows, extract VCSLauncher.exe to a short local folder such as C:\\Games\\VCS. Skip Program Files and skip OneDrive-synced Desktop or Documents folders because the build creates thousands of files. Note the difference between the tagged release and main: the v0.3.1 launcher still invokes Microsoft’s free C++ build tools installer (about 6 GB, needs Windows admin permission), although manual python tools/build.py builds already fetch llvm-mingw. Main commit 49402c5 (December 31, 2026) retires Visual Studio from the launcher too, downloading llvm-mingw (~190 MB) plus CMake and Ninja (~55 MB) into build\\build-tools without administrator rights.',
            'On macOS, only Apple Silicon (M1 or later) on macOS 13+ is supported; Intel Macs are out. Drag VCSLauncher into Applications, approve it once in System Settings > Privacy & Security > Open Anyway (unsigned app), and let the launcher trigger Apple’s free Command Line Tools installer. Homebrew LLVM is skipped because its bitcode cannot link with Apple’s ld64 under ThinLTO.',
          ],
          table: {
            headers: ['Platform', 'Renderer', 'Build tools fetched / needed', 'Key limitation from docs'],
            rows: [
              ['Windows x64', 'Direct3D 11', 'v0.3.1 launcher: ~6 GB MSVC (admin); main: ~245 MB llvm-mingw', 'SSE4.2+ CPU; 20-60 min first build; unsigned exe'],
              ['Linux x64', 'Vulkan 1.3', 'clang 19+, lld, SDL3 dev libs (glibc 2.35+)', 'Ubuntu 22.04 / Debian 12 add apt.llvm.org'],
              ['SteamOS / Bazzite', 'Vulkan 1.3', 'Distrobox Fedora 43 container (~1 GB, no sudo)', 'Tested on Mac stub only; no real Deck test yet'],
              ['macOS arm64', 'Metal 3', 'Apple Command Line Tools (macOS 13+)', 'Apple Silicon only; no Intel Mac support'],
            ],
          },
          afterParagraphs: [
            'For Steam Deck, Bazzite, and Silverblue, v0.3.1 adds a Set up the container button on the Build tools step. It builds inside a Distrobox container named vcs-build so read-only OS files stay untouched, and the resulting binary runs natively outside the container. Upstream explicitly notes this was verified only with a Distrobox stand-in on a Mac on December 27, 2026; expect rough edges until real hardware reports come in.',
          ],
        },
        {
          id: 'main-ahead',
          heading: '3. What sits on main ahead of v0.3.1 (26 commits)',
          paragraphs: [
            'Because GitHub Actions only publishes releases on v* tags, v0.3.1 is already 26 commits behind main (a6c2ae39e7c6, January 2, 2027). If you are waiting on specific fixes or RecompLauncher support, check whether they actually shipped in your download before filing a duplicate bug.',
          ],
          table: {
            headers: ['Commit date', 'Change on main', 'In v0.3.1 tag?'],
            rows: [
              ['2026-12-30', 'Round free-aim circle in widescreen (#168) and SDL wheel ticks (#163)', 'No (main only)'],
              ['2026-12-30', 'Taxi tip drain speed fix above 30 fps (#208)', 'No (main only)'],
              ['2026-12-30', '6 disc subtitle languages in F2 (EN, ES, FR, DE, IT, EN-US)', 'No (main only)'],
              ['2026-12-31', 'Retired Visual Studio fallback; reuses installed tools (49402c5)', 'No (main only)'],
              ['2026-12-31', 'RecompLauncher Easy Setup + save card transfer with rollback backups', 'No (main only)'],
              ['2027-01-02', 'macOS M1 profile check for RecompLauncher setup & card transfers (a6c2ae3)', 'No (main only)'],
            ],
          },
          afterParagraphs: [
            'For the RecompLauncher integration on main, the maintainer tested Linux with the RecompLauncher 0.95.0-beta.3 client (Intel HD 530), while macOS M1 was checked only by running the profile’s setup and play commands directly with RECOMPLAUNCHER=1 and no client UI. Catalog installation from a published release, cloud sync, the Windows client, and the Mac client are all explicitly listed as untested. Also note that the subtitle selector changes dialogue text only; menus and mission objectives remain in English.',
          ],
        },
        {
          id: 'fixes-and-issues',
          heading: '4. Bugs fixed in v0.3.1 and issues still open',
          paragraphs: [
            'Alongside half-size downloads, v0.3.1 lets F2 > Graphics scale Internal resolution up to your monitor size without restarting the game. It also fixes random crashes after a few minutes (#241), Windows builds failing with & in the folder name (#196, #247), spaces in macOS paths (#179, #191), stale Linux builds after system updates (#225), Debian 13 clang misdetection, and memory growth plus quit hangs on macOS. Two fixes are explicitly marked "hopefully fixed" because the author could not reproduce them: first-frame crashes on some AMD Linux cards (#210, #237) and Windows certificate download errors (#116).',
            'Speed claims vary wildly by hardware, so anchor expectations to the author’s dated benchmark in docs/PERFORMANCE.md (October 25, 2026, PGO + ThinLTO, 640x448 internal resolution on an i7-7700K + GTX 1080 Ti): 223 fps at Fort Baxter, 150 fps during the AI drive, and a 208 fps median across 40 world tour points (120 fps slowest). Those figures were not re-measured for v0.3.1. Before blaming your GPU on a crash, check the 76 open issues:',
          ],
          table: {
            headers: ['Issue / area', 'What users report', 'Status (Jan 2, 2027)'],
            rows: [
              ['#262 / #246', 'Illegal instruction crash on older CPUs', 'Open; needs SSE4.2+ rebuilt for host'],
              ['#251', 'Linux / SteamOS black screen & spinlock during STINGS.PSS', 'Open; reproduces with VCS_RHI=null'],
              ['#264', 'Severe frame-rate drop in mission Jive Drive', 'Open'],
              ['#243 / #239', 'Cutscene stutters; 16:10 model culling at top edge', 'Open'],
              ['docs/LINUX.md', 'render_check.py (PS2X_HW_COMPARE) hangs Intel HD 530', 'Workaround: PS2X_HW_POSTFX=bt'],
            ],
          },
          afterParagraphs: [
            'If a run dies silently, run python tools/doctor.py to verify folder, compiler, CPU level, and disc state, then python tools/report.py to zip logs without bundling game files or saves. Only USA SLUS-21590 is accepted; any other region exits with unsupported executable build.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/open-source-gta-engines-compared/', label: 'GTA III, San Andreas, and VCS compared' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in five minutes' },
        { href: '/guides/recomp-status/', label: 'Recomp status across listed games' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'GTA VCS Recomp v0.3.1 避坑与更新',
      title: 'GTA VCS Recomp v0.3.1 指南：包体砍半、三端门槛与主分支新改动',
      description: '核查 GTA VCS Recomp v0.3.1（GPL-3.0）：Win/Mac 安装包缩小超 54%、SteamOS 容器安装现状、美版 SLUS-21590 限制及发版后 26 个提交。',
      eyebrow: '实用指南',
      h1: 'GTA VCS Recomp v0.3.1 实况：包体砍半、三端怎么建、主分支多了什么',
      lead: 'GTA VCS Recomp（gothamor/gta-vcs-recomp，GPL-3.0，909 星）把 PS2 美版《侠盗猎车手：罪恶都市物语》（SLUS-21590）静态重编译为原生 Windows、Linux 与 Apple Silicon Mac 程序。它不是老版《罪恶都市》（VC）。站内目录卡还停在 2026-11-02（只写了 Windows 启动器），而 2026-12-27 发布的 v0.3.1 已经把 Win 和 Mac 下载体积砍掉一半以上，移除了 FFmpeg 依赖，并新增面向 SteamOS 和 Bazzite 的 Distrobox 容器方案。',
      readTime: '6 分钟阅读',
      tocLabel: '目录跳转',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '须自备美版 PS2 原盘拷贝；本站未做实机通关测试。',
      scopeText: '本文数字均核对自 gothamor/gta-vcs-recomp 的 v0.3.1（标签指向 826fa832596f）、main 分支 a6c2ae39e7c6、launcher.yml、docs/LINUX.md、docs/MACOS.md 与 docs/LAUNCHER.md（2027-01-02 核查）。不提供任何镜像下载或提取教程。',
      figures: {
        overview: {
          src: '/guides/gta-vcs-recomp-overview-zh.svg',
          width: 920,
          height: 460,
          alt: 'GTA VCS Recomp v0.3.1 三栏速览：v0.3.0 与 v0.3.1 包体变化、三端构建工具条件以及 2027-01-02 主分支新增的 26 个提交。',
          caption: '动手前先扫这三栏：下载瘦身幅度、各平台工具门槛与尚未打标签的主分支改动。',
        },
      },
      sections: [
        {
          id: 'release-diff',
          heading: '1. v0.3.0 到 v0.3.1：下载包为什么一下轻了一半',
          paragraphs: [
            '如果你还留着 11 月中旬的 v0.3.0，点开 v0.3.1 发布页会觉得体积少了一大截。这并不是砍功能：作者给过场影片写了自研 MPEG-2 解码器，又把预生成的 SPIR-V 和 MSL 着色器文本直接提交进仓库，三端都不再捆绑 FFmpeg，Linux 端也甩掉了 glslang。',
            '翻开 .github/workflows/launcher.yml 可以确认，CI 产出的压缩包和 AppImage 只装源码、启动器、脚本和运行依赖，不含任何游戏代码或素材。真正把 SLUS_215.90 编成可执行文件，是在玩家自己电脑上完成的。',
            '升级前有心理准备：v0.3.1 改了整体构建方式，更新后需要完整重编一次（耗时与首次安装接近），但记忆卡存档不会被碰。',
          ],
          table: {
            headers: ['发布文件', 'v0.3.0 体积', 'v0.3.1 体积', '缩减幅度', 'v0.3.1 下载量'],
            rows: [
              ['windows.zip', '80.9 MiB', '36.7 MiB', '减小 54.6%（约 2.20 倍）', '2,781'],
              ['macos-arm64.dmg', '44.7 MiB', '20.4 MiB', '减小 54.3%（约 2.19 倍）', '146'],
              ['x86_64.AppImage', '36.5 MiB', '27.1 MiB', '减小 25.8%（约 1.35 倍）', '450'],
            ],
          },
          afterParagraphs: [
            '顺带消一次歧义：搜索日志里经常有人搜“gta vc recomp”落到本站 VCS 页。VCS（罪恶都市物语）和 VC（罪恶都市）是两款游戏。想横向对比 GTA 3、圣安地列斯和 VCS 三个站内开源项目的，请直接点文末的 GTA 对比指南。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'gta-vcs-recomp',
              note: '站内卡片仍是 2026-11-02 快照（仅记录 Windows 启动器）。截至 2027-01-02，GitHub 已到 v0.3.1，提供 Win/Linux/Apple Silicon Mac 三端启动器，开放 76 个 Issue 与 24 个 PR。',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '2. 三个平台的构建门槛与首次编译避坑',
          paragraphs: [
            '三端流程基本一样：选构建目录、指认美版 PS2 镜像（SLUS-21590）、补齐编译工具、本地编译、点击启动。大家最容易卡住的地方就三件：路径太长或带同步盘、老处理器缺指令集、以及只读系统装不上依赖包。',
            'Windows 端请把压缩包解压到像 C:\\Games\\VCS 这样的短路径，别放 Program Files，也别放进 OneDrive 同步的桌面或文档，因为构建过程会生成数千个小文件。注意标签版与主分支的差异：v0.3.1 的图形启动器仍会调用微软免费的 C++ 编译工具安装器（约 6 GB，需要管理员授权），只有手动跑 python tools/build.py 才会拉取 llvm-mingw；主分支提交 49402c5（2026-12-31）才在启动器里正式退役了 Visual Studio，改为免管理员按需下载 llvm-mingw（约 190 MB）和缺失的 CMake/Ninja（约 55 MB）。',
            'macOS 仅支持 M1 及更新的 Apple Silicon 芯片配 macOS 13+，不支持 Intel Mac。拖进“应用程序”后首次打开会被未签名拦截，去“系统设置 → 隐私与安全性”点“仍要打开”，然后装上 Apple 免费的 Command Line Tools 即可。构建脚本会刻意跳过 Homebrew 的 LLVM，因为其 bitcode 无法配合苹果的 ld64 做 ThinLTO。',
          ],
          table: {
            headers: ['平台', '渲染后端', '所需构建工具', '文档标明的关键限制'],
            rows: [
              ['Windows x64', 'Direct3D 11', 'v0.3.1 启动器：约 6 GB MSVC（需授权）；main：约 245 MB llvm-mingw', '需 SSE4.2+；首编 20–60 分钟；exe 未签名'],
              ['Linux x64', 'Vulkan 1.3', 'clang 19+、lld、SDL3 开发库（glibc 2.35+）', 'Ubuntu 22.04 / Debian 12 自动补 apt.llvm.org'],
              ['SteamOS / Bazzite', 'Vulkan 1.3', 'Distrobox Fedora 43 容器（约 1 GB，免密码）', '仅在 Mac 模拟环境测过，尚未真机测 Deck'],
              ['macOS arm64', 'Metal 3', 'Apple Command Line Tools（macOS 13+）', '仅限 Apple Silicon；不支持 Intel Mac'],
            ],
          },
          afterParagraphs: [
            '针对 Steam Deck、Bazzite、Silverblue 这类只读根目录系统，v0.3.1 在工具步骤加了“Set up the container”按钮，靠系统自带 Distrobox 拉起 vcs-build 容器完成编译，生成的游戏仍在宿主系统直接跑。上游说得很坦白：2026-12-27 只在 Mac 上拿替身脚本验证过，真机表现还得等玩家反馈。',
          ],
        },
        {
          id: 'main-ahead',
          heading: '3. v0.3.1 发完才几天，主分支已经多了 26 个提交',
          paragraphs: [
            '仓库只在打 v* 标签时发布安装包，所以 2027-01-02 的 main 分支（a6c2ae39e7c6）已经比 v0.3.1 超前 26 个提交。如果你在等某项修复或 RecompLauncher 支持，先看清它在不在你下载的包里。',
          ],
          table: {
            headers: ['提交日期', 'main 分支改动', '是否在 v0.3.1 包内'],
            rows: [
              ['2026-12-30', '宽屏下自由瞄准圆环恢复正圆（#168）与滚轮半格不再误跳电台（#163）', '否（仅在 main）'],
              ['2026-12-30', '修复超过 30 帧时出租车小费倒计时过快（#208）', '否（仅在 main）'],
              ['2026-12-30', 'F2 可切换光盘内 6 种对白字幕语言（EN/ES/FR/DE/IT/EN-US）', '否（仅在 main）'],
              ['2026-12-31', '正式退役 Visual Studio 回退逻辑，优先复用本机工具（49402c5）', '否（仅在 main）'],
              ['2026-12-31', '接入 RecompLauncher 简易构建与双卡存档安全转移', '否（仅在 main）'],
              ['2027-01-02', '补完 macOS M1 下 RecompLauncher 配置与存档转移自测（a6c2ae3）', '否（仅在 main）'],
            ],
          },
          afterParagraphs: [
            'RecompLauncher 这块，作者在 Linux 上用正式客户端 0.95.0-beta.3（Intel HD 530）做了实测；macOS M1 上只直接带 RECOMPLAUNCHER=1 跑了配置里的 setup 和 play 命令，没有打开客户端。至于“从已发布目录直装”“云同步”“Windows 客户端”和“Mac 客户端”，文档都明确标为未测。另注意字幕语言切换只改对话文本，菜单与任务目标保持英文。',
          ],
        },
        {
          id: 'fixes-and-issues',
          heading: '4. v0.3.1 修了哪些坑，哪些问题还挂着',
          paragraphs: [
            '除了包体瘦身，v0.3.1 让 F2 → Graphics 的内部分辨率直接按显示器上限缩放，而且切换免重启。已修掉的痛点包括玩几分钟随机崩溃（#241）、Windows 路径含 & 符号失败（#196/#247）、macOS 路径带空格报错（#179/#191）、Linux 系统更新后构建失效（#225）、Debian 13 误判 clang 过旧，以及 macOS 越玩内存越大和退出卡死。另有两处作者注明“希望已修好”（没能亲自复现）：部分 AMD 显卡 Linux 首帧崩溃（#210/#237）和部分 Windows 机器下载证书报错（#116）。',
            '帧率预期别听剪辑视频，看 docs/PERFORMANCE.md 里带日期的记录（2026-10-25，PGO + ThinLTO，640×448 内部分辨率，i7-7700K + GTX 1080 Ti）：Fort Baxter 223 帧、AI 自动驾驶 150 帧、40 个巡检点中位数 208 帧（最低 120 帧）。这些数字还没在 v0.3.1 重测。遇到报错可以先对照当前 76 个开放 Issue：',
          ],
          table: {
            headers: ['编号 / 文档', '玩家报告的问题', '状态（2027-01-02）'],
            rows: [
              ['#262 / #246', '老 CPU 提示缺少所需指令集崩溃', '开放；需 SSE4.2+ 并在本机重新编译'],
              ['#251', 'Linux/SteamOS 播 STINGS.PSS 黑屏且游戏线程 100% 自旋卡死', '开放；连 VCS_RHI=null 也会复现'],
              ['#264', '任务 Jive Drive 出现严重掉帧', '开放'],
              ['#243 / #239', '过场卡顿；16:10 画面顶部偶有模型消失', '开放'],
              ['docs/LINUX.md', 'render_check.py 对比模式在 Intel HD 530 挂死', '临时绕过：加 PS2X_HW_POSTFX=bt'],
            ],
          },
          afterParagraphs: [
            '真遇到启动无响应，在终端跑 python tools/doctor.py 能一次查完路径、编译器、指令集和镜像状态；需要提交反馈就用 python tools/report.py 打包日志（不会塞进游戏文件或存档）。镜像方面目前只收美版 SLUS-21590，欧版或日版都会直接报错退出。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/open-source-gta-engines-compared/', label: 'GTA 3、圣安地列斯与 VCS 三者对比' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/guides/recomp-status/', label: '按游戏查看重编译进度' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏' },
      ],
    },
  },
};
