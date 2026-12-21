// Bilingual long-form editorial guide. English and Chinese are written independently.
export const desktopReaGuide = {
  slug: 'guides/rea-desktop-app-alternatives/',
  category: 'apps',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['lightcraft', 'cadcraft', 'effectcraft', 'photocraft'],
  searchTerms: 'REA Lightroom AutoCAD After Effects Photoshop open source alternative LightCraft CADCraft EffectCraft PhotoCraft 开源替代 能用吗',
  locales: {
    en: {
      link: 'Can REA app clones replace paid tools?',
      title: 'LightCraft, CADCraft, EffectCraft & PhotoCraft Reality Check',
      description: 'Honest look at four Rust rewrites targeting Lightroom, AutoCAD, After Effects, and Photoshop workflows, including missing formats and limits.',
      eyebrow: 'Apps Review',
      h1: 'Can those open-source Adobe and AutoCAD rewrites actually handle real work?',
      lead: 'Search logs show a lot of people landing here for “REA Lightroom,” “REA AutoCAD,” and “REA After Effects” hoping to cancel a subscription tonight. The short answer is no. All four Rust projects are genuine, early engineering efforts, and all four still stop well short of daily client work.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Not a replacement guarantee.',
      scopeText: 'Every status below comes from pinned READMEs reviewed on October 12, 2026. We did not install, benchmark, or validate these apps against production client files.',
      figures: {
        gaps: {
          src: '/guides/desktop-gaps-en.svg',
          width: 920,
          height: 404,
          alt: 'Matrix summarizing the stage and documented gaps of LightCraft, CADCraft, EffectCraft, and PhotoCraft.',
          caption: 'A glance at what breaks first. Before moving any real file over, make a throwaway copy and check your required format.',
        },
      },
      sections: [
        {
          id: 'rea-role',
          heading: 'First, what REA itself is (and is not)',
          paragraphs: [
            'People often search as if REA were a magic button that spits out a finished free clone of a paid desktop app. It is not. Upstream REA (morluto/rea, MIT) is a CLI and MCP server that connects coding agents to analysis tools such as Ghidra, Hopper, or IDA. It gathers findings and evidence; it does not grant redistribution rights or magically rebuild twenty years of camera profiles, CAD plotters, or video plug-ins overnight.',
            'The four Rust apps below are independent open-source reimplementations aiming at familiar creative and drafting workflows. Look at them as ambitious alpha software, not instant drop-ins.',
          ],
          figure: 'gaps',
        },
        {
          id: 'four-apps',
          heading: 'Where each of the four projects stops today',
          paragraphs: [
            'Every author in this batch puts clear warnings right in their README. Reading those caveats side by side tells you quickly whether one fits a side project or would wreck a deadline:',
          ],
          cards: [
            {
              id: 'lightcraft',
              note: 'Alpha targeting Lightroom workflows. Camera color calibration and some compressed RAW files are incomplete, falling back to embedded JPEG previews. HDR display and video are missing.',
            },
            {
              id: 'cadcraft',
              note: 'Pre-alpha targeting AutoCAD workflows. Precision drafting, block editing, and plot styles remain unfinished. Saving drops entities it does not model, and DWG output is untested in AutoCAD.',
            },
            {
              id: 'effectcraft',
              note: 'Alpha targeting After Effects workflows. AEP/AEPX import and After Effects plug-ins are unsupported. Render parity is unproven, and the author warns against client work.',
            },
            {
              id: 'photocraft',
              note: 'Early alpha targeting Photoshop workflows. The author says flat out it cannot replace Photoshop daily yet; AI features, brush/tool depth, typography, and plug-ins remain incomplete.',
            },
          ],
          afterParagraphs: [
            'CADCraft carries the sharpest data-loss trap of the four: if you open a real drawing and hit Save, anything the app does not model yet gets dropped silently. Always test on a duplicate file.',
          ],
        },
        {
          id: 'why-hard',
          heading: 'Why rebuilding the UI is the easy part',
          paragraphs: [
            'A screenshot of dark panels, sliders, and a timeline makes an alpha clone look 90 percent finished. Real production work lives in the ugly last 10 percent that takes decades to accumulate:',
          ],
          table: {
            headers: ['Workflow area', 'Why parity takes years', 'What to verify first'],
            rows: [
              ['File formats (DWG, AEP, RAW)', 'Undocumented edge cases and version quirks', 'Test a copy of your real file, never the master'],
              ['Color & rendering math', 'Camera profiles, HDR pipelines, compositing order', 'Compare exported pixels side by side with the original'],
              ['Plug-in ecosystems', 'Third-party shaders, brushes, scripts, and SDKs', 'List every plug-in your job cannot live without'],
              ['Round-trip safety', 'Clients open your saved file in the commercial app', 'Verify the saved output reopens cleanly without missing layers'],
            ],
          },
        },
        {
          id: 'case-study-note',
          heading: 'Do not confuse a case study with a replacement app',
          paragraphs: [
            'Our directory also lists focused analyses such as the Notion desktop Electron showcase on rea.tools. That entry has no standalone open-source Notion replacement repo behind it — it traces a single copy-to-clipboard behavior to explain how the app works. Checking the Type badge (Analysis tool vs Reconstruction vs Case study) saves you from hunting for a download that does not exist.',
          ],
        },
        {
          id: 'when-worth-trying',
          heading: 'When these tools are genuinely worth trying',
          paragraphs: [
            'If you are curious about Rust desktop architecture, want to inspect clean UI or format code, or only need basic experiments on disposable personal files, all four repositories are fun to follow and easy to inspect under MIT OR Apache-2.0 code licenses. If a paying client expects a pixel-exact AEP delivery or a verified AutoCAD DWG tomorrow morning, keep your existing tools.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/categories/apps/', label: 'Browse all desktop & productivity apps' },
        { href: '/guides/open-source-re-toolchain-map/', label: 'Open-source reverse-engineering toolchain map' },
        { href: '/projects/rea/', label: 'Upstream REA toolkit listing' },
      ],
    },
    'zh-CN': {
      link: 'REA 桌面软件替代实况',
      title: 'LightCraft、CADCraft、EffectCraft、PhotoCraft 真能替代商业软件吗？',
      description: '照着固定 README 实话实说：四款对标 Lightroom、AutoCAD、After Effects、Photoshop 的 Rust 开源重实现，各自缺哪些格式、哪里容易丢数据。',
      eyebrow: '应用实况',
      h1: '那些对标 Adobe 和 AutoCAD 的开源重实现，真能干活了吗？',
      lead: '看站内搜索词，不少人是搜着 “REA Lightroom”“REA AutoCAD”“REA After Effects” 进来的，估计想今晚就退掉订阅。直接说结论：先别退。这四个 Rust 项目都在认真写代码，但目前都还顶不上日常商业交付。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '不保证能直接平替。',
      scopeText: '下文状态全部摘自 2026-10-12 核对的各自固定 README，本站未安装、未跑性能测试，也未拿真实客户工程文件验证。',
      figures: {
        gaps: {
          src: '/guides/desktop-gaps-zh.svg',
          width: 920,
          height: 404,
          alt: 'LightCraft、CADCraft、EffectCraft 和 PhotoCraft 四款 Rust 重实现的阶段与已知缺口对照图。',
          caption: '一眼看清各自卡在哪。想拿真实文件试水的话，一定先复制一份副本，别直接动原件。',
        },
      },
      sections: [
        {
          id: 'rea-role',
          heading: '先理清一件事：REA 不是一键克隆神器',
          paragraphs: [
            '网上有些帖子把 REA 吹得像个按钮——丢进去一个付费软件，吐出来一个免费平替。其实不是。上游 REA（morluto/rea，MIT）是个 CLI 和 MCP 服务，用来把编程智能体连到 Ghidra、Hopper 或 IDA 上拿分析证据。它既不赋予再分发权限，也变不出几十年攒下来的相机色彩配置、CAD 打印样式和视频插件兼容性。',
            '下面这四款 Rust 应用，都是独立开源的重实现项目，瞄准的是同类工作流。拿它们当有野心的早期测试版来看，心理预期就对了。',
          ],
          figure: 'gaps',
        },
        {
          id: 'four-apps',
          heading: '四个项目各自卡在什么位置',
          paragraphs: [
            '其实四位作者都挺坦诚，把限制直接写在各自 README 里。摊在一起看，哪些能尝鲜、哪些会耽误交稿，一眼就明白：',
          ],
          cards: [
            {
              id: 'lightcraft',
              note: 'Alpha，对标 Lightroom 工作流。相机色彩校准和部分压缩 RAW 支持不全，个别文件会退回内嵌 JPEG 预览；缺 HDR 显示和视频。',
            },
            {
              id: 'cadcraft',
              note: 'Pre-alpha，对标 AutoCAD 工作流。精确制图、块编辑、打印样式未完；保存会丢弃未建模图元，导出的 DWG 也没在 AutoCAD 里验过。',
            },
            {
              id: 'effectcraft',
              note: 'Alpha，对标 After Effects 工作流。不支持导入 AEP/AEPX，不支持 AE 插件；渲染等价性未证，作者也不建议拿来交客户单。',
            },
            {
              id: 'photocraft',
              note: '早期 Alpha，对标 Photoshop 工作流。作者明说还替代不了日常修图；AI 功能、工具深度、排版和插件兼容都还不齐。',
            },
          ],
          afterParagraphs: [
            '四个里面最得提防丢数据的是 CADCraft：打开正式图纸直接点保存，程序还不认识的图元会悄悄掉没了。试之前务必先做副本。',
          ],
        },
        {
          id: 'why-hard',
          heading: '界面好仿，最难啃的是看不见的那 10%',
          paragraphs: [
            '截一张深色面板、滑块和时间线的图，外行很容易觉得“这不完成了 90% 嘛”。但真正干活的人都知道，难的从来不是按钮长啥样，而是下面这四块硬骨头：',
          ],
          table: {
            headers: ['卡点', '为什么一时半会儿追不上', '试水前先验证啥'],
            rows: [
              ['老文件格式（DWG、AEP、RAW）', '一堆没写进文档的边界情况和版本差异', '只用副本试你自己的真实文件，别碰原稿'],
              ['色彩与渲染管线', '相机配置、HDR 显示、图层混合顺序', '导出的成片和原软件并排肉眼对比'],
              ['第三方插件', '着重依赖现成滤镜、笔刷、脚本和 SDK', '列一张没它就交不了稿的必备插件清单'],
              ['来回兼容保存', '甲方或同事还得用商业原软件接着改', '确认保存后用原软件再打开，没丢图层或参数'],
            ],
          },
        },
        {
          id: 'case-study-note',
          heading: '别把“分析案例”误当成“开源平替”',
          paragraphs: [
            '本站还收了像 rea.tools 上 Notion 桌面端那样的 Electron 调查案例。这种条目背后压根没有一个可下载的“开源 Notion”仓库——它只剖析了复制粘贴到剪贴板这一条链路。逛目录时顺手看一眼类型标签（分析工具 / 重实现 / 分析案例），能少走不少找错下载包的冤枉路。',
          ],
        },
        {
          id: 'when-worth-trying',
          heading: '那它们到底适合什么人？',
          paragraphs: [
            '如果你想看看 Rust 怎么搭桌面图形应用、读读 MIT OR Apache-2.0 协议下的工程代码，或者拿废片、练习稿尝个鲜，这四个仓库都很值得关注。但要是明天早上就得给客户交一份分毫不差的 AEP 工程或能进 AutoCAD 打印的 DWG，手里的主力软件还是先留着吧。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/categories/apps/', label: '浏览全部桌面与效率应用' },
        { href: '/zh/guides/open-source-re-toolchain-map/', label: '开源逆向工程工具链选型地图' },
        { href: '/zh/projects/rea/', label: 'REA 上游工具项目页' },
      ],
    },
  },
};
