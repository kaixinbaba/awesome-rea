// Bilingual long-form editorial guide. English and Chinese are written independently.
export const classicPortsGuide = {
  slug: 'guides/classic-game-ports-pc-browser/',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['ps2-web-recomp', 'downhill-revived', 'openyamm', 'cricket07-browser'],
  searchTerms: 'PS2 Xbox 360 PC browser game ports WebGPU WebAssembly San Andreas Forza Horizon OpenYAMM 经典游戏移植 浏览器',
  locales: {
    en: {
      link: 'Classic PC & browser ports',
      title: 'Classic Game Ports on PC & Browser: PS2, Xbox 360, Old PC',
      description: 'What actually works today across Windows, Linux, Steam Deck, macOS, and WebGPU browser experiments for PS2, Xbox 360, and classic PC games.',
      eyebrow: 'Platform Guide',
      h1: 'Classic game ports across PC, Steam Deck, and the browser',
      lead: 'Search terms like “PS2 games in browser” or “Forza Horizon 1 PC” bring a lot of readers to this directory. Reality is narrower than social clips suggest: Windows x64 moves fastest, Steam Deck varies wildly by driver, and browser WebGPU ports are still small, self-supplied experiments.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'No free browser ROMs here.',
      scopeText: 'Every project below expects legally obtained discs, ISOs, or PC game installs supplied locally by the user. We reviewed public READMEs and release logs without playtesting gameplay.',
      figures: {
        platforms: {
          src: '/guides/platforms-stack-en.svg',
          width: 920,
          height: 390,
          alt: 'Platform matrix comparing Windows x64, Linux or Steam Deck, macOS or mobile, and WebAssembly browser ports with their common bottlenecks.',
          caption: 'The exact same game series can feel easy on Windows and stubborn on Linux, macOS, or Chrome depending on drivers and retail copy checks.',
        },
      },
      sections: [
        {
          id: 'platforms',
          heading: 'Start with your operating system, not the hype clip',
          paragraphs: [
            'Most recompilation launchers ship on Windows x64 first because that is where the maintainers test. Linux and Steam Deck follow quickly when a project leans on SDL3 and Vulkan, though handheld frame rates and AMD driver bugs still bite. macOS works cleanly on selective engines, yet many hobby builds stay unsigned or source-only.',
            'Then there is the browser. Compiling translated code to WebAssembly with WebGPU looks cool in a demo video, yet it is the earliest target of the bunch. Expect unimplemented system calls, browser flags turned off by default, and manual local builds rather than a one-click arcade site.',
          ],
          figure: 'platforms',
        },
        {
          id: 'browser-reality',
          heading: '1. Browser ports are experiments, not instant web arcades',
          paragraphs: [
            'Take ps2-web-recomp (MIT, checked 2026-11-02). It statically recompiles PS2 EE code to WebAssembly, and upstream reports two brought-up titles so far: Gran Turismo 4 and God of War II. Try random games outside that pair and you will likely hit an unimplemented system call or GS graphics feature. On top of that, Chrome on Linux keeps WebGPU off by default.',
            'Cricket 07 in the browser (MIT, checked 2026-11-17) tells a similar story from the old PC side: it needs your own unprotected retail executable matching a specific patch profile, and the SafeDisc-wrapped disc executable will not work. Neither repo hands out game data.',
          ],
        },
        {
          id: 'ps2-xbox',
          heading: '2. PS2, Xbox, and Xbox 360: watch the exact disc region',
          paragraphs: [
            'Console projects often bind tightly to one release region or revision. Downhill Revived (GPL-3.0, checked 2026-10-31) targets the USA PlayStation 2 disc SCUS-97177 on Windows first, with macOS and Linux marked experimental. DOA2U-RE (GPL-3.0-or-later, checked 2026-10-28) targets Xbox Disc 2 as an active alpha bring-up: menus, attract mode, and character select work per the author, while plenty of modes remain untried.',
            'Forza Horizon 1: ReImagined (GPL-3.0-or-later, checked 2026-12-13) shows the next layer of real-world nuance. Its launcher builds locally from your own 2012 copy and supports Windows and Linux, while the team notes low frame rates on Steam Deck, stutter on some NVIDIA rigs, and occasional crashes.',
          ],
        },
        {
          id: 'old-pc',
          heading: '3. Classic PC engine rewrites age differently',
          paragraphs: [
            'Classic PC projects are often calmer to follow because files sit in ordinary folders instead of console disc partitions. OpenYAMM (GPL-3.0, checked 2026-10-17) targets Might and Magic VI through VIII in C++ and SDL3 across Windows, Linux, and Android using your original data.',
            'Check commit activity before investing a weekend, though. SanAndreasUnity (MIT, checked 2026-10-19) reached v4.x releases, yet its last upstream push was mid-2023 and the author plainly notes it will not become a complete reimplementation. OpenTS2 (MPL-2.0, checked 2026-10-19) is even earlier: main menu and neighborhood view, not yet a replacement for The Sims 2.',
          ],
          cards: [
            {
              id: 'ps2-web-recomp',
              note: 'PS2 EE to WebAssembly + WebGPU. Upstream reports two brought-up titles (GT4, God of War II); other titles hit missing syscalls or GS features.',
            },
            {
              id: 'downhill-revived',
              note: 'Matching PS2 decomp port tied to USA SCUS-97177. Beta 0.7.4; Windows primary, Mac/Linux experimental, online races still experimental.',
            },
            {
              id: 'openyamm',
              note: 'Active C++/SDL3 engine rewrite covering Might and Magic VI–VIII across Windows, Linux, and Android with original data.',
            },
            {
              id: 'cricket07-browser',
              note: 'WebAssembly + WebGPU port of 2006 PC Cricket 07. Requires an unprotected executable matching the patch profile; SafeDisc retail EXE unsupported.',
            },
          ],
        },
        {
          id: 'summary-table',
          heading: 'Which era fits your machine right now',
          table: {
            headers: ['Project', 'Source era', 'Checked date', 'Key catch before trying'],
            rows: [
              ['ps2-web-recomp', 'PS2 → Wasm/WebGPU', '2026-11-02', 'Two brought-up games; WebGPU required'],
              ['Downhill Revived', 'PS2 (USA SCUS-97177)', '2026-10-31', 'Exact USA ISO; Mac/Linux experimental'],
              ['Forza Horizon 1: ReImagined', 'Xbox 360 (2012)', '2026-12-13', 'Steam Deck low FPS; NVIDIA stutter reported'],
              ['OpenYAMM', 'PC (MM6–8)', '2026-10-17', 'Needs original MM6–8 data; ongoing polish'],
              ['SanAndreasUnity', 'PC (GTA SA)', '2026-10-19', 'Last push mid-2023; incomplete by design'],
              ['OpenTS2', 'PC (Sims 2)', '2026-10-19', 'Menu and neighborhood view only'],
            ],
          },
          paragraphs: [
            'Use this snapshot to align expectations before digging into a build guide:',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Static recomp vs decomp vs engine rewrite' },
        { href: '/guides/recomp-status/', label: 'Recomp status by game' },
        { href: '/categories/games/', label: 'Browse all games & engines' },
      ],
    },
    'zh-CN': {
      link: 'PC 与浏览器端经典移植现状',
      title: 'PS2、Xbox 360 与经典 PC 游戏移植现状：能上浏览器吗？',
      description: '实话拆解 PS2 网页重编译、Xbox 360 本地启动器、经典 PC 引擎重实现在 Windows、Linux/Steam Deck、macOS 与 WebGPU 浏览器端的真实门槛。',
      eyebrow: '平台实况',
      h1: '老游戏搬上 PC、Steam Deck 和浏览器，现在到底跑到哪一步了',
      lead: '不少人搜着 “PS2 games in browser” 或 “Forza Horizon 1 PC” 找到本站。但实际情况比演示片段窄得多：Windows x64 跑得最快，Steam Deck 要看驱动脸色，而浏览器 WebGPU 移植大多还停留在“一两款验证作品 + 自己本地构建”的阶段。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '不是免费网页游戏站。',
      scopeText: '下文所有项目都要求用户自备合法获得的原版光盘、镜像或 PC 安装文件。本文基于公开 README 与发行记录整理，未做实机试玩。',
      figures: {
        platforms: {
          src: '/guides/platforms-stack-zh.svg',
          width: 920,
          height: 390,
          alt: 'Windows x64、Linux/Steam Deck、macOS/移动端与浏览器 WebAssembly 四个平台在经典游戏移植中的门槛对照图。',
          caption: '同一款老游戏，Windows 上顺风顺水，换到 Linux、macOS 或浏览器可能就卡在驱动和校验上。',
        },
      },
      sections: [
        {
          id: 'platforms',
          heading: '先看你手头是什么系统，再看演示视频',
          paragraphs: [
            '大多数重编译启动器都是 Windows x64 优先，道理很简单——作者自己平时就在 Windows 上测。如果项目底层走的是 SDL3 加 Vulkan，Linux 和 Steam Deck 往往跟得快一些，但掌机帧率偏低和 AMD 驱动挂起依然常见。macOS 在少数引擎项目上挺顺，可大量个人打包依旧没有签名，或者干脆只给了源码编译路线。',
            '至于浏览器端，把翻译后的代码编成 WebAssembly 再接 WebGPU 听起来很酷，但它其实是这几个目标里最早期的一个。未实现的系统调用、默认关闭的 WebGPU 开关，以及需要本地自己搭环境，都是绕不开的门槛。',
          ],
          figure: 'platforms',
        },
        {
          id: 'browser-reality',
          heading: '1. 浏览器移植是技术实验，不是点开即玩的游戏厅',
          paragraphs: [
            '就拿 ps2-web-recomp（MIT，核对日期 2026-11-02）来说。它把 PS2 EE 代码静态重编译到 WebAssembly，作者目前明确记录跑起来的只有《GT 赛车 4》和《战神 2》两款。换别的游戏塞进去，大概率会撞上没实现的系统调用或 GS 图形特性。另外，Linux 上的 Chrome 默认把 WebGPU 关着，还得自己开。',
            '老 PC 这边的 Cricket 07 浏览器版（MIT，核对日期 2026-11-17）也类似：必须自备匹配版本特征、且不带 SafeDisc 保护的原版可执行文件，直接拿带光盘校验的零售 EXE 跑不起来。这两个仓库都不会给你分发游戏数据。',
          ],
        },
        {
          id: 'ps2-xbox',
          heading: '2. PS2、Xbox 与 Xbox 360：区版不对直接卡住',
          paragraphs: [
            '主机项目对光盘区版和修订号挑得很死。Downhill Revived（GPL-3.0，核对日期 2026-10-31）只对美版 PS2 光盘 SCUS-97177，Windows 是主力，Mac/Linux 标为实验性。DOA2U-RE（GPL-3.0-or-later，核对日期 2026-10-28）瞄准的是 Xbox 2 号盘，早期 Alpha 里作者记录能启动、进菜单和选人，但大量模式还没试过。',
            '《极限竞速：地平线 1 ReImagined》（GPL-3.0-or-later，核对日期 2026-12-13）的细节也很典型：启动器基于你自己的 2012 年原版在本地构建，支持 Windows 和 Linux，但团队直接列出 Steam Deck 帧率低、部分 NVIDIA 机器卡顿、偶有崩溃。',
          ],
        },
        {
          id: 'old-pc',
          heading: '3. 经典 PC 引擎重实现：文件好读，但要看项目活不活跃',
          paragraphs: [
            '老 PC 游戏的数据大多规规矩矩躺在普通目录里，不用拆主机镜像，所以引擎重实现走得更稳。比如 OpenYAMM（GPL-3.0，核对日期 2026-10-17）用 C++ 和 SDL3 覆盖《魔法门 6–8》，Windows、Linux 和安卓都能跑，用原版数据即可。',
            '不过折腾前记得看一眼提交时间。SanAndreasUnity（MIT，核对日期 2026-10-19）发到过 v4.x，但上游最后一次推送停在 2023 年中，作者自己也写明了不会做成完整替代品。OpenTS2（MPL-2.0，核对日期 2026-10-19）就更早了，目前只到主菜单和社区预览界面，离玩《模拟人生 2》还远着呢。',
          ],
          cards: [
            {
              id: 'ps2-web-recomp',
              note: 'PS2 EE → WebAssembly + WebGPU。目前上游记录跑起 GT4 与《战神 2》两款；其他游戏容易卡在未实现系统调用。',
            },
            {
              id: 'downhill-revived',
              note: '美版 SCUS-97177 的对齐反编译移植。Beta 0.7.4，Windows 主力，Mac/Linux 与联机竞速仍属实验。',
            },
            {
              id: 'openyamm',
              note: '活跃的 C++/SDL3 重实现，覆盖《魔法门 6–8》，支持 Windows、Linux 和安卓，需自备原版数据。',
            },
            {
              id: 'cricket07-browser',
              note: '2006 年 PC 版 Cricket 07 的 WebAssembly + WebGPU 移植，需自备无 SafeDisc 保护且匹配配置的可执行文件。',
            },
          ],
        },
        {
          id: 'summary-table',
          heading: '对照表：现在各自值不值得折腾',
          paragraphs: [
            '动手搭环境前，拿这张表核一下各自年代、核对日期和硬卡点：',
          ],
          table: {
            headers: ['项目', '原平台 / 路线', '核对日期', '动手前先看清'],
            rows: [
              ['ps2-web-recomp', 'PS2 → Wasm/WebGPU', '2026-11-02', '仅 2 款验证作品；需开启 WebGPU'],
              ['Downhill Revived', 'PS2（美版 SCUS-97177）', '2026-10-31', '认死美版 ISO；Mac/Linux 实验性'],
              ['Forza Horizon 1: ReImagined', 'Xbox 360（2012）', '2026-12-13', 'Deck 帧率偏低；部分 N 卡卡顿'],
              ['OpenYAMM', 'PC（魔法门 6–8）', '2026-10-17', '需自备原版数据；持续打磨中'],
              ['SanAndreasUnity', 'PC（GTA SA）', '2026-10-19', '2023 年中停更；不会做全量替代'],
              ['OpenTS2', 'PC（模拟人生 2）', '2026-10-19', '仅主菜单和社区预览界面'],
            ],
          },
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '静态重编译、反编译与引擎重实现的区别' },
        { href: '/zh/guides/recomp-status/', label: '按游戏查看重编译进度' },
        { href: '/zh/categories/games/', label: '浏览全部游戏与引擎项目' },
      ],
    },
  },
};
