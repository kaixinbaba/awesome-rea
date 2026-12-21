// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const gtGuide = {
  slug: 'guides/gran-turismo-3-4-pc-decomp-status/',
  category: 'games',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['gt3-revisited', 'gt4-decomp', 'ps2-web-recomp'],
  searchTerms: 'gt3 revisited gt4 revisited gran turismo 3 4 decomp recomp mods vr quest android GT3 GT4 区别 反编译 模组',
  locales: {
    en: {
      link: 'GT3 Revisited vs GT4 Decomp',
      title: 'GT3 Revisited vs GT4 Decomp: Is There a GT4 Revisited?',
      description: 'Clears up the GT4 Revisited search confusion: GT3 Revisited v0.9.7 plays on PC, mobile, and Quest 3; gt4-decomp matches PS2 code only.',
      eyebrow: 'Comparison Guide',
      h1: 'GT3 Revisited vs GT4 Decomp: is there a “GT4 Revisited”?',
      lead: 'Dozens of searches for “GT4 Revisited” hit our gt4-decomp page every week, and readers bounce in seconds. Short answer: GT3 Revisited is a playable multi-platform engine port. There is no “GT4 Revisited.” What exists for GT4 is a matching PS2 decompilation plus a separate, unplayable PC experiment.',
      readTime: '5 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own PS2 disc required. No playtest claimed.',
      scopeText: 'Every project here excludes game data and expects a disc image from your own legally obtained copy. Numbers below come from each upstream README checked on December 21, 2026.',
      figures: {
        compare: {
          src: '/guides/gt-comparison-en.svg',
          width: 920,
          height: 376,
          alt: 'Three-column comparison of GT3 Revisited, gt4-decomp, and GT4 Native showing method, platform coverage, and playability.',
          caption: 'Three different projects often confused in search results. Matching 99.1% of PS2 functions does not produce a playable Windows or Mac game.',
        },
      },
      sections: [
        {
          id: 'gt4-revisited',
          heading: '1. Why “GT4 Revisited” keeps confusing people',
          paragraphs: [
            'GT3 Revisited caught attention fast because it actually runs Gran Turismo 3 A-Spec natively across desktop, phones, and VR headsets. Naturally, players started searching “GT4 Revisited” expecting a matching sequel.',
            'Those two efforts come from different authors and solve different problems. gt4-decomp (MIT, maintained by gustavocanepa) focuses on turning the PS2 NTSC-U executable CORE.GT4 back into C++ source that compiles identically with Sony’s ee-gcc 2.96 compiler. Even at 99.1% matched functions, rebuilding it produces the original PS2 executable, not a native PC racer.',
          ],
          figure: 'compare',
        },
        {
          id: 'gt3-features',
          heading: '2. What GT3 Revisited (v0.9.7) actually delivers',
          paragraphs: [
            'Per the upstream README as of v0.9.7 (December 19, 2026), GT3 Revisited reimplements physics, AI, menus, GT Mode, licenses, championships, endurance races, and 2-player split screen in C++. Rendering runs natively on Vulkan and Metal via SDL_GPU (with OpenGL ES fallback for older GPUs), interpolating above GT3’s 60 Hz physics tick.',
            'Platform reach is unusually wide: Windows, macOS, Linux, Android, iOS, Meta Quest, and PC VR. Keep one caveat in mind: the team explicitly tested Quest 3 (citing 90 fps) and marks Quest 2, 3S, and Pro as untested. Online races support up to 16 players with session codes and no port forwarding on PC, Mac, Linux, Android, and Quest; clients missing a host’s modded car can pull it straight from the lobby.',
            'Disc support covers NTSC-U, PAL, NTSC-J, Gran Turismo Concept discs, and modded GT3 discs, loaded at runtime without extracting files to disk. On mods, GT3 Revisited supports custom texture packs at any resolution, custom cameras, and an Event creator for GT Mode races.',
          ],
          cards: [
            {
              id: 'gt3-revisited',
              note: 'MIT license, pushed December 21, 2026. Reimplements the GT3 A-Spec engine; some original visual effects remain approximations.',
            },
            {
              id: 'gt4-decomp',
              note: 'MIT license. Reaches 30,606 / 30,876 matched functions (99.1%) and 97.2% code bytes, yet rebuilds PS2 CORE.GT4 rather than a PC port.',
            },
            {
              id: 'ps2-web-recomp',
              note: 'Separate MIT proof-of-concept that compiles PS2 Emotion Engine code to WebAssembly/WebGPU. Sometimes surfaces for GT4 browser queries.',
            },
          ],
        },
        {
          id: 'gt4-progress',
          heading: '3. Reading gt4-decomp’s 99.1% number without overreading it',
          paragraphs: [
            'Decompilation percentages look close to a finished game, which is why they mislead people. gt4-decomp’s automated README report (December 2026, commit ad99fc757ec6) lists 30,606 of 30,876 functions matched (99.1%), 97.2% of code bytes, and 87.4% clean source free of raw offset casts or decompiler macros. In addition, 291 hand-written assembly functions are excluded from that count, and 29.11% of data bytes (`.data` plus `.bss`) are byte-proven from source.',
            'Notice too that most GT4 game logic lives in Adhoc scripts, which OpenAdhoc handles separately. The companion repository GT4 Native is where the author experiments with a source-level PC port, and gt4-decomp’s own README states plainly that GT4 Native is “not playable.” That is also why GT4 Native is not listed as a playable game in Awesome REA.',
          ],
          table: {
            headers: ['Project', 'Route', 'Current output', 'Mods / online'],
            rows: [
              ['GT3 Revisited (v0.9.7)', 'C++ engine reimpl', 'Playable on Win/Mac/Linux/Android/iOS/Quest 3', 'Texture packs, Event creator, 16-player lobbies'],
              ['gt4-decomp', 'Matching PS2 decomp', 'Reproduces CORE.GT4 (SCUS-97328 v1.01)', 'Research/docs & sister tt-decomp project'],
              ['GT4 Native (unlisted)', 'Source-level port experiment', 'Author marks it “not playable”', 'Not ready for players'],
            ],
          },
        },
        {
          id: 'choose',
          heading: '4. What should you actually check if you want to play?',
          paragraphs: [
            'If you want Gran Turismo 3 on modern hardware, VR, or a phone using your own disc image, start with GT3 Revisited and verify your platform notes (especially Quest model and Vulkan/OpenGL ES support). You can also import saves or PCSX2 memory cards from the Load game page.',
            'If you specifically want to play Gran Turismo 4 today, neither gt4-decomp nor GT4 Native is a finished PC port. Watch gt4-decomp for architecture docs and matching milestones, and be wary of random video links promising a ready-to-run “GT4 PC Recomp” download.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & Steam Deck ports matrix' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
      ],
    },
    'zh-CN': {
      link: 'GT3 Revisited 与 GT4 反编译区别',
      title: 'GT3 Revisited 与 gt4-decomp 区别：到底有没有 GT4 Revisited？',
      description: '一次讲清搜索混淆：GT3 Revisited v0.9.7 已能多平台玩；gt4-decomp 是 PS2 匹配反编译，并非 PC 移植；GT4 Native 仍不可玩。',
      eyebrow: '对比答疑',
      h1: 'GT3 Revisited 和 gt4-decomp 差在哪？到底有没有“GT4 Revisited”？',
      lead: '每周都有不少人搜“GT4 Revisited”点进我们的 gt4-decomp 页面，看几秒就关了。一句话结论：GT3 Revisited 是能直接在电脑、手机和 VR 上玩的引擎重实现；“GT4 Revisited”根本不存在，GT4 这边目前只有匹配反编译和另一个还不能玩的实验仓库。',
      readTime: '5 分钟阅读',
      tocLabel: '目录',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '需自备 PS2 原盘镜像，未做实机测试。',
      scopeText: '下文涉及的项目均不包含任何游戏数据。版本号、进度百分比和平台说明取自各上游仓库 2026-12-21 的公开 README。',
      figures: {
        compare: {
          src: '/guides/gt-comparison-zh.svg',
          width: 920,
          height: 376,
          alt: '三栏对比 GT3 Revisited、gt4-decomp 与 GT4 Native 的技术路线、平台与可玩性。',
          caption: '搜索结果里最容易被混成一谈的三个仓库。PS2 函数匹配到 99.1%，并不等于就能直接在 Windows 上开车。',
        },
      },
      sections: [
        {
          id: 'gt4-revisited',
          heading: '1. 为什么大家总把 gt4-decomp 当成“GT4 Revisited”？',
          paragraphs: [
            'GT3 Revisited 出圈很快，因为它把《GT 赛车 3 A-Spec》真搬到了现代平台，顺带还支持手机和 VR。很多玩家看到标题自然就去搜“GT4 Revisited”，结果搜到了名字相近的 gt4-decomp。',
            '其实两边作者不同，干的也不是一件事。gt4-decomp（MIT，gustavocanepa 维护）瞄准的是把美版 PS2 原盘里的 CORE.GT4 还原成 C++ 源码，用索尼原版编译器 ee-gcc 2.96 编译回字节完全一致的原版程序。哪怕函数匹配冲到 99.1%，产出依然是 PS2 可执行文件，不是能装在电脑上的新版 GT4。',
          ],
          figure: 'compare',
        },
        {
          id: 'gt3-features',
          heading: '2. GT3 Revisited（v0.9.7）已经能干什么？',
          paragraphs: [
            '按 2026-12-19 发布的 v0.9.7 README，GT3 Revisited 用 C++ 重实现了物理、AI、GT 模式、驾照、锦标赛、耐力赛和双人分屏。渲染走 SDL_GPU（Vulkan 与 Metal，老显卡回退 OpenGL ES），在原版 60 Hz 物理步进之上插值出高刷新率画面。',
            '覆盖平台也很宽：Windows、macOS、Linux、安卓、iOS、Meta Quest 和 PC VR。不过要分清哪些测过：作者明确写的是 Quest 3 实测 90 fps，Quest 2、3S 和 Pro 仍未测。联机支持 16 人大厅（PC/Mac/Linux/安卓/Quest），输房间码即可，不用做端口转发；缺房主 Mod 车的玩家还能直接在大厅里拉取。',
            '光盘支持美版、欧版、日版、GT Concept 以及社区改版碟，运行时直读镜像，不解包到硬盘。Mod 方面支持任意分辨率贴图包、自定义视角编辑器和 GT 模式赛事编辑器。',
          ],
          cards: [
            {
              id: 'gt3-revisited',
              note: 'MIT 协议，2026-12-21 仍有推送。重实现 GT3 A-Spec 引擎；部分原版光影特效仍是近似模拟。',
            },
            {
              id: 'gt4-decomp',
              note: 'MIT 协议。30,606 / 30,876 函数已匹配（99.1%），但目标是字节级复现 PS2 核心，不是 PC 可玩版本。',
            },
            {
              id: 'ps2-web-recomp',
              note: '独立的 MIT 浏览器概念验证，把 PS2 Emotion Engine 代码编到 WebAssembly/WebGPU，有时会出现在“GT4 网页版”检索里。',
            },
          ],
        },
        {
          id: 'gt4-progress',
          heading: '3. 看到 99.1% 别激动过头：gt4-decomp 的进度到底指什么',
          paragraphs: [
            '反编译百分比很容易让人误以为“马上能玩了”。gt4-decomp 自动生成的进度报告（2026 年 12 月，commit ad99fc757ec6）显示 30,606 / 30,876 个函数匹配（99.1%）、代码字节占 97.2%、87.4% 的函数源码已清理掉原始偏移强转和宏。此外 291 个手写汇编函数没算进分母，数据段字节目前验证了 29.11%。',
            '更关键的是，GT4 的大量游戏逻辑写在 Adhoc 脚本里，这部分是由 OpenAdhoc 另行研究的。作者确实另开了一个叫 GT4 Native 的仓库做源码级 PC 移植实验，但 gt4-decomp 自己写得很直白：它目前“not playable”（不可玩）。这也是本站没有把 GT4 Native 当成可玩项目收录的原因。',
          ],
          table: {
            headers: ['项目', '技术路线', '当前真实产出', 'Mod / 联机'],
            rows: [
              ['GT3 Revisited (v0.9.7)', 'C++ 引擎重实现', 'Win/Mac/Linux/安卓/iOS/Quest 3 可玩', '贴图包、赛事编辑器、16 人大厅'],
              ['gt4-decomp', 'PS2 匹配反编译', '复现原版 CORE.GT4（美版 v1.01）', '偏向架构文档与姐妹项目 tt-decomp'],
              ['GT4 Native（未收录）', '源码级移植实验', '上游标注“不可玩”', '尚未面向玩家'],
            ],
          },
        },
        {
          id: 'choose',
          heading: '4. 想玩的玩家该怎么选？',
          paragraphs: [
            '想拿自己的 GT3 原盘在现代电脑、手机或 VR 上跑，直接看 GT3 Revisited，提前确认 Quest 机型和 Vulkan/OpenGL ES 兼容性，存档和 PCSX2 记忆卡也能在读档页直接导入。',
            '如果盯着的是 GT4 原生 PC 版，当下无论 gt4-decomp 还是 GT4 Native 都还没到能玩的阶段。平时盯紧反编译文档进展就行，遇到视频评论区里自称“免配置打包好的 GT4 PC 重编译版”链接，直接绕开。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与重写有什么区别' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与 Steam Deck 移植支持矩阵' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
      ],
    },
  },
};
