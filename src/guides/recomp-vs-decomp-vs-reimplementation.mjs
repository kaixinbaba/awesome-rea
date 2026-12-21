// Bilingual long-form editorial guide. English and Chinese are written independently.
export const routesGuide = {
  slug: 'guides/recomp-vs-decomp-vs-reimplementation/',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['xc2-recomp', 'sm64ds-decomp', 'gt3-revisited', 'ruffle'],
  searchTerms: 'static recompilation decompilation engine reimplementation emulator difference 静态重编译 反编译 独立引擎重实现 模拟器 区别',
  locales: {
    en: {
      link: 'Recomp vs decomp vs rewrite',
      title: 'Recomp vs Decomp vs Engine Rewrite: Real Differences',
      description: 'Four ways classic games reach modern PCs: static recomp, decomp, engine rewrites, and compatibility layers, compared with real catalog projects.',
      eyebrow: 'Tech Primer',
      h1: 'Static recomp, decomp, engine rewrite, or emulator?',
      lead: 'Headlines call all of them “native PC ports.” That shortcut hides four completely different engineering trades. Before you expect mods, 120 fps, or painless updates, check which path a project actually took.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own copy required. No runtime audit.',
      scopeText: 'Every game project named here reads assets or code from a legally obtained original copy. We reviewed public READMEs, licenses, and release metadata; we did not playtest them.',
      figures: {
        matrix: {
          src: '/guides/routes-matrix-en.svg',
          width: 920,
          height: 448,
          alt: 'Comparison chart of static recompilation, decompilation, engine reimplementation, and compatibility runtimes across method, output, speed, and catalog examples.',
          caption: 'Pick a row by what you actually want to do: play fast on modern hardware, read clean source, port to mobile/VR, or run hundreds of older files.',
        },
      },
      sections: [
        {
          id: 'why-it-matters',
          heading: 'Why the label changes what you get',
          paragraphs: [
            'Two projects can target the exact same console and still behave like opposite worlds. One translates raw machine instructions straight into C++ so a game runs quickly on a PC. Another spends years turning those same instructions back into clean, human-readable functions. A third skips the original executable altogether and writes a brand-new engine that reads the old maps, textures, and saves.',
            'Knowing the difference saves real frustration. If you ask a static recomp maintainer why modders cannot easily redesign the UI, or ask an engine rewrite author why a shadow shader looks slightly off, the answer lives right in the architecture.',
          ],
          figure: 'matrix',
        },
        {
          id: 'static-recomp',
          heading: '1. Static recompilation: fast start, ugly output',
          paragraphs: [
            'Static recompilation translates an original game executable ahead of time from a console CPU architecture (like PowerPC or ARM) into C or C++. Then you pair the generated code with a thin runtime that stands in for console system calls and graphics APIs.',
            'That explains why projects such as XC2 Recomp (checked 2026-12-13) and Recompia (checked 2026-12-13) show up faster than multi-year hand decompilations. You do not have to understand every enemy state machine before seeing the title screen. The trade-off shows up right after boot: translated functions are hard for humans to read, platform support depends heavily on GPU drivers (for example AVX2 and Vulkan 1.3 requirements), and upstream patches can tie a build tightly to one game update like 3.0.1 NA/EU or 3.0.0 JP.',
          ],
        },
        {
          id: 'decomp',
          heading: '2. Matching decompilation: slow to build, best for mods',
          paragraphs: [
            'In a matching decompilation, contributors manually rewrite assembly back into structured C or C++ until compiling it produces the exact original bytes (or matches function by function). It is painstaking work that often takes years.',
            'Look at SM64DS Decomp (MIT, checked 2026-10-22) or Downhill Revived (GPL-3.0, checked 2026-10-31). The payoff is clean, inspectable source code where other developers can fix long-standing quirks, port controls properly, or build mods without guessing what a generated variable name means. The catch is patience: even when matching hits near completion, linking a full standalone PC port still takes extra engineering.',
          ],
        },
        {
          id: 'engine-rewrite',
          heading: '3. Independent engine reimplementation: best cross-platform reach',
          paragraphs: [
            'An engine rewrite does not translate the old binary at all. Authors inspect file formats, physics notes, and observable behavior, then write a new engine from scratch that loads your legally owned data files.',
            'That freedom is why OpenRCT2 (GPL-3.0-or-later, checked 2026-10-12) and GT3 Revisited (MIT, checked 2026-12-13) reach platforms the original game never dreamed of. GT3 Revisited targets desktop operating systems, mobile, Meta Quest, and PC VR using original disc images you supply. The downside is fidelity at the edges: subtle lighting effects, physics quirks, or obscure script edge cases often start as approximations and take years of bug reports to nail down.',
          ],
        },
        {
          id: 'compatibility',
          heading: '4. Compatibility layers and runtimes: wide coverage, extra overhead',
          paragraphs: [
            'Instead of rebuilding one game at a time, a compatibility project replaces the runtime underneath thousands of programs. Ruffle (Apache-2.0 OR MIT, checked 2026-10-14) implements Adobe Flash / SWF in Rust and WebAssembly so archived animations and small games keep working in modern browsers without the old plugin.',
            'Emulators sit in this same broader family: they give you wide compatibility fast, at the price of translating instructions or simulating console hardware live while you play. And just like the other three routes, a runtime never grants rights to redistribute copyrighted games or SWF files.',
          ],
          cards: [
            {
              id: 'xc2-recomp',
              note: 'Static recomp example: moves fast onto Windows/Linux, tied to specific updates (3.0.1 NA/EU, 3.0.0 JP) with early cloud-flicker and GPU-memory caveats.',
            },
            {
              id: 'sm64ds-decomp',
              note: 'Matching decomp example: readable C/C++ recovery where matching is essentially complete, while PC port linking remains ongoing.',
            },
            {
              id: 'gt3-revisited',
              note: 'Engine rewrite example: fresh codebase targeting desktop, mobile, and VR from your own disc image, with approximated visual effects noted openly.',
            },
            {
              id: 'ruffle',
              note: 'Compatibility runtime example: mature Rust/Wasm Flash player covering many SWF files, though ActionScript edge gaps remain.',
            },
          ],
        },
        {
          id: 'table',
          heading: 'Quick pick by what you care about',
          paragraphs: [
            'If you are browsing Awesome REA and trying to guess what a project can realistically deliver in the next year, match its label against this table:',
          ],
          table: {
            headers: ['If you want...', 'Best fit', 'Main trade-off'],
            rows: [
              ['One newer console game running natively sooner', 'Static recompilation', 'Harder to mod; picky about game updates & GPU drivers'],
              ['Readable C/C++ source for bug fixes and deep mods', 'Matching decompilation', 'Slow progress; linking a standalone port can lag behind'],
              ['Phone, Mac, Linux, or VR ports from old discs', 'Engine reimplementation', 'Visual effects and tiny physics quirks start approximate'],
              ['Running many titles built for one dead runtime', 'Compatibility / emulator', 'Higher CPU/GPU cost; per-title polish varies widely'],
            ],
          },
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in five minutes' },
        { href: '/guides/recomp-status/', label: 'Recomp status by game' },
        { href: '/categories/games/', label: 'Browse all games & engines' },
      ],
    },
    'zh-CN': {
      link: '重编译与反编译的区别',
      title: '静态重编译、反编译、引擎重实现和模拟器有什么区别？',
      description: '用 4 个真实在架开源项目和一张路线对比图，讲清静态重编译、反编译、独立引擎重实现和兼容层在代码可读性、进度速度与跨平台能力上的真实差别。',
      eyebrow: '技术入门',
      h1: '静态重编译、反编译、重实现、模拟器，别再混为一谈',
      lead: '外媒和短视频总喜欢把它们统称为“原生 PC 移植版”。一个简称省事，却盖住了四条完全不同的工程路子。想弄明白为什么有的项目半年就能进实机、有的折腾五年还在对字节，得先看它选的是哪条路。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版拷贝，不做运行实测。',
      scopeText: '下文提到的游戏项目均要求用户自备合法获得的原版文件。本文仅基于各自公开 README、许可证与发行记录撰写，未做游戏实测。',
      figures: {
        matrix: {
          src: '/guides/routes-matrix-zh.svg',
          width: 920,
          height: 448,
          alt: '静态重编译、反编译、独立引擎重实现与兼容层四条技术路线的原理、结果与站内示例对照图。',
          caption: '想玩得快、想读干净代码、想上手机/VR、还是想跑一整批老格式，各自对应的路线完全不一样。',
        },
      },
      sections: [
        {
          id: 'why-it-matters',
          heading: '叫法差两个字，你能拿到手的东西差十万八千里',
          paragraphs: [
            '同一台主机的两款老游戏，社区折腾出来的结果可能完全不是一回事：有的直接把机器指令提前翻成 C++ 跑起来；有的花几年时间把汇编人工还原成干净函数；还有的压根不碰原程序指令，从头另写一套引擎去读你自己的旧数据。',
            '把这四件事分清，很多疑惑自己就解开了。比如为什么静态重编译项目不好随便改 UI，为什么引擎重实现项目里某个光影特效“看着差不多但不太一样”，根子都在架构上。',
          ],
          figure: 'matrix',
        },
        {
          id: 'static-recomp',
          heading: '1. 静态重编译：起势最快，但代码难读',
          paragraphs: [
            '静态重编译的做法很直接：提前把原机指令（比如 PowerPC 或 ARM）批量翻成 C/C++，再套一层薄运行时接管系统调用和图形接口，最后编译成桌面程序。',
            '这也是为什么像 XC2 Recomp（核对日期 2026-12-13）和 Recompia（核对日期 2026-12-13）这类项目冒头这么快——不用先把游戏里每个状态机摸透，就能先把菜单拉起来。代价同样明显：生成出来的代码人不爱读、不好魔改；对显卡驱动和指令集挑剔（比如硬要 AVX2 和 Vulkan 1.3）；而且常常只认死某个特定补丁号（比如美欧 3.0.1 或日版 3.0.0）。',
          ],
        },
        {
          id: 'decomp',
          heading: '2. 反编译（尤其是对齐反编译）：慢工出细活，改 Mod 最舒服',
          paragraphs: [
            '对齐反编译走的是最笨但也最扎实的一条路：开发者对照汇编，手工把一个个函数重写回结构化的 C/C++，直到编译结果和原版字节逐段对上。整个周期动辄论年算。',
            '看看 SM64DS Decomp（MIT，核对日期 2026-10-22）和 Downhill Revived（GPL-3.0，核对日期 2026-10-31）。它的好处在于源码干净、人看得懂，后面无论是修老 bug、改操作还是做深度 Mod 都顺手得多。唯一的门槛就是耐心——哪怕代码对齐得差不多了，要把整套程序链接成独立 PC 版，往往还得再啃一轮工程收尾。',
          ],
        },
        {
          id: 'engine-rewrite',
          heading: '3. 独立引擎重实现：跨平台最自由，细节靠慢慢磨',
          paragraphs: [
            '独立引擎重实现干脆不翻译原版二进制：作者研究透文件格式、物理表现和关卡逻辑，从零写一套新引擎，运行时直接读取玩家自备的正版资源。',
            '这种自由度让 OpenRCT2（GPL-3.0-or-later，核对日期 2026-10-12）和 GT3 Revisited（MIT，核对日期 2026-12-13）能冲上当年原版根本想不到的平台——GT3 Revisited 甚至覆盖了桌面端、移动端、Meta Quest 和 PC VR。短板出在边角细节：老游戏里那些偏门特效和手感怪癖，一开始多半只是近似还原，得靠玩家持续报 bug 一点点打磨。',
          ],
        },
        {
          id: 'compatibility',
          heading: '4. 兼容层与运行时：一次救活一批，但运行时有开销',
          paragraphs: [
            '兼容层不盯着某一款游戏死磕，而是把底下那层已经退场的运行环境重新造出来。比如 Ruffle（Apache-2.0 OR MIT，核对日期 2026-10-14）用 Rust 和 WebAssembly 重写了 Flash / SWF 播放器，让大批老网页动画和小游戏不用装旧插件也能在现代浏览器里跑起来。',
            '模拟器也算这个大家族：好处是覆盖面极宽、上来就能试很多作品；代价是运行时得实时翻译指令或模拟硬件，资源开销更高。而且不管哪条路，软件本身都不会附带任何受版权保护的游戏或素材。',
          ],
          cards: [
            {
              id: 'xc2-recomp',
              note: '静态重编译示例：上桌面端推进快，但绑死特定更新号（美欧 3.0.1 / 日版 3.0.0），目前仍有远景云闪和额外显存占用。',
            },
            {
              id: 'sm64ds-decomp',
              note: '对齐反编译示例：可读 C/C++ 源码基本对齐完成，独立 PC 版链接收尾还在继续。',
            },
            {
              id: 'gt3-revisited',
              note: '引擎重实现示例：新代码直读自备光盘镜像，跨桌面/手机/VR，部分视觉效果仍为近似模拟。',
            },
            {
              id: 'ruffle',
              note: '兼容运行时示例：成熟的 Rust/Wasm Flash 播放器，覆盖大批 SWF 文件，部分 ActionScript 细节仍有缺口。',
            },
          ],
        },
        {
          id: 'table',
          heading: '按你的真实目的，对照看这张速查表',
          paragraphs: [
            '下次在目录里看到一个新项目，想知道它未来一年大概能走到哪，先对一下它的路线：',
          ],
          table: {
            headers: ['你最在意什么', '最对路的做法', '主要代价'],
            rows: [
              ['尽快在电脑上跑起某款较新的主机游戏', '静态重编译', '代码难改 Mod；挑补丁版本和显卡驱动'],
              ['拿到可读源码，方便修老 bug 或做深度 Mod', '对齐反编译', '开发最慢；独立 PC 端链接常常滞后'],
              ['把老光盘带到手机、Mac、Linux 甚至 VR', '独立引擎重实现', '冷门特效和手感细节初期靠近似还原'],
              ['一次兼容某一套淘汰平台下的大批老文件', '兼容层 / 模拟器', '运行时开销偏高；单个作品完成度不一'],
            ],
          },
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断一个 GitHub 重编译仓库靠不靠谱' },
        { href: '/zh/guides/recomp-status/', label: '按游戏查看重编译进度' },
        { href: '/zh/categories/games/', label: '浏览全部游戏与引擎项目' },
      ],
    },
  },
};
