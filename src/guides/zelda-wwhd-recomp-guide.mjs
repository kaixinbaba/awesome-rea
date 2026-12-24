// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const zeldaWwhdRecompGuide = {
  slug: 'guides/zelda-wwhd-recomp-guide/',
  category: 'games',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  author: 'Jeff Xun',
  featuredProjects: ['zelda-wwhd-recomp'],
  searchTerms: 'wind waker hd recomp zelda wwhd mac android linux steam deck decomp build cemu 00050000-10143500 v0.6.2 风之杖 hd 重编译 安卓 mac 反编译 区别',
  locales: {
    en: {
      link: 'Wind Waker HD Recomp guide',
      title: 'Wind Waker HD Recomp Guide: v0.6.2, Decomp, Mac & Android',
      description: 'ZeldaWWHDRecomp v0.6.2 (2026-12-10): recompiled vs USA-only decomp build (22,705 functions), Cemu differences, v0 title IDs, and Android tests.',
      eyebrow: 'Project Guide',
      h1: 'Wind Waker HD Recomp guide: v0.6.2, decomp build, Mac, and Android',
      lead: 'Our catalog card for Wind Waker HD Recomp still reflects v0.5.0 from early November 2026. By v0.6.2 (December 10, 2026), the port added Japanese support, an opt-in C++ decomp build, true 60/90/120 fps logic in that mode, and sharper DSP audio resampling. Here is how the builds, regional v0 title IDs, and Android test numbers actually shake out.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Wii U copy required. No playtest claimed.',
      scopeText: 'Every release tag, title ID, build requirement, and phone test score below comes from ZeldaWWHDRecomp/ZeldaWWHDRecomp v0.6.2 (commit 0ba6a4b), CHANGELOG.md, and docs/ (checked December 24, 2026). We do not host or link game dumps or keys.',
      figures: {
        map: {
          src: '/guides/wwhd-recomp-map-en.svg',
          width: 920,
          height: 464,
          alt: 'Comparison chart of Wind Waker HD Recomp v0.6.2 standard static recompilation, the opt-in USA-only decomp build using 22,705 functions from ZeldaWWHDDecomp/wwhd, and the Cemu emulator, plus v0 regional title IDs and platform notes.',
          caption: 'Checked against ZeldaWWHDRecomp v0.6.2 (2026-12-10, MPL-2.0) and ZeldaWWHDDecomp/wwhd (CC0-1.0). A pre-release devel-build (f9e6374) was also posted 2026-12-21.',
        },
      },
      sections: [
        {
          id: 'milestones',
          heading: '1. From v0.5.0 to v0.6.2 (plus the December 21 devel build)',
          paragraphs: [
            'Most summaries floating around search still talk about v0.5.0 (October 29, 2026). Several releases since then (v0.5.1 through v0.6.2) changed what the installer offers; here are the four major milestones:',
            'v0.5.2 (November 26, 2026) brought Japanese game support, an option to use an iPhone as the Wii U GamePad on Mac, built-in randomizer generation, and batched drawing that cut render-thread work. v0.6.0 (December 8, 2026) added the opt-in decomp build plus true 60 and 120 fps game logic in that mode, while v0.6.1 (same day) expanded mod package limits to 32 models, 128 actors, and 32 scenes (within a 48 MiB model budget).',
            'v0.6.2 (December 10, 2026) is the current stable tag. It adds true 90 fps logic to the decomp build (requiring a 90/180 Hz or VRR display), upgrades audio mixing to the DSP’s 4-tap polyphase conversion plus filtered 32-to-48 kHz resampling to recover high frequencies, fixes Windows installs inside folders containing [ ] brackets (which broke libLLVM detection), and fixes Android decomp and randomizer setup stops. If you browse GitHub Releases, ignore devel-build (f9e6374, December 21, 2026) unless you specifically want to test unreleased changes.',
          ],
          figure: 'map',
          cards: [
            {
              id: 'zelda-wwhd-recomp',
              note: 'Catalog entry still shows our 2026-11-02 snapshot (v0.5.0). Stable upstream reached v0.6.2 on 2026-12-10 under MPL-2.0, adding JP support and the opt-in decomp build.',
            },
          ],
        },
        {
          id: 'recomp-vs-decomp-vs-cemu',
          heading: '2. Recompiled vs decomp build vs Cemu emulator',
          paragraphs: [
            'In setup, you now see two build modes alongside the familiar comparison against Cemu. Pick the wrong one and you wait an extra hour compiling for features you might not need.',
          ],
          table: {
            headers: ['Option', 'How game code runs', 'Graphics & FPS mode', 'Who should pick it'],
            rows: [
              ['Standard recompiled (default)', 'PowerPC translated AOT to C, compiled native', 'GX2 on Metal (Mac) or Vulkan; 30 fps or 60/120/240 interpolated', 'Most players; USA, EU, or JP v0'],
              ['Decomp build (opt-in)', '22,705 verified C++ functions (wwhd) + recompiled libs', 'Same renderers; true 60/90/120 fps logic (off by default)', 'Testing/modding; USA v0 only'],
              ['Cemu emulator', 'PowerPC JIT/interpreter at runtime', 'GX2 PM4 command packets emulated to Vulkan/OpenGL/Metal', 'Running thousands of Wii U titles'],
            ],
          },
          afterParagraphs: [
            'Open docs/how-it-works.md for why the native port stays light: it skips PM4 GPU command-packet parsing and maps guest threads to host threads with a per-core priority scheduler. Upstream measures about 4 ms of main-thread CPU per frame on an Apple M3 (versus a 33 ms console budget). It still vendors Cemu’s MPL-2.0 Latte shader decompiler, AddrLib tiling code, and select register layouts, so it is an MPL-2.0 project that stands on Cemu’s hardware work. Known graphics gaps remain unchanged: geometry shaders and rectangle primitives are unimplemented (upstream notes the game has not hit them so far).',
            'The decomp build pulls ZeldaWWHDDecomp/wwhd (CC0-1.0, submodule decomp/) covering 22,705 verified functions across 862 game units, then recompiles any uncovered libraries and hooked mod targets from your own copy. It only accepts the USA v0 release and adds noticeable build time when you tick “Also build the decomp version” in setup (the README notes 40 to 80 extra minutes on a busy Mac). Unless you want true high-rate logic or readable C++ source, stick with the default recompiled build.',
          ],
        },
        {
          id: 'regions-and-inputs',
          heading: '3. Supported regions: v0 only (USA, Europe, Japan)',
          paragraphs: [
            'Release packages contain zero game code, zero game assets, and zero console keys. The installer verifies and builds locally from your own legally obtained copy. Only version 0 (the base disc or eShop release without game updates) works for each region.',
          ],
          table: {
            headers: ['Region', 'Wii U Title ID (v0)', 'Build map'],
            rows: [
              ['USA (canonical)', '00050000-10143500', 'Identity (required for decomp build)'],
              ['Europe', '00050000-10143600', 'tools/recomp/builds/eu.json (18 of 37,766 funcs differ)'],
              ['Japan', '00050000-10143400', 'tools/recomp/builds/jp.json'],
            ],
          },
          afterParagraphs: [
            'Setup accepts three user-supplied formats: a Cemu .wua archive (no keys required), an already extracted game folder containing code/cking.rpx, or a .wud/.wux disc image alongside its matching .key file and your console’s common.key. We do not explain how to dump discs or obtain keys. Verify release checksums against SHA256SUMS.txt (v0.6.2 also posts a VirusTotal vt-report.json).',
          ],
        },
        {
          id: 'platforms',
          heading: '4. macOS, Windows, Linux / Steam Deck, and Android installs',
          paragraphs: [
            'Desktop zips are portable: everything built from your copy lands inside data/ next to the executable, so deleting the folder removes the game. Expect about two minutes for the first recompiled setup on desktop.',
          ],
          table: {
            headers: ['Platform', 'v0.6.2 release file', 'Requirements & practical gotchas'],
            rows: [
              ['macOS arm64', 'macos-arm64.zip', 'Apple Silicon, macOS 14+, Metal default (MoltenVK optional). Unsigned; keep app inside extracted folder.'],
              ['Windows x64 / ARM64', 'windows-{x86_64,arm64}.zip', 'Vulkan 1.3 (or 1.1/1.2 w/ dynamic_rendering). Fetches 190 MB llvm-mingw; unsigned (SmartScreen).'],
              ['Linux zip / AppImage', 'linux-{x86_64,aarch64}.{zip,AppImage}', 'glibc 2.35+, Vulkan. Zip fetches 55 MB zig. AppImage stores data in ~/.local/share/wwhd (or .home dir).'],
              ['Android setup APK', 'android-{arm64,x86_64}.apk', 'Android 13+, arm64, Vulkan 1.3. Builds locally on phone (no game code or libmain.so in APK).'],
            ],
          },
          afterParagraphs: [
            'Two quick desktop traps: on Ubuntu 24.04+, AppImage needs libfuse2t64 or --appimage-extract-and-run. On Linux with NVIDIA GPUs under Wayland, the runtime enables __NV_DISABLE_EXPLICIT_SYNC=1 automatically to avoid window closures; override to 0 if you hit flicker. On Windows, if antivirus quarantines part of llvm-mingw, v0.6.2 now detects the missing file, names it, and re-downloads the toolchain.',
            'About Nintendo Switch: the README links to SwitchWakerHD as a separate community fork that this repository does not test or support.',
          ],
        },
        {
          id: 'android-matrix',
          heading: '5. Android performance table (upstream-reported)',
          paragraphs: [
            'The Android setup app builds the game directly on the phone (taking a few minutes). If aggressive battery savers like MIUI kill the build midway, v0.6.2 logs Android’s termination reason, retries compiling with one process to reduce RAM spikes, and pauses after three kills so you do not get stuck in an endless restart loop.',
            'Below are the exact test results published in docs/android.md. We have not rerun these benchmarks ourselves:',
          ],
          table: {
            headers: ['Device', 'SoC / GPU (driver)', 'Reported FPS', 'Game speed & note'],
            rows: [
              ['Galaxy S25 Ultra', 'Snapdragon 8 Elite / Adreno 830', '~59 fps', '29.7 / 30 (great)'],
              ['Galaxy Z Fold 8', 'SM8850 / Adreno 840', '60 fps (30 hot)', '26–30 / 30 (both screens)'],
              ['Lenovo Legion Tab', 'Snapdragon 8 Gen 3 / Adreno 750', 'steady 30 fps', '28.7–30 / 30 (good)'],
              ['OnePlus 8 Pro', 'Snapdragon 865 / Adreno 650 (Turnip)', '30 fps', '26–30 / 30 (1 GPU crash tracked)'],
              ['Galaxy Tab S6 Lite', 'Snapdragon 720G / Adreno 618 (Turnip, 4 GB)', '15–24 fps', '15–24 / 30 (half speed in Outset)'],
            ],
          },
          afterParagraphs: [
            'Notice how Heat guard protects gameplay speed: when a phone gets too hot, the app drops from 60 fps down to a locked 30 fps so Link never runs in slow motion, then resumes 60 fps once temperatures cool. Fan-cooled handhelds (AYANEO, KONKR, AYN Odin/Thor, Retroid) hold 60 fps longer than passive phones. On touch controls, Flexible style creates floating sticks under your thumbs, while pressing + switches to the GamePad map and items screen.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/zelda-wwhd-recomp/', label: 'Wind Waker HD Recomp catalog record' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & Steam Deck game ports guide' },
        { href: '/guides/minish-cap-3ds-guide/', label: 'The Minish Cap 3DS v2.2 guide' },
      ],
    },
    'zh-CN': {
      link: '《风之杖 HD》重编译指南',
      title: '《风之杖 HD》重编译指南：v0.6.2、Decomp 版、Mac 与安卓上游测试',
      description: '依据 ZeldaWWHDRecomp v0.6.2（2026-12-10）整理：重编译版与美版限定 Decomp 版（22,705 函数）区别、Cemu 对比、三区 v0 ID 与安卓设备测试表。',
      eyebrow: '项目指南',
      h1: '《风之杖 HD》重编译指南：v0.6.2、Decomp 构建、Mac 与安卓',
      lead: '站内收录卡还停留在 2026 年 11 月初的 v0.5.0。到现在（v0.6.2，2026-12-10），上游已经补上了日版支持、可选 C++ 反编译（decomp）构建、真 60/90/120 fps 游戏逻辑和更干净的音频重采样。这篇文章直接把普通重编译版、decomp 版、Cemu 模拟器的区别，以及各区 v0 编号和上游公布的安卓测试数据理清楚。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备合法 Wii U 原版拷贝，未做实机测试。',
      scopeText: '下文版本号、Title ID、编译参数与安卓帧率均来自 ZeldaWWHDRecomp/ZeldaWWHDRecomp v0.6.2（commit 0ba6a4b）、CHANGELOG.md 与 docs/（2026-12-24 核对）。本站不提供任何游戏镜像、密钥或提取教程。',
      figures: {
        map: {
          src: '/guides/wwhd-recomp-map-zh.svg',
          width: 920,
          height: 464,
          alt: '《风之杖 HD》三种运行路线对照图，包括默认静态重编译 v0.6.2、仅限美版 v0 的可选 Decomp 构建（ZeldaWWHDDecomp/wwhd 共 22,705 函数）及 Cemu 模拟器，并附美欧日 v0 Title ID 与四端安装要点。',
          caption: '2026-12-24 核对自 ZeldaWWHDRecomp v0.6.2（MPL-2.0）与 ZeldaWWHDDecomp/wwhd（CC0-1.0）；另有 2026-12-21 预发布 devel-build（f9e6374）。',
        },
      },
      sections: [
        {
          id: 'milestones',
          heading: '1. 从 v0.5.0 到 v0.6.2（顺带避开预发布 devel-build）',
          paragraphs: [
            '网上很多帖子还在引用 v0.5.0（2026-10-29），但后面连续几个版本改动不小：',
            'v0.5.2（2026-11-26）加了日版支持、拿 iPhone 给 Mac 版当 Wii U GamePad、游戏内随机化和渲染批处理提速。v0.6.0（2026-12-08）上线可选的 decomp 反编译构建和该模式下的真 60/120 fps 逻辑；同一天发的 v0.6.1 把 Mod 包上限扩到 32 模型 / 128 角色 / 32 场景（模型总预算 48 MiB）。',
            '目前最新正式版是 v0.6.2（2026-12-10）：decomp 版新增真 90 fps 逻辑（需要 90/180 Hz 或 VRR 屏幕）；音频换成 DSP 的四抽头多相重采样并加滤波 32→48 kHz 转换，找回以前发闷的高频；顺带修掉了 Windows 安装路径含 [ ] 方括号时找不到 libLLVM 的老 Bug，以及安卓上随机器与 decomp 构建报错中断的问题。Releases 页顶部还有个 2026-12-21 的 devel-build（f9e6374），那是预发布测试包，普通玩家下载 v0.6.2 就够了。',
          ],
          figure: 'map',
          cards: [
            {
              id: 'zelda-wwhd-recomp',
              note: '站内收录卡仍为 2026-11-02 快照（v0.5.0）。上游正式版已于 2026-12-10 更新至 v0.6.2（MPL-2.0），新增日版与可选 decomp 构建。',
            },
          ],
        },
        {
          id: 'recomp-vs-decomp-vs-cemu',
          heading: '2. 普通重编译、Decomp 版和 Cemu 模拟器怎么选',
          paragraphs: [
            '现在安装向导里多了一个构建模式选项，加上常被拿来比较的 Cemu，先对照下表别白白多等一小时编译：',
          ],
          table: {
            headers: ['方案', '游戏代码怎么跑', '渲染与帧率', '适合谁'],
            rows: [
              ['默认重编译版', 'PowerPC 提前转 C 再编译原生码', 'Metal / Vulkan；30 fps 或插值 60/120/240', '绝大多数玩家（支持美/欧/日 v0）'],
              ['Decomp 版（可选）', '22,705 个已验 C++ 函数（wwhd）+ 重编译库', '渲染同上；支持真 60/90/120 fps 逻辑（默认关）', '研究源码/测 Mod；仅限美版 v0'],
              ['Cemu 模拟器', '运行时 JIT/解释执行 PowerPC', '模拟 PM4 命令包转 Vulkan/OpenGL/Metal', '需要玩大量 Wii U 游戏的玩家'],
            ],
          },
          afterParagraphs: [
            '看 docs/how-it-works.md 能明白为什么原生版省 CPU：它跳过了 PM4 命令包解析层，把 Wii U 线程按单核优先级调度映射到宿主线程；上游在 Apple M3 上测得主线程每帧约 4 ms（原机预算 33 ms）。着色器反编译器、AddrLib 和部分寄存器定义仍复用自 Cemu（MPL-2.0）。已知图形缺口目前没变：geometry shaders 和 rectangle primitives 还未实现（上游注明目前游戏里没碰到）。',
            'Decomp 版通过子模块拉取 ZeldaWWHDDecomp/wwhd（CC0-1.0）里已经验证匹配的 22,705 个函数（862 个单元）直接用 C++ 编译，剩下未覆盖的系统库和 Mod hook 仍从你的游戏文件重编译补齐。它只认美版 v0，而且在安装向导里勾选“Also build the decomp version”后编译久得多（README 标注在繁忙 Mac 上会多出 40 到 80 分钟）。不折腾真高帧逻辑或源码研究，继续选默认重编译版就行。',
          ],
        },
        {
          id: 'regions-and-inputs',
          heading: '3. 支持美/欧/日三个区，但只要 v0 初版',
          paragraphs: [
            '发行包里不含任何游戏代码、素材和密钥，全都在你本机现场构建。目前三个区都只认光盘或 eShop 的 v0 初版（不要带更新补丁）。',
          ],
          table: {
            headers: ['区域', 'Wii U Title ID（v0）', '映射表与限制'],
            rows: [
              ['美版（基准）', '00050000-10143500', '基准地址；Decomp 版唯一支持版本'],
              ['欧版', '00050000-10143600', 'tools/recomp/builds/eu.json（37,766 函数仅 18 个有差异）'],
              ['日版', '00050000-10143400', 'tools/recomp/builds/jp.json'],
            ],
          },
          afterParagraphs: [
            '向导支持三种自备格式：Cemu .wua 归档（无需密钥）、含 code/cking.rpx 的已解包目录，或者带对应 .key 和主机 common.key 的 .wud/.wux 镜像。这里不讨论怎么导出镜像或密钥。下载安装包后记得对着 Release 页的 SHA256SUMS.txt 核对哈希（v0.6.2 也附带 vt-report.json 扫描记录）。',
          ],
        },
        {
          id: 'platforms',
          heading: '4. macOS、Windows、Linux / Steam Deck 与安卓安装避坑',
          paragraphs: [
            '桌面 zip 包都是便携结构，解包后的游戏数据和存档都在同一目录下的 data/ 里，删掉文件夹就彻底卸载。桌面版首次构建普通重编译模式约 2 分钟。',
          ],
          table: {
            headers: ['平台', 'v0.6.2 安装包', '环境要求与常见坑'],
            rows: [
              ['macOS arm64', 'macos-arm64.zip', 'Apple Silicon、macOS 14+，默认 Metal（可选 MoltenVK）；未签名，需连文件夹一起移动。'],
              ['Windows x64 / ARM64', 'windows-{x86_64,arm64}.zip', 'Vulkan 1.3（或带 dynamic_rendering 的 1.1/1.2）；首启拉 190 MB llvm-mingw，未签名会弹 SmartScreen。'],
              ['Linux zip / AppImage', 'linux-{x86_64,aarch64}.{zip,AppImage}', 'glibc 2.35+、Vulkan。zip 拉 55 MB zig；AppImage 默认存 ~/.local/share/wwhd（可建 .home 变便携）。'],
              ['Android 安装器 APK', 'android-{arm64,x86_64}.apk', 'Android 13+、arm64、Vulkan 1.3；APK 不含 libmain.so 和游戏码，在手机现场编译。'],
            ],
          },
          afterParagraphs: [
            '两个桌面常见坑：Ubuntu 24.04 起默认没装 FUSE，跑 AppImage 要补 libfuse2t64 或加 --appimage-extract-and-run；NVIDIA 显卡在 Wayland 下默认会开启 __NV_DISABLE_EXPLICIT_SYNC=1 防止关窗，若出现闪烁可改设 0。Windows 上要是杀毒软件隔离了 llvm-mingw 的文件，v0.6.2 现在会直接报出缺了哪个文件并重新拉取。',
            '关于 Switch 版：README 提到了独立社区分支 SwitchWakerHD，但主仓明确不负责它的测试与问题支持。',
          ],
        },
        {
          id: 'android-matrix',
          heading: '5. 安卓端上游测试机型与温控降帧',
          paragraphs: [
            '安卓 APK 本质是个本机构建器，装好选定合法游戏文件后会在手机上编译几分钟。遇到小米 MIUI 等激进省电策略半路杀进程，v0.6.2 会把系统给的终止原因写进日志、自动切单进程低内存重试，连杀三次后停下来提示，不再死循环重头编译。',
            '下表数字原样摘自上游 docs/android.md，本站未自行复测：',
          ],
          table: {
            headers: ['机型', '芯片 / GPU（驱动）', '上游测试帧率', '游戏速度与备注'],
            rows: [
              ['Galaxy S25 Ultra', '骁龙 8 Elite / Adreno 830', '约 59 fps', '29.7 / 30（流畅）'],
              ['Galaxy Z Fold 8', 'SM8850 / Adreno 840', '60 fps（过热降 30）', '26–30 / 30（内外屏均正常）'],
              ['Lenovo Legion Tab', '骁龙 8 Gen 3 / Adreno 750', '稳定 30 fps', '28.7–30 / 30（良好）'],
              ['OnePlus 8 Pro', '骁龙 865 / Adreno 650（Turnip）', '30 fps', '26–30 / 30（1 处 GPU 崩溃排查中）'],
              ['Galaxy Tab S6 Lite', '骁龙 720G / Adreno 618（Turnip, 4 GB）', '15–24 fps', '15–24 / 30（初始岛约半速）'],
            ],
          },
          afterParagraphs: [
            '过热保护（Heat guard）很实用：机身发热快扛不住时自动把 60 fps 切回稳稳的 30 fps，保证林克动作不变慢，降温后再自动恢复。带主动风扇的掌机（AYANEO、KONKR、AYN Odin/Thor、Retroid）维持 60 fps 的时间会比无风扇手机更长。触控默认 Flexible 风格，左右半屏拇指落点即出摇杆，按 + 可切回 GamePad 地图和道具界面。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/zelda-wwhd-recomp/', label: '查看《风之杖 HD》重编译收录条目' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与 Steam Deck 游戏移植兼容性指南' },
        { href: '/zh/guides/minish-cap-3ds-guide/', label: '《缩小帽》3DS v2.2 双屏移植指南' },
      ],
    },
  },
};
