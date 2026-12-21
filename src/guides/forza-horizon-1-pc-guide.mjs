// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const fh1Guide = {
  slug: 'guides/forza-horizon-1-pc-guide/',
  category: 'games',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['forza-horizon1-reimagined'],
  searchTerms: 'forza horizon 1 pc recomp reimagined title update v4 online steam deck linux macos 地平线1 pc 重编译 联机 帧率',
  locales: {
    en: {
      link: 'Forza Horizon 1 on PC guide',
      title: 'Forza Horizon 1 on PC: ReImagined, TU4, Online & Deck FPS',
      description: 'What FH1 ReImagined v0.5.0 really runs on Windows, Linux, and Steam Deck, how Title Update 4 and Forza Live work, and open GPU bugs.',
      eyebrow: 'Project Guide',
      h1: 'Forza Horizon 1 on PC: what ReImagined actually runs',
      lead: 'Searchers keep asking “is Forza Horizon 1 on PC,” “fh1 title update v4,” and “forza horizon 1 online play free.” The short answer: Forza Horizon 1: ReImagined (v0.5.0) compiles the Xbox 360 game locally on Windows and Linux with revived community servers, though you still need your own copy and Steam Deck frame rates stay low.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own 2012 copy required. No playtest claimed.',
      scopeText: 'Official Xbox 360 servers closed August 22, 2023. Every number and bug below comes directly from FH1-ReImagined’s README checked December 21, 2026.',
      figures: {
        overview: {
          src: '/guides/fh1-pc-guide-en.svg',
          width: 920,
          height: 396,
          alt: 'Four-panel summary of Forza Horizon 1: ReImagined covering platforms and frame rates, Title Update 4 and DLC, Forza Live online play, and code signing plus open bugs.',
          caption: 'Key points from FH1-ReImagined v0.5.0 (published December 11, 2026). Check the issue tracker before changing graphics APIs.',
        },
      },
      sections: [
        {
          id: 'status',
          heading: '1. Is Forza Horizon 1 really on PC now?',
          paragraphs: [
            'Yes, through an unofficial open-source static recompilation called Forza Horizon 1: ReImagined (GPL-3.0-or-later, latest release v0.5.0). It uses ReIGlue, a fork of ReXGlue SDK, to translate the Xbox 360 PowerPC executable into C++ on your own PC.',
            'No game code or assets ship in the repository or launcher. You supply your own copy—disc image, Games on Demand package, or extracted folder—and need roughly 4 GB of free RAM during play (15 GB of disk for the build). Notice the official sources rule too: the maintainers warn that any ZIP claiming to contain the game itself did not come from them.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'forza-horizon1-reimagined',
              note: 'GPL-3.0-or-later. Launcher ships for Windows (SignPath signed) and Linux (Flatpak / .tar.gz); local forza.exe is unsigned.',
            },
          ],
        },
        {
          id: 'performance',
          heading: '2. Windows, Linux, macOS, and Steam Deck performance',
          paragraphs: [
            'The launcher officially supports 64-bit Windows 10/11 (Vulkan or Direct3D 12; maintainers recommend keeping Vulkan on Windows unless troubleshooting) and Linux x86-64 (Vulkan 1.3). On macOS, there is no launcher download—only an experimental Apple Silicon source build where opening drives render, while full races, saves, and controllers still need validation.',
            'Performance varies wildly by CPU and GPU. On a Ryzen 7 7800X3D with a Radeon RX 9060 XT, the team measured 59.9 fps free roam at a 60 cap and 75.7 fps in a 7-AI race when uncapped to 120. On a Steam Deck, player reports land around 15 to 20 fps in free roam (and lower in 8-car races), while 4-core laptops sit around 15 to 25 fps. The Deck preset uses 30 fps (or 40 at 40 Hz), AMD FSR 1, and MSAA off. A 10th-gen Intel UHD laptop hit about 7 fps at best.',
          ],
          table: {
            headers: ['Hardware (team/player report)', 'Free roam', 'Notes'],
            rows: [
              ['Ryzen 7 7800X3D + RX 9060 XT (60 cap)', '59.9 fps', 'Team benchmark; 7-AI race held 59.6 fps'],
              ['Ryzen 7 7800X3D + RX 9060 XT (120 cap)', '115.2 fps', 'GPU emulation caps race around 75.7 fps'],
              ['Steam Deck (0.1.27 test / reports)', '~15-20 fps', '8-car race dropped near 8 fps; stick to 30 fps cap'],
              ['10th-gen Intel UHD laptop', '~7 fps', 'Legacy Vulkan drivers crash; launcher falls back to D3D12'],
            ],
          },
        },
        {
          id: 'tu4-dlc',
          heading: '3. Title Update 4 (TU4) and the 23 DLC packages',
          paragraphs: [
            'People search “fh1 title update v4” because TU4 is optional yet important: it unlocks Horizon Rally and the 1000 Club, alongside optional support for all 23 DLC packages you supply yourself.',
            'Two rules trip people up after installing TU4. First, TU4 players and base-game players cannot share online rooms. Second, once a save profile touches TU4, the base game refuses to load it with a “MISSING TITLE UPDATE” error. Back up your profile folder before switching versions.',
          ],
        },
        {
          id: 'online',
          heading: '4. Online play is back—without Xbox accounts',
          paragraphs: [
            'Forza Live stands in for the closed Xbox 360 servers. You can connect to the public server (configured in Online > Servers with no port forwarding), pick a community relay, or self-host using Python 3 or Docker. It creates an online identity automatically with no sign-up or Xbox key.',
            'What works: Horizon World free roam for up to 8 players, Co-op Festival events, Rivals, leaderboards, clubs, and photo/design sharing. What does not: the Auction House has no in-game screens to open even though the server stores auctions, and some club lobbies still stall out over long sessions.',
          ],
        },
        {
          id: 'bugs',
          heading: '5. Known bugs and safety checks before running',
          paragraphs: [
            'Check the launcher download against SHA256SUMS. The Windows installer, launcher, and uninstaller are code-signed via SignPath Foundation; the forza.exe built locally on your machine is never signed, and Linux packages are unsigned too.',
            'Open graphics and stability bugs include Vulkan stutter on some NVIDIA setups with a warm shader cache, green texture glitches, greenish reflections on Direct3D 12, flashing/black video on certain AMD and Intel machines, occasional mid-race crashes, and alt-tab aborts on some NVIDIA cards. Leaving Graphics API on Vulkan is the recommended starting point on Windows.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/forza-horizon1-reimagined/', label: 'FH1 ReImagined catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & Steam Deck ports matrix' },
      ],
    },
    'zh-CN': {
      link: '地平线 1 PC 重编译指南',
      title: '极限竞速：地平线 1 PC 版现状：TU4、联机与 Steam Deck 帧率',
      description: '依据 FH1 ReImagined v0.5.0 一手文档说明：Windows/Linux/macOS 支持、TU4 与 DLC 房间隔离、Forza Live 联机及已知显卡问题。',
      eyebrow: '项目指南',
      h1: '极限竞速：地平线 1 PC 版（ReImagined）到底能玩到什么程度',
      lead: '后台高频词里一直有“forza horizon 1 pc”“fh1 title update v4”和“online play free”。一句话说清：Forza Horizon 1: ReImagined（v0.5.0）能在 Windows 和 Linux 上把你自备的 Xbox 360 版现场编成原生程序，也能接回社区联机服；但 macOS 仍是实验性质，Steam Deck 帧率也偏低。',
      readTime: '6 分钟阅读',
      tocLabel: '目录',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '需自备 2012 原版拷贝，未做实机测试。',
      scopeText: '微软官方 Xbox 360 服务器已于 2023-08-22 关闭。下文数字与已知问题均来自 FH1-ReImagined 仓库 2026-12-21 的公开 README。',
      figures: {
        overview: {
          src: '/guides/fh1-pc-guide-zh.svg',
          width: 920,
          height: 396,
          alt: 'Forza Horizon 1 ReImagined v0.5.0 四格速查图，涵盖平台与帧率、TU4 与 DLC、Forza Live 联机、代码签名与已知问题。',
          caption: 'FH1-ReImagined v0.5.0（2026-12-11 发布）核心要点。切显卡 API 前建议先对照仓库 Issue。',
        },
      },
      sections: [
        {
          id: 'status',
          heading: '1. 地平线 1 真有原生 PC 版了吗？',
          paragraphs: [
            '有，但不是官方发行，而是 GPL-3.0-or-later 开源静态重编译项目 Forza Horizon 1: ReImagined（最新标签 v0.5.0）。它用 ReIGlue（基于 ReXGlue SDK 的分支）把 Xbox 360 的 PowerPC 可执行文件在你自己电脑上翻成 C++ 再编译。',
            '仓库和启动器不带任何游戏代码或素材，需要你自己准备原版光盘镜像、Games on Demand 包或解包文件夹；玩起来大约占 4 GB 空闲内存，构建需留出约 15 GB 硬盘。官方特别提醒：网上任何号称“打包好游戏本体”的压缩包都不是他们发的。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'forza-horizon1-reimagined',
              note: 'GPL-3.0-or-later。Windows 启动器经 SignPath 免费签名，Linux 提供 Flatpak 与 .tar.gz；本地编出的 forza.exe 不带签名。',
            },
          ],
        },
        {
          id: 'performance',
          heading: '2. Windows、Linux、macOS 和 Steam Deck 实测帧率',
          paragraphs: [
            '正式支持 64 位 Windows 10/11（Vulkan 或 D3D12，官方建议默认留 Vulkan）和 Linux x86-64（Vulkan 1.3）。macOS 没有启动器安装包，只有实验性的 Apple Silicon 源码构建，目前刚到能跑开场驾驶，完整赛事、存读档和手柄还没验完。',
            '帧率吃 CPU 和显卡差别很大。开发团队在 Ryzen 7 7800X3D + RX 9060 XT 上锁 60 帧能稳住 59.9 fps（7 AI 赛 59.6 fps），开到 120 帧漫游 115.2 fps。但放到 Steam Deck 上，玩家普遍反馈自由漫游只有约 15–20 fps，8 车比赛跌到 8 fps 左右；四核笔记本大约 15–25 fps，10 代 Intel UHD 核显最高也就 7 fps。掌机上建议锁 30 fps（40 Hz 屏可试 40）、开 FSR 1、关 MSAA。',
          ],
          table: {
            headers: ['硬件（团队/玩家回报）', '自由漫游', '说明'],
            rows: [
              ['7800X3D + RX 9060 XT（锁 60）', '59.9 fps', '团队测试；7 AI 比赛 59.6 fps'],
              ['7800X3D + RX 9060 XT（锁 120）', '115.2 fps', '比赛受 GPU 模拟限制约 75.7 fps'],
              ['Steam Deck（0.1.27 测试/反馈）', '约 15–20 fps', '8 车比赛约 8 fps；保持 30 fps 上限'],
              ['10 代 Intel UHD 核显', '约 7 fps', '旧驱动跑 Vulkan 会崩，自动改走 D3D12'],
            ],
          },
        },
        {
          id: 'tu4-dlc',
          heading: '3. Title Update 4（TU4）和 23 个 DLC 怎么回事？',
          paragraphs: [
            '很多人专门搜 “fh1 title update v4”，因为 TU4 虽然可选，但想玩 Horizon Rally 拉力扩展和 1000 Club 就离不开它。项目也支持从你自己的合法拷贝里挂载全部 23 个 DLC 包。',
            '切 TU4 之前记住两条坑：第一，装了 TU4 的玩家和原版玩家进不了同一个联机房；第二，存档一旦在 TU4 下保存过，退回原版会直接报 “MISSING TITLE UPDATE” 拒绝读取。折腾前先备份存档文件夹。',
          ],
        },
        {
          id: 'online',
          heading: '4. 联机确实复活了，而且不用 Xbox 账号',
          paragraphs: [
            'Forza Live 替代了已经关停的 Xbox 360 联机服务。你在启动器的 Online > Servers 里直接选公共服就能连（免端口转发），也可以选志愿节点，或用 Python 3 / Docker 自建私服。不用注册账号，也不用输入 Xbox 密钥，首次启动会自动生成本地身份。',
            '目前通的功能包括 8 人 Horizon World 自由漫游、合作嘉年华赛事、Rivals 排行、车友会以及拍照/涂装分享。还没通的是拍卖行——服务端能存数据，但游戏本体里压根没有对应界面可点；另外俱乐部房间待久了偶有进不去人的报告。',
          ],
        },
        {
          id: 'bugs',
          heading: '5. 运行前看一眼签名与已知毛病',
          paragraphs: [
            '下载完建议对一下 SHA256SUMS。Windows 安装包、启动器和卸载器由 SignPath Foundation 免费代码签名；但在你电脑上现编出来的 forza.exe 永远不带签名，Linux 包也没有签名。',
            '公开追踪里的老问题包括：部分 N 卡在 Vulkan 着色器预热后仍会卡顿、绿色贴图异常、D3D12 绿色反射、切窗 Alt+Tab 闪退，以及少数 AMD/Intel 机器黑屏闪烁。Windows 用户没遇到兼容报错的话，先别乱切 D3D12。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/forza-horizon1-reimagined/', label: '查看 FH1 ReImagined 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与 Steam Deck 移植支持矩阵' },
      ],
    },
  },
};
