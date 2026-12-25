// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const godOfWarRecompGuide = {
  slug: 'guides/god-of-war-recomp-guide/',
  category: 'games',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  author: 'Jeff Xun',
  featuredProjects: ['god-of-war-recomp', 'gow-psp-recomp', 'ps2-web-recomp'],
  searchTerms: 'god of war recomp ps2 god of war 1 2005 2 psp collection scus-97399 ucus98653 ucus98737 waffle565 ps2recomp 战神 重编译 区别 进度',
  locales: {
    en: {
      link: 'God of War recomp editions',
      title: 'God of War Recomp Guide: PS2 vs GoW II vs PSP (2026)',
      description: 'Compare every listed God of War recomp: PS2 GoW (2005, SCUS-97399), GoW II in ps2-web-recomp, and PSP v1.7.0 (CoO/GoS). No PS3 Collection listed.',
      eyebrow: 'Edition Guide',
      h1: 'God of War recomp guide: PS2 (2005), God of War II, PSP, and Collection',
      lead: '“God of War recomp” is four different searches wearing one name. Right now Awesome REA lists three separate open-source projects covering the first PS2 game (SCUS-97399), God of War II via WebAssembly, and both PSP titles under a single Windows launcher. None of them covers the PS3 God of War Collection, and every single one expects your own legally obtained disc.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own legal disc required. No playtest claimed.',
      scopeText: 'Every status line, disc ID, test count, and build requirement below was checked on December 25, 2026 against upstream GitHub docs and release metadata. We do not link ISOs, disc dumps, or decryption tools.',
      figures: {
        editions: {
          src: '/guides/gow-recomp-editions-en.svg',
          width: 920,
          height: 460,
          alt: 'Four-column edition map distinguishing God of War (PS2, 2005) in KIexster/god-of-war-recomp, God of War II in snuri00/ps2-web-recomp, Chains of Olympus and Ghost of Sparta in DrummingBird1/gow-psp-recomp v1.7.0, and the unlisted PS3 God of War Collection.',
          caption: 'Checked December 25, 2026 across three listed GitHub repos. Verify disc IDs before compiling anything.',
        },
      },
      sections: [
        {
          id: 'editions',
          heading: '1. Match your game to the right repository first',
          paragraphs: [
            'Most setup dead ends happen when someone grabs the wrong disc ID or assumes one launcher builds the whole series. The table below maps every God of War query hitting this site to what actually exists in our catalog today:',
          ],
          figure: 'editions',
          table: {
            headers: ['Game', 'Listed project', 'Required disc ID', 'Platform & current state'],
            rows: [
              ['God of War (PS2, 2005)', 'God of War Recomp', 'NTSC-U SCUS-97399', 'Win x64 build scripts (no Releases); experimental'],
              ['God of War II (PS2)', 'PS2 Web Recomp', 'Own PS2 disc image', 'Browser WebGPU + native; combat reaches 60 fps at 1x upstream'],
              ['Chains of Olympus (PSP)', 'gow-psp-recomp v1.7.0', 'US UCUS98653 (EU UCES00842 preview)', 'Windows 10/11 launcher; preview, full playthrough pending'],
              ['Ghost of Sparta (PSP)', 'gow-psp-recomp v1.7.0', 'US UCUS98737 (EU UCES01401/01473 preview)', 'Windows 10/11 launcher; Vortex fix in v1.6.0, preview'],
              ['God of War Collection (PS3)', 'None listed', '-', 'No open-source PS3 recomp listed here'],
            ],
          },
          cards: [
            {
              id: 'god-of-war-recomp',
              note: 'Catalog checked 2026-11-02 (GPL-3.0). Upstream main reached d1d11ec on 2026-11-06 adding GOW_ASPECTO ultrawide support; zero Releases published.',
            },
            {
              id: 'gow-psp-recomp',
              note: 'Catalog checked 2026-11-03 (GPL-3.0). Upstream shipped v1.7.0 on 2026-12-13 with RecompLauncher metadata and slow-frame audio fix.',
            },
            {
              id: 'ps2-web-recomp',
              note: 'Catalog checked 2026-11-02 (MIT). Upstream pushed 2026-12-08; general PS2-to-Wasm toolkit that also boots Gran Turismo 4.',
            },
          ],
        },
        {
          id: 'ps2-gow1',
          heading: '2. God of War (PS2, 2005): where KIexster/god-of-war-recomp really stands',
          paragraphs: [
            'KIexster/god-of-war-recomp (GPL-3.0) translates the 6,414 functions inside SCUS_973.99 to C++ using PS2Recomp (pinned at commit c5a9d02). Since October 2026 it runs on Waffle565’s native-port runtime, replacing the GS, VU1, IOP, SPU2 sound, DMA, and disc reader with native code. Waffle565/God-Of-War-Native-Port itself has no SPDX license reported on GitHub, which is why Awesome REA tracks KIexster’s GPL-3.0 repository instead.',
            'There are no GitHub Releases to double-click. You build locally on Windows 10/11 x64 using scripts/1_instalar_herramientas.cmd, 2_compilar.cmd, and 3_ejecutar.cmd. Visual Studio 2022 Build Tools (C++ workload with CMake and Ninja), Git, Python 3, ~20 GB free disk (~8.5 GB for the extracted disc), and 16 GB RAM are recommended. The README also describes a clang alternative (around 4 minutes vs 45-60 minutes with MSVC, plus optional PGO for 10-12% faster VU1 in combat), while Linux x64 appears on the README badge and CI test suite rather than in a standalone launcher. Technical docs under docs/ are still written in Spanish.',
          ],
          afterParagraphs: [
            'On progress, docs/estado/detalle.en.md (commit ada1197, November 6, 2026) puts linked Sony SDK libraries at 79.3% (513/647) and weighted PS2 hardware at 65.1%. Loading, saving at an altar, and reloading (libmc2) were verified upstream on November 6, 2026. Video playback (libmpeg) passes 61 of 67 movies upstream, with three named failures: SEMO08 (drift), P04MP05 (stops), and BONUS20 (no audio).',
            'Two frame-rate numbers sit in separate upstream docs: the README milestone table records ~53-56 vid::Flip calls/s on the ship with the camera still (the README screenshots above it were taken on a Ryzen 7 5800XT + RX 5700 XT, though the table row itself omits the GPU), while detalle.en.md records ship combat holding 60 Hz without drops (8.9 ms median work, 15.8 ms max) and ~75 fps under experimental GOW_HZ=120 (VU1-limited). Both are upstream snapshots, not a guarantee across every chapter. Known gaps stay open: an intermittent window-thread hang is under investigation, rumble (libvib) is unverified there, PAL languages are on hold, and a full playthrough is still pending. Latest commit d1d11ec (November 6, 2026) added GOW_ASPECTO for 21:9, 32:9, or auto ultrawide aspect ratios (HUD stretched).',
          ],
        },
        {
          id: 'gow2-web',
          heading: '3. God of War II (PS2): currently a PS2 Web Recomp target, not a standalone port',
          paragraphs: [
            'Searches for “god of war 2 recomp” often land on the God of War (2005) page. The listed project that actually runs God of War II today is snuri00/ps2-web-recomp (MIT, pushed December 8, 2026), the same generic PS2-to-WebAssembly toolkit that brought up Gran Turismo 4.',
            'Its port.sh script takes your own disc image (ISO, BIN/CUE, or ZIP/7z archive), recompiles Emotion Engine code to C++/Wasm, and runs headless discovery passes to catch indirect functions and vector unit microprograms. Upstream reports roughly 3.5 minutes from ISO to browser page on an 8-core laptop. With zero game-specific code, it plays menus, cutscenes, and combat at 60 fps at 1x PS2 resolution (or 48-60 fps at 2x) in Chrome on a laptop integrated GPU. It requires WebGPU (off by default in Chrome on Linux) and is not a general “every PS2 game works” tool.',
          ],
        },
        {
          id: 'psp-v170',
          heading: '4. God of War PSP (Chains of Olympus & Ghost of Sparta): why it feels much easier to run',
          paragraphs: [
            'If you actually want to play handheld God of War on Windows 10/11, DrummingBird1/gow-psp-recomp (GPL-3.0-or-later) is far easier to set up than the PS2 build scripts. Version v1.7.0 (December 13, 2026) ships one portable launcher ZIP (GoW_PSP_Launcher-v1.7.0.zip). On first Build it downloads ~246 MB of portable llvm-mingw, CMake, and Ninja pinned by SHA-256 (no Visual Studio, no admin rights, ~1.5 GB total disk for tools and both games) and compiles locally from your .chd or .iso disc images.',
            'Recent updates knocked out major complaints: v1.4.0 fixed a Depths of Tartarus heap crash and Ghost of Sparta hybrid-CPU slow motion; v1.6.0 fixed The Vortex infinite loop (caused by sub-millisecond frame rounding at 60 fps), added bracket-safe build paths, xBRZ upscaling, Auto QTE for Chains of Olympus, and preview European ID detection (UCES00842 / UCES01401 / UCES01473); v1.7.0 fixed sound crackling below 60 fps, Controls saving on scaled 768p/1080p screens, and non-English Windows code pages, and added a 16:10 aspect ratio plus recomplauncher.json for RecompLauncher.',
          ],
          afterParagraphs: [
            'Three limits still apply: neither PSP game has completed a full start-to-credits playthrough yet, European discs remain untested on real EU dumps upstream, and Ghost of Sparta’s heaviest scenes can dip below 60 fps on older CPUs (the Light preset helps; the roadmap puts Linux/Steam Deck and Android under “Later v2.0”). Save states are explicitly marked “Not planned.” Also note the maintainer’s transparent disclosure: much of the code and docs were written with Anthropic’s Claude; the maintainer reviews every change and tests code changes on real builds of both games (software renderer pixel-identity checks plus automated level tours).',
          ],
        },
        {
          id: 'before-downloading',
          heading: '5. Quick reality check on PS3 Collection and unsigned launchers',
          paragraphs: [
            'No open-source static recomp of the PS3 God of War Collection is listed in Awesome REA today; skip any random video description offering a “precompiled Collection PC .exe.” For legitimate projects like gow-psp-recomp, an unsigned PyInstaller launcher triggering Windows SmartScreen or antivirus heuristics is normal for small hobby repos. Verify the published SHA-256 (or GitHub build provenance via gh attestation verify, supported since v1.5.0) rather than disabling OS protections.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/god-of-war-recomp/', label: 'God of War Recomp (PS2) catalog record' },
        { href: '/projects/gow-psp-recomp/', label: 'gow-psp-recomp (PSP) catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in 5 minutes' },
      ],
    },
    'zh-CN': {
      link: '《战神》各版本重编译区别',
      title: '《战神》重编译指南：PS2 一代、二代与 PSP 版怎么选',
      description: '理清站内三款《战神》相关开源项目：PS2 初代 SCUS-97399、ps2-web-recomp 网页版战神 2、PSP 双作启动器 v1.7.0；无 PS3 合集版。需自备合法光盘。',
      eyebrow: '版本对照',
      h1: '《战神》重编译版本指南：PS2 初代、战神 2、PSP 与 PS3 合集',
      lead: '搜 “god of war recomp” 的玩家，找的往往是四款完全不同的作品。目前站内收录了三个彼此独立的开源项目，分别对应 PS2 初代（SCUS-97399）、跑在浏览器 WebGPU 上的《战神 2》，以及把两作 PSP《战神》打进同一个 Windows 启动器的项目。至于 PS3《战神合集》，本站目前没有收录。所有项目都必须自备合法获取的原版光盘镜像。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备合法光盘镜像，本站未做实机通关测试。',
      scopeText: '下文光盘 ID、测试数据、构建体积与已知故障均于 2026-12-25 核对自各仓库 GitHub 文档与发布记录。本站不提供 ISO 下载或提取教程。',
      figures: {
        editions: {
          src: '/guides/gow-recomp-editions-zh.svg',
          width: 920,
          height: 460,
          alt: '《战神》四路版本对照图：KIexster/god-of-war-recomp（PS2 初代）、snuri00/ps2-web-recomp（战神 2 网页版）、DrummingBird1/gow-psp-recomp v1.7.0（PSP 双作启动器）以及本站暂未收录的 PS3 合集版。',
          caption: '2026-12-25 核对自站内三款对应 GitHub 仓库。编译前先核对光盘 ID。',
        },
      },
      sections: [
        {
          id: 'editions',
          heading: '1. 先把你想玩的那一作对上号',
          paragraphs: [
            '不少人折腾半天失败，根源就两个：下错了光盘版本，或者以为一个启动器通吃全系列。对照下面这张表，一分钟就能看清站内现状：',
          ],
          figure: 'editions',
          table: {
            headers: ['游戏作品', '站内对应项目', '所需光盘 ID', '平台与当前进度'],
            rows: [
              ['战神 1（PS2，2005）', 'God of War Recomp', '美版 SCUS-97399', 'Win x64 本地构建脚本（无现成 Release）；实验阶段'],
              ['战神 2（PS2）', 'PS2 Web Recomp', '自备 PS2 镜像', '浏览器 WebGPU + 原生端；上游称 1x 战斗可达 60 fps'],
              ['奥林匹斯之链（PSP）', 'gow-psp-recomp v1.7.0', '美版 UCUS98653（欧版 UCES00842 预览）', 'Win 10/11 便携启动器；预览版，未全程通关'],
              ['斯巴达之魂（PSP）', 'gow-psp-recomp v1.7.0', '美版 UCUS98737（欧版 UCES01401/01473 预览）', 'Win 10/11 启动器；v1.6.0 已修漩涡死循环'],
              ['战神合集（PS3）', '本站暂未收录', '-', '目前无对应开源重编译收录'],
            ],
          },
          cards: [
            {
              id: 'god-of-war-recomp',
              note: '站内卡片核对于 2026-11-02（GPL-3.0）。上游 main 已推进到 2026-11-06 的 d1d11ec（新增 GOW_ASPECTO 超宽屏），仍无 Releases。',
            },
            {
              id: 'gow-psp-recomp',
              note: '站内卡片核对于 2026-11-03（GPL-3.0）。上游已于 2026-12-13 发布 v1.7.0，支持 RecompLauncher 并修复低帧爆音。',
            },
            {
              id: 'ps2-web-recomp',
              note: '站内卡片核对于 2026-11-02（MIT）。上游最近推送 2026-12-08；通用 PS2 转 WebAssembly 工具，也支持 GT4。',
            },
          ],
        },
        {
          id: 'ps2-gow1',
          heading: '2. PS2《战神 1》（2005）：KIexster/god-of-war-recomp 到底能跑成什么样',
          paragraphs: [
            'KIexster/god-of-war-recomp（GPL-3.0）拿 PS2Recomp（锁定提交 c5a9d02）把 SCUS_973.99 里的 6,414 个函数静态转成 C++，2026 年 10 月起底座换成了 Waffle565 的原生运行时，把 GS、VU1、IOP、SPU2 音频、DMA 和读盘全换成了原生实现。Waffle565 原仓库在 GitHub 上没有标注 SPDX 开源协议，这也是本站单列 KIexster 仓库的原因。',
            '它目前没有打包好的 Release 可以双击即用。要在 Windows 10/11 x64 上走 scripts/1_instalar_herramientas.cmd、2_compilar.cmd、3_ejecutar.cmd 自己编。环境要求不低：Visual Studio 2022 C++ 生成工具（含 CMake 与 Ninja）、Git、Python 3、约 20 GB 可用磁盘（解出光盘文件占约 8.5 GB），建议 16 GB 内存。README 另外写了用 clang 编大约 4 分钟（MSVC 首次完整编译在正文两处分别写为 20–40 分钟和 45–60 分钟），开 clang PGO 后战斗场景 VU1 可提速 10–12%；Linux x64 目前主要出现在徽章与 CI 测试套件里，仓库 docs/ 下的技术文档也还是西班牙语。',
          ],
          afterParagraphs: [
            '进度数据方面，2026-11-06 的 docs/estado/detalle.en.md（提交 ada1197）统计索尼 SDK 静态库为 79.3%（513/647），PS2 硬件加权完成度为 65.1%。好消息是记忆卡（libmc2）已于 2026-11-06 在祭坛实测读档、存档、再读档；过场动画（libmpeg）67 段里 61 段正常，明确列出的 3 个故障是 SEMO08（音画漂移）、P04MP05（停住）和 BONUS20（无声）。',
            '帧率要分开看：README 里程碑表记录船上静止机位中位数约 53–56 次 vid::Flip/s（该页上方截图环境为 Ryzen 7 5800XT + RX 5700 XT，但表行本身未单标显卡）；而 detalle.en.md 记录战斗稳 60 Hz 无掉帧（中位 8.9 ms、峰值 15.8 ms），开实验开关 GOW_HZ=120 约 75 fps（瓶颈在 VU1）。这是两份不同测试口径的上游快照，不代表全流程稳帧。尚未解决的坑包括：偶发的窗口线程卡死仍在排查、手柄震动（libvib）未复核、欧版多语言搁置、全程通关未验证。11-06 的提交 d1d11ec 新增了 GOW_ASPECTO 超宽屏比例参数（21:9、32:9 或 auto，HUD 会拉伸）。',
          ],
        },
        {
          id: 'gow2-web',
          heading: '3. PS2《战神 2》：目前归 PS2 Web Recomp，不是独立桌面移植',
          paragraphs: [
            '搜 “god of war 2 recomp” 的人常被导到《战神 1》页面，其实目前站内真正跑起《战神 2》的是 snuri00/ps2-web-recomp（MIT，2026-12-08 有推送），就是此前跑通《GT4》的那套 PS2 转 WebAssembly 工具。',
            '它的 port.sh 脚本直接读取你自己合法持有的镜像（ISO、BIN/CUE 或含镜像的 ZIP/7z），把 EE 指令编成 C++/Wasm，再自动无头跑几轮补齐间接函数和 VU 微程序。上游称在 8 核笔记本上，从 ISO 转成网页大约只要 3 分半。无需写游戏专属代码，就能在笔记本核显的 Chrome 里从菜单、过场一路打进战斗，1x 原生分辨率稳 60 fps，2x 下约 48–60 fps。前提是浏览器开了 WebGPU（Linux 版 Chrome 默认关闭），且它不是“什么 PS2 游戏都能跑”的万能模拟器。',
          ],
        },
        {
          id: 'psp-v170',
          heading: '4. PSP 双作（奥林匹斯之链 / 斯巴达之魂）：上手门槛低得多',
          paragraphs: [
            '如果想在 Windows 10/11 上体验最省事的《战神》重编译，DrummingBird1/gow-psp-recomp（GPL-3.0-or-later）比 PS2 方案友好太多。2026-12-13 发布的 v1.7.0 只有一个便携压缩包（GoW_PSP_Launcher-v1.7.0.zip）：点一下 Build，启动器会自动拉取约 246 MB 的便携构建工具（llvm-mingw、CMake、Ninja，带固定 SHA-256 校验，不装 VS、不要管理员权限，工具加双作总计约占 1.5 GB 空间），在你本机用 .chd 或 .iso 镜像直接编译。',
            '近几版修掉了不少痛点：v1.4.0 修好了塔尔塔罗斯深渊爆堆崩溃与《斯巴达之魂》大小核 CPU 慢动作；v1.6.0 修好了“漩涡”关卡 60 fps 下时间步长取整导致无限刷兵的死循环，补上了含方括号目录编译、xBRZ 纹理放大、《奥林匹斯之链》自动 QTE 与欧版光盘预览识别（UCES00842 / UCES01401 / UCES01473）；v1.7.0 又修好了低于 60 fps 时的音频爆音、小屏或缩放屏保存键位失效、非英文系统编码报错、加入 16:10 比例和 RecompLauncher 配置文件。',
          ],
          afterParagraphs: [
            '边界同样得说清楚：两作都还没跑完从开场到字幕的全程通关，欧版功能还没拿真盘验证过，《斯巴达之魂》最吃性能的战斗场景在老 CPU 上会掉到 60 fps 以下（选 Light 预设可缓解；路线图把 Linux/Steam Deck 和安卓排在 “Later v2.0”）。即时存档明确标为“不做计划”。作者还大方交代：大量代码和文档借助 Anthropic Claude 完成，每次改动均经本人审阅，代码改动会在两作实机构建上测试（软件渲染像素一致对照和全关卡自动巡游回归）。',
          ],
        },
        {
          id: 'before-downloading',
          heading: '5. 警惕 PS3 合集假包，以及未签名启动器的正确核验姿势',
          paragraphs: [
            '站内目前没有任何 PS3《战神合集》的开源重编译项目；在视频简介里看到所谓“即玩合集 PC .exe”直接关掉。至于 gow-psp-recomp 这类个人维护的合法开源启动器，因为 PyInstaller 打包且没买代码签名证书，弹 Windows SmartScreen 提示算常见情况。正确做法是核对官方发布的 SHA-256（v1.5.0 起也支持 gh attestation verify 溯源），而不是为了跑游戏去关杀毒软件。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/god-of-war-recomp/', label: '查看 God of War Recomp（PS2）条目' },
        { href: '/zh/projects/gow-psp-recomp/', label: '查看 gow-psp-recomp（PSP）条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断一个重编译仓库靠不靠谱' },
      ],
    },
  },
};
