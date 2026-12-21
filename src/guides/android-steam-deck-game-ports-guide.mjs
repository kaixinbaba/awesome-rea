// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const handheldPortsGuide = {
  slug: 'guides/android-steam-deck-game-ports-guide/',
  category: 'games',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['openyamm', 'kartpad', 'minish-cap-3ds', 'zelda-wwhd-recomp', 'gt3-revisited', 'pvz-portable'],
  searchTerms: 'android ios apk steam deck linux 3ds game port recomp openyamm kartpad padmint minish cap wwhd 安卓 苹果 掌机 移植',
  locales: {
    en: {
      link: 'Android & Steam Deck ports',
      title: 'Android, iOS, Steam Deck & 3DS Game Ports Matrix (2026)',
      description: 'Which listed ports and recomps actually run off Windows: OpenYAMM Android, KartPad APK/PadMint, GT3 Revisited, Wind Waker HD, and Minish Cap 3DS.',
      eyebrow: 'Platform Guide',
      h1: 'Android, iOS, Steam Deck, and 3DS ports: what actually runs off Windows',
      lead: 'Plenty of search traffic hits our catalog asking “openyamm android,” “kartpad apk,” “kartpad ios,” “wind waker hd recomp android,” or “minish cap 3ds port.” Most game recomp projects still start on Windows, so here is a clean check of which active entries really document mobile, Mac, Linux, or handheld builds.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own copy required. Upstream platform claims.',
      scopeText: 'Matrix entries reflect active catalog listings and upstream READMEs checked December 21, 2026. We do not list withdrawn projects or verify device-by-device phone performance.',
      figures: {
        matrix: {
          src: '/guides/handheld-ports-matrix-en.svg',
          width: 920,
          height: 426,
          alt: 'Platform matrix comparing Android, iOS, macOS, Linux or Steam Deck, and 3DS or VR support across six listed projects.',
          caption: 'Green cells indicate prebuilt downloads or explicitly documented targets; amber cells require building locally, sideloading, or Apple Silicon.',
        },
      },
      sections: [
        {
          id: 'matrix',
          heading: '1. Quick matrix of active off-Windows entries',
          paragraphs: [
            '“Supports Android” means very different things across projects. On OpenYAMM or KartPad, there is a prebuilt APK you install and feed your own game folder. On iOS, Apple’s rules mean you usually build locally or sideload with tools like PadMint plus AltStore or Sideloadly.',
            'Scan the matrix before downloading anything, then double-check your exact region and revision requirement below.',
          ],
          figure: 'matrix',
        },
        {
          id: 'android-ios',
          heading: '2. Android and iOS highlights (and regional traps)',
          paragraphs: [
            'Three listed entries stand out for phone and tablet players, each with a sharp catch you should check first:',
          ],
          cards: [
            {
              id: 'openyamm',
              note: 'v3.28 (Dec 21, 2026), GPL-3.0. Ships Windows/Linux packages and an Android APK for Might & Magic VI-VIII; macOS and iOS require building from docs.',
            },
            {
              id: 'kartpad',
              note: 'v0.8.15 (Dec 18, 2026), GPL-3.0. Android APK plus PadMint local builds for iPhone/iPad/Mac. Only PAL RMCP01 rev 0 Mario Kart Wii is supported.',
            },
            {
              id: 'gt3-revisited',
              note: 'v0.9.7 (Dec 19, 2026), MIT. Runs on Android, iOS, macOS, Linux, and Quest 3 (tested). Touch controls move/resize, plus Bluetooth wheel/pad support.',
            },
          ],
          afterParagraphs: [
            'KartPad trips up the most newcomers: if you tap Import Game on an ISO or WBFS without your Wii’s 16-byte common key, it throws “Game Data Import Failed.” The easiest fix documented by upstream is extracting the DATA folder once in Dolphin and copying those ~2,000 files to the phone via USB or zip (not Google Drive folder picking).',
          ],
        },
        {
          id: 'wiiu-portable',
          heading: '3. Wind Waker HD, PvZ-Portable, and The Minish Cap 3DS',
          paragraphs: [
            'If you are hunting for handheld Nintendo ports specifically, three more listed projects deserve a quick reality check:',
          ],
          cards: [
            {
              id: 'zelda-wwhd-recomp',
              note: 'MPL-2.0. Documents macOS (Apple Silicon), Windows, Linux, and Android Vulkan builds from your own Wii U USA/EU copy. True 60 fps is experimental.',
            },
            {
              id: 'pvz-portable',
              note: 'LGPL-3.0-or-later. Cross-platform SDL/OpenGL ES port for PvZ GOTY (1.2.0.1073 EN recommended). Upstream notes touch UIs are not mobile-optimized.',
            },
            {
              id: 'minish-cap-3ds',
              note: 'v2.2, GPL-3.0-or-later. Native Nintendo 3DS dual-screen port (CIA/3DSX) reading USA or EU GBA game files. Adaptive skipping helps Old 3DS.',
            },
          ],
          afterParagraphs: [
            'Notice how The Minish Cap 3DS handles older hardware: New 3DS runs the full 804 MHz + L2 cache + C-Stick turbo path, while Old 3DS uses adaptive frame-skip so inputs and audio stay near 60 Hz even when rendering dips.',
          ],
        },
        {
          id: 'steam-deck',
          heading: '4. Steam Deck and Linux reality check',
          paragraphs: [
            'Not every Windows recomp runs smoothly on a Steam Deck yet. Recompia’s AppImage reports roughly 26 to 53 fps in player feedback, while Forza Horizon 1: ReImagined averages around 15 to 20 fps in free roam and drops further in 8-car races. On Linux desktop, check Vulkan 1.3 driver support first—most native recomp ports skip OpenGL completely except fallbacks like GT3 Revisited’s OpenGL ES path.',
            'Also watch out for unverified rumor videos promising mobile ports of games that do not have an active, license-clean listing here. If a random site offers an APK already packed with copyrighted assets, close it.',
          ],
          table: {
            headers: ['Project', 'Mobile / Deck packaging', 'Sharpest limitation'],
            rows: [
              ['OpenYAMM (v3.28)', 'Android APK; Linux .tar.gz (glibc 2.35+)', 'Requires original MM VI-VIII data; Apple builds DIY'],
              ['KartPad (v0.8.15)', 'Android APK; iOS/Mac via PadMint', 'PAL RMCP01 rev 0 only; ~6 GB free; GPU issues open'],
              ['Wind Waker HD Recomp', 'Local build for Android/Linux/Apple Silicon', 'Geometry shaders & rectangle primitives incomplete'],
              ['PvZ-Portable', 'Cross-platform SDL / OpenGL ES', 'Touch UI not mobile-optimized; GOTY 1.2.0.1073 EN best'],
              ['The Minish Cap 3DS (v2.2)', 'CIA / 3DSX on real 3DS', 'USA/EU GBA files only; Old 3DS uses frame skip'],
              ['Recompia (v0.25.10)', 'Android APK (11+); Linux AppImage', 'Needs Vulkan 1.3; Deck ~26-53 fps player-reported'],
            ],
          },
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recompia-faq-setup-steam-deck/', label: 'Recompia FAQ & Steam Deck' },
        { href: '/guides/forza-horizon-1-pc-guide/', label: 'Forza Horizon 1 on PC guide' },
        { href: '/guides/gran-turismo-3-4-pc-decomp-status/', label: 'GT3 Revisited vs GT4 Decomp' },
      ],
    },
    'zh-CN': {
      link: '安卓与 Steam Deck 移植矩阵',
      title: '安卓、iOS、Steam Deck 与 3DS 游戏移植矩阵（2026）',
      description: '汇总离开 Windows 后真能跑的收录项目：OpenYAMM 安卓、KartPad APK/PadMint、GT3 Revisited、风之杖 HD、缩小帽 3DS 与限制。',
      eyebrow: '平台指南',
      h1: '安卓、iOS、Steam Deck 与 3DS：哪些收录项目真能离开 Windows',
      lead: '后台一直在出这类长尾词：“openyamm android”“kartpad apk”“kartpad ios”“wind waker hd recomp android”“minish cap 3ds port”。大多数重编译项目依然只先做 Windows，这篇把站内确实写明了非 Windows 平台的活跃项目拉了一张对照表。',
      readTime: '6 分钟阅读',
      tocLabel: '目录',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '需自备正版拷贝，信息取自上游 README。',
      scopeText: '表格按 2026-12-21 的现行收录条目与上游仓库文档整理，不包含已撤下项目，也未做逐机型的手机实测。',
      figures: {
        matrix: {
          src: '/guides/handheld-ports-matrix-zh.svg',
          width: 920,
          height: 426,
          alt: '六款站内项目在安卓、iOS、macOS、Linux/Steam Deck 与 3DS/VR 平台的对照矩阵图。',
          caption: '绿底表示有现成包或上游明确记载支持；琥珀底表示需要自行编译、侧载或仅限 Apple Silicon。',
        },
      },
      sections: [
        {
          id: 'matrix',
          heading: '1. 一张表看清 6 个非 Windows 活跃项目',
          paragraphs: [
            '同是“支持安卓”，省心程度差很远。OpenYAMM 和 KartPad 会直接发 APK，装好导入游戏文件就行；但到了 iOS 上，受苹果限制往往要自己用 PadMint 这类工具编译，再通过 AltStore 或 Sideloadly 侧载。',
            '先对照下面的平台矩阵，再去下面核对你手上游戏拷贝的版本和地区要求。',
          ],
          figure: 'matrix',
        },
        {
          id: 'android-ios',
          heading: '2. 安卓和 iOS 热门三项（以及最容易踩的坑）',
          paragraphs: [
            '手机平板玩家搜得最多的就是这三个，各自都有个刚性门槛：',
          ],
          cards: [
            {
              id: 'openyamm',
              note: 'v3.28（2026-12-21），GPL-3.0。发 Win/Linux 包和安卓 APK（支持魔法门 VI–VIII）；macOS 和 iOS 需按文档自行编译。',
            },
            {
              id: 'kartpad',
              note: 'v0.8.15（2026-12-18），GPL-3.0。提供安卓 APK，iPhone/iPad/Mac 需用 PadMint 本地构建。只认欧版 PAL RMCP01 rev 0。',
            },
            {
              id: 'gt3-revisited',
              note: 'v0.9.7（2026-12-19），MIT。覆盖安卓、iOS、macOS、Linux 和 Quest 3（已测），触控按键可拖动缩放，也认蓝牙手柄。',
            },
          ],
          afterParagraphs: [
            'KartPad 新手最常卡在“Game Data Import Failed”：直接导 ISO/WBFS 需要你自己的 Wii 16 字节 common key。上游推荐的最省事办法是先在 Dolphin 里 Extract Entire Disc 抽出 DATA 文件夹，再用数据线或打成 zip 拷进手机本地解压（别从 Google Drive 直接选文件夹），大约 2,000 个文件要拷齐。',
          ],
        },
        {
          id: 'wiiu-portable',
          heading: '3. 风之杖 HD、PvZ-Portable 和缩小帽 3DS',
          paragraphs: [
            '另外三个掌机/任天堂方向的热门条目，限制各不相同：',
          ],
          cards: [
            {
              id: 'zelda-wwhd-recomp',
              note: 'MPL-2.0。文档列明支持 M 芯片 Mac、Win、Linux 和安卓 Vulkan 本地构建（需 Wii U 美/欧版）。原生 60 帧仍在实验。',
            },
            {
              id: 'pvz-portable',
              note: 'LGPL-3.0-or-later。跨平台 SDL/OpenGL ES 重实现，推荐 PvZ 年度版 1.2.0.1073 英文资产。上游注明触控 UI 未针对手机优化。',
            },
            {
              id: 'minish-cap-3ds',
              note: 'v2.2，GPL-3.0-or-later。原生 3DS 双屏移植（CIA/3DSX），支持美版/欧版 GBA 原盘数据，老 3DS 会自动跳帧保手感。',
            },
          ],
          afterParagraphs: [
            '缩小帽 3DS 对新老机器的分档做得很细：New 3DS 开启 804 MHz、L2 缓存与 C 摇杆加速；Old 3DS 用自适应跳过绘制来尽量稳住 60 Hz 输入和音频。',
          ],
        },
        {
          id: 'steam-deck',
          heading: '4. Steam Deck 和 Linux 的真实预期',
          paragraphs: [
            '并不是所有 Windows 重编译放到 Steam Deck 上都流畅。玩家反馈 Recompia AppImage 大约能跑 26 到 53 fps；地平线 1 ReImagined 在自由漫游只有约 15–20 fps，8 车竞速更低。桌面 Linux 则先确认显卡驱动支不支持 Vulkan 1.3——除了 GT3 Revisited 这类保留 OpenGL ES 回退的项目，绝大多数原生移植都只走 Vulkan。',
            '还有一条防坑底线：网上经常冒出某些大作“安卓直装打包 APK”的视频，在本站查不到合规源码或许可证的，基本不要碰。',
          ],
          table: {
            headers: ['项目', '移动 / 掌机形态', '最关键限制'],
            rows: [
              ['OpenYAMM (v3.28)', '安卓 APK；Linux .tar.gz（glibc 2.35+）', '需魔法门 VI–VIII 原版数据；苹果端需自编'],
              ['KartPad (v0.8.15)', '安卓 APK；iOS/Mac 走 PadMint', '仅限欧版 RMCP01 rev 0；留 6 GB 空间'],
              ['Wind Waker HD Recomp', '安卓/Linux/M 芯片本地构建', '几何着色器等图形特性尚未齐备'],
              ['PvZ-Portable', '跨平台 SDL / OpenGL ES', '触控未针对手机优化；推荐年度英文版'],
              ['缩小帽 3DS (v2.2)', '真机 CIA / 3DSX', '仅美/欧版 GBA 文件；老 3DS 靠跳帧'],
              ['Recompia (v0.25.10)', '安卓 APK（11+）；Linux AppImage', '需 Vulkan 1.3；Deck 反馈约 26–53 fps'],
            ],
          },
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recompia-faq-setup-steam-deck/', label: 'Recompia 常见问题与 Steam Deck' },
        { href: '/zh/guides/forza-horizon-1-pc-guide/', label: '地平线 1 PC 重编译指南' },
        { href: '/zh/guides/gran-turismo-3-4-pc-decomp-status/', label: 'GT3 Revisited 与 GT4 反编译区别' },
      ],
    },
  },
};
