// Original SVG figures and editorial context added to the two existing directory guides.
export const existingGuideExtras = {
  status: {
    en: {
      figure: {
        src: '/guides/recomp-ruler-en.svg',
        width: 920,
        height: 332,
        alt: 'Four-stage ruler distinguishing boots to menus, enters gameplay, partial chapters, and author-reported start-to-finish runs.',
        caption: 'Read the stage alongside the exact patch revision and checked date. Moving from Stage 1 to Stage 4 often takes months or years.',
      },
      heading: 'How to read a status update without getting fooled',
      paragraphs: [
        'People ask “is it playable?” as if it were a yes-or-no switch. In practice, a brand-new launcher tag tells you very little about chapter eight. Separate booting into menus, finishing the opening fight, clearing several chapters, and completing a full campaign from start to finish.',
        'Two details matter more than the headline label: the exact game update revision (for example, a project might accept 3.0.1 NA/EU while rejecting older copies) and whether the author actually lists open crashes. A project that openly flags low frame rates, GPU hangs on certain AMD drivers, or untested later chapters is usually much easier to judge than a silent “works great” blurb.',
        'Before spending an evening preparing your own legally obtained files, open the dated source link on the card above, then jump to the upstream Issues tab to see if the most recent release fixed or broke the setup you plan to use.',
      ],
    },
    'zh-CN': {
      figure: {
        src: '/guides/recomp-ruler-zh.svg',
        width: 920,
        height: 332,
        alt: '区分能启动、进实机、部分章节与作者报告通关四个台阶的重编译进度标尺。',
        caption: '看进度时别漏掉游戏补丁号和核对日期。从第 1 档走到第 4 档，通常得熬好几个月甚至几年。',
      },
      heading: '看进度更新时，怎样避免被一句“可玩”带偏',
      paragraphs: [
        '很多人问“这游戏能玩了吗”，潜意识里把它当成开关题。但实际社区进度完全不是非黑即白：拉起启动器进标题画面、打通新手战斗、跑过前几章、从头到尾看到结局字幕，中间隔着好几个量级的工作量。',
        '比一句大标题更靠谱的信息有两个：一是项目认死的游戏更新号（比如有的只接美欧 3.0.1，老版本直接报错退出）；二是作者有没有老实列出已知崩溃、特定 AMD 驱动挂起或还没测过的后半程关卡。敢写短板的项目，反而最好判断自己能不能玩。',
        '花一晚上准备自己的合法拷贝之前，先点开上面卡片里的“当时的来源”核对那天的上下文，再顺手翻一眼上游 Issues，确认最新版有没有把你准备跑的平台改坏。',
      ],
    },
  },
  xenoblade: {
    en: {
      figure: {
        src: '/guides/xenoblade-map-en.svg',
        width: 920,
        height: 340,
        alt: 'Map of all four Xenoblade Chronicles titles showing which two (X Definitive Edition and Xenoblade Chronicles 2) have catalog entries.',
        caption: 'Four separate games, four separate engineering problems. Progress in XC2 Recomp tells you nothing about Xenoblade Chronicles X or 3.',
      },
      heading: 'Why these four titles get mixed up so often',
      paragraphs: [
        'Search results and AI summaries routinely blur “Xenoblade Chronicles” into a single bucket. That causes real wasted time because Switch revisions, engines, and update files differ completely between the first game’s Definitive Edition, X: Definitive Edition, Xenoblade Chronicles 2, and Xenoblade Chronicles 3.',
        'In this directory, XC2 Recomp covers Xenoblade Chronicles 2 (checked 2026-12-13, pinned to 3.0.1 NA/EU or 3.0.0 JP, reaching Goldmouth after the opening battle with distant cloud flicker noted). XCX Recomp covers Xenoblade Chronicles X: Definitive Edition (checked 2026-11-10, Windows New Game, cutscenes, and early gameplay per README, roughly 36 GiB free during setup). Neither project reports a verified full playthrough here.',
        'If someone posts a screenshot of a different Xenoblade title claiming the same launcher runs it, double-check the exact repository, supported update version, and platform requirements before you trust it.',
      ],
    },
    'zh-CN': {
      figure: {
        src: '/guides/xenoblade-map-zh.svg',
        width: 920,
        height: 340,
        alt: '区分异度神剑初代终极版、X 终极版、2 代与 3 代及本站收录状态的版本对照图。',
        caption: '四款完全不同的游戏，引擎与版本互不通用。XC2 的进度证明不了 X 终极版，也代表不了 3 代。',
      },
      heading: '为什么搜异度神剑重编译最容易踩混版本的坑',
      paragraphs: [
        '不管是搜索结果还是 AI 问答，经常把 “Xenoblade Chronicles” 统统揉成一锅粥。但初代终极版、X 终极版、2 代和 3 代的发行年代、引擎结构和更新包完全不是一回事，拿错版本折腾半天肯定白干。',
        '目前本目录只收了两项：XC2 Recomp 对应《异度神剑 2》（核对日期 2026-12-13，要求美欧 3.0.1 或日版 3.0.0，作者记录打完开场战斗进入 Goldmouth，远景云海纹理会闪烁）；XCX Recomp 对应《异度神剑 X 终极版》（核对日期 2026-11-10，Windows 上作者记录可新建游戏、看动画并进入实机，搭建过程需约 36 GiB 可用空间）。两项都还没有证实能完整通关。',
        '如果看到别人贴了别的异度神剑截图、说同一个启动器也能直接跑，先核对具体仓库地址、支持的补丁号和硬件要求，别轻信二手转述。',
      ],
    },
  },
};
