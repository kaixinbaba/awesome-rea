// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const openblackGuide = {
  slug: 'guides/openblack-guide/',
  category: 'games',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  author: 'Jeff Xun',
  featuredProjects: ['openblack'],
  searchTerms: 'openblack black and white 2001 open source engine pc sdl3 sdl_gpu nightly download patch 1.10 1.20 1.3 mac metal anmtool 黑与白 开源引擎 下载 闪退 补丁',
  locales: {
    en: {
      link: 'openblack builds & setup fixes',
      title: 'openblack Guide: v0.1.0 vs Master, Builds & Fixes',
      description: 'openblack (GPL-3.0) reimplements Black & White (2001) in C++23 with SDL3/SDL_GPU. Fix stale nightly links, patch order (skip 1.3), and launch errors.',
      eyebrow: 'Field Guide',
      h1: 'openblack (Black & White 2001): v0.1.0 vs master, live builds, and launch traps',
      lead: 'openblack (openblack/openblack, GPL-3.0, 1,636 stars) reimplements Lionhead’s Black & White (2001) from scratch in C++23. It is not a static recompilation, and it ships zero copyrighted game assets. Many newcomers get tripped up right away: the latest tagged release (v0.1.0) dates back to September 4, 2024, two nightly.link badges in the README point to retired runner names, and one recent bug report ran anmtool.exe instead of openblack.exe.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Original Black & White (2001) copy required. No playtest here.',
      scopeText: 'Facts come from openblack/openblack master HEAD 744c0febf53b (November 1, 2026), tag v0.1.0, ci-vcpkg.yml run 41346194161, src/main.cpp, and GitHub Issues checked January 2, 2027.',
      figures: {
        overview: {
          src: '/guides/openblack-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of openblack comparing v0.1.0 against master SDL3/SDL_GPU migration, expired nightly.link badges versus CI run 41346194161 expiring January 30, 2027, and Black & White patch and CLI pitfalls.',
          caption: 'Start here before downloading openblack: v0.1.0 is old, two README badges are stale, and patch 1.3 should be skipped.',
        },
      },
      sections: [
        {
          id: 'v010-vs-master',
          heading: '1. Why v0.1.0 looks frozen (and what changed on master)',
          paragraphs: [
            'The Releases page shows one tag, v0.1.0, published September 4, 2024. That makes the repo look idle until you compare branches: master (744c0febf53b, November 1, 2026) sits 136 commits ahead of v0.1.0. Even CMakeLists.txt still declares VERSION 0.1.0, and vcpkg.json says 0.0.1-dev, while Dependabot kept activity timestamps fresh with PR #897 on January 1, 2027.',
            'The biggest technical shift happened on October 16, 2026: commit 22ab229 deleted bgfx from the repository, and 9dfde72 moved the project to SDL3. Today master renders through SDL_GPU (RendererSdl3Gpu.cpp) and compiles shaders with shader-slang in C++23. Our directory card from October 15, 2026 still lists OpenGL / Vulkan from before that switch.',
            'Keep expectations realistic. openblack reproduces camera movement, terrain, animated and morphable meshes, audio (OpenAL Soft), dynamic sky, villager pathfinding, Bullet physics, an early AI state machine, and the reverse-engineered LHVM virtual machine. It still lacks an installer, a launcher, and a global config menu; v0.1.0 also flagged wrong sky, water, and mesh colors.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openblack',
              note: 'Catalog entry still shows checked 2026-10-15 (OpenGL / Vulkan). One day later master removed bgfx and moved to SDL3 + SDL_GPU + shader-slang; 99 open issues and 18 open PRs as of January 2, 2027.',
            },
          ],
        },
        {
          id: 'downloads',
          heading: '2. Broken nightly badges vs builds that still exist',
          paragraphs: [
            'Issue #840 (opened November 26, 2025) reports 404 errors on the README’s pre-built download links because GitHub deletes Actions artifacts after 90 days. There is a second trap too: the README still points nightly.link at openblack-ubuntu-24.04-master.zip and openblack-macos-13-master.zip, even though ci-vcpkg.yml already renamed its runners to ubuntu-26.04 and macos-26.',
            'Until the team cuts a new tag or adds a scheduled cron rebuild, you have three workable routes: grab the latest GitHub Actions artifacts (requires a GitHub login), stick to the older v0.1.0 release assets, or compile from source with CMake and vcpkg.',
          ],
          table: {
            headers: ['Source', 'Artifact / asset', 'Size', 'Caveat (checked Jan 2, 2027)'],
            rows: [
              ['CI run 41346194161', 'openblack-windows-latest-master', '249.0 MiB', 'Expires 2027-01-30 UTC; GitHub login needed'],
              ['CI run 41346194161', 'openblack-ubuntu-26.04-master', '357.8 MiB', 'Expires 2027-01-30 UTC; README still says 24.04'],
              ['CI run 41346194161', 'openblack-macos-26-master', '79.5 MiB', 'Expires 2027-01-30 UTC; README still says 13'],
              ['v0.1.0 (Sep 2024)', 'windows-x64 / linux-x64 / osx-x64 release', '10.6 / 28.6 / 21.7 MiB', 'Pre-SDL3/bgfx era; no Mac ARM64 or Android APK'],
              ['v0.1.0 (Sep 2024)', 'linux-arm64 / ios-arm64 / Flatpak / Snap', '5.2 / 3.7 / 3.1 / 3.5 MiB', 'Unsigned experimental builds'],
            ],
          },
          afterParagraphs: [
            'CI artifacts bundle the entire bin output folder (multiple configs and CLI tools), which explains why they weigh 80 to 358 MiB while the zipped v0.1.0 release binaries weigh 11 to 29 MiB. Note that nightly.link for openblack-windows-latest-master.zip also returned HTTP 404 when we checked on January 2, 2027, so downloading directly from Actions while logged into GitHub is the reliable option right now. The README lists Windows x86/ARM64, Android, iOS, Linux x86/ARM64, Flatpak, AppImage, and Snap as experimental (warning not to expect them to launch without patches); the v0.1.0 release notes also mark WebAssembly experimental.',
          ],
        },
        {
          id: 'assets-and-patches',
          heading: '3. Required game files and why you should skip patch 1.3',
          paragraphs: [
            'openblack needs the Audio, Data, and Scripts directories from a legitimate Black & White (2001) PC install. Before pointing openblack at them, upstream lists an exact patch sequence:',
            'Install the base game, apply official patch 1.10, then apply official patch 1.20. Unofficial patch 1.42 is optional and safe for extraction. Skip patch 1.3 completely: the README calls it out in bold because it added P5 Power Glove support and is generally unstable.',
            'On Windows, the default directory noted in the README is C:\\Program Files (x86)\\Lionhead Studios\\Black & White\\, and src/main.cpp also checks HKCU\\SOFTWARE\\Lionhead Studios Ltd\\Black & White (value GameDir). On Linux and macOS, upstream documents installing the disc and both official patches under Wine so the assets land inside ~/.wine/drive_c/Program Files (x86)/Lionhead Studios Ltd/Black & White.',
          ],
        },
        {
          id: 'cli-and-fixes',
          heading: '4. Common launch failures, CLI flags, and the macOS backend typo',
          paragraphs: [
            'Because openblack ships with helper utilities right next to the engine binary (anmtool, glwtool, l3dtool, lhvmtool, lndtool, morphtool, packtool, slang-sdl3-gpu-compiler), double-clicking the wrong executable or letting a wrapper guess makes it look broken. That happened in Issue #896 on December 29, 2026: Decomp Buddy launched anmtool.exe instead of openblack.exe, which printed CLI help and exited immediately.',
            'Even when you launch the right binary, pass -g / --game-path unless Windows already has the GameDir registry value. Verified options in src/main.cpp include:',
          ],
          table: {
            headers: ['Flag', 'Default', 'What it controls'],
            rows: [
              ['-g, --game-path', 'Registry on Win only', 'Path holding Data/ and Scripts/ (required elsewhere)'],
              ['-b, --backend-type', 'Vulkan (see note)', 'Vulkan, Direct3D12, Metal, or Noop'],
              ['-W / -H', '1280 / 1024', 'Window width and height'],
              ['-m, --window-mode', 'windowed', 'windowed, fullscreen, or borderless'],
              ['-s, --start-level', 'Land1.txt', 'Level loaded at startup'],
              ['-V, --vsync', 'off', 'Turn vertical sync on'],
              ['-u, --ui-scale', '1.0', 'Debug GUI scaling factor'],
              ['-l, --log-file', 'openblack.log', 'Log path (or stdout for terminal output)'],
            ],
          },
          afterParagraphs: [
            'macOS builders should notice a subtle typo in src/main.cpp on master (744c0fe): the platform guard reads #ifdef _APPLE_ (one underscore on each side instead of two) rather than #ifdef __APPLE__. That sends macOS down the #else branch and defaults to Vulkan unless you pass -b Metal on the command line. We spotted this in source review and have not runtime-tested a macOS binary.',
            'If you compile from source instead of pulling CI artifacts, run git clone --recursive and use CMake 3.20+ with a C++23 compiler and preset ninja-multi-vcpkg (xcode-vcpkg on macOS, linux-system-deps for packagers, emscripten-vcpkg for Wasm). Arch Linux users also have openblack-git in the AUR. Remaining open work includes pathfinding geometry (#864, #865), villager idle animations (#863), and Android JNI reference leaks (#869).',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/guides/classic-game-ports-pc-browser/', label: 'Classic game ports on PC and browser' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a repo before downloading' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'openblack 构建获取与启动避坑',
      title: 'openblack 指南：v0.1.0 与主分支差异、有效下载与闪退排查',
      description: '核查 openblack（GPL-3.0）：《黑与白》（2001）开源引擎已移除 bgfx 迁到 SDL3/SDL_GPU。说清失效徽章、2027-01-30 过期的 CI 包、补丁 1.3 避雷与参数。',
      eyebrow: '实用指南',
      h1: 'openblack（黑与白 2001）：v0.1.0 和主分支差在哪，最新构建去哪下',
      lead: 'openblack（openblack/openblack，GPL-3.0，1,636 星）是用 C++23 从零重写的《黑与白》（2001）开源引擎，不属于静态重编译，也不带任何原版版权资产。初次接触很容易踩三个坑：Releases 上唯一标签 v0.1.0 停在 2024 年 9 月；README 里有两条 nightly.link 徽章还指向旧系统名；还有玩家用启动器误开了 anmtool.exe，以为游戏秒退。',
      readTime: '6 分钟阅读',
      tocLabel: '目录跳转',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '须自备正版《黑与白》（2001）文件；本站未做实机试玩。',
      scopeText: '本文核对自 openblack/openblack master HEAD 744c0febf53b（2026-11-01）、v0.1.0 标签、ci-vcpkg.yml 第 41346194161 次构建、src/main.cpp 与相关 Issue（核查日期 2027-01-02）。',
      figures: {
        overview: {
          src: '/guides/openblack-overview-zh.svg',
          width: 920,
          height: 460,
          alt: 'openblack 三栏速览：v0.1.0 对比主分支 SDL3/SDL_GPU 架构变化、README 失效徽章对比有效期至 2027-01-30 的 CI 产物，以及原版补丁顺序和常见启动报错。',
          caption: '下载或编译前先看这三栏：v0.1.0 较旧、两条徽章失联、1.3 补丁别装。',
        },
      },
      sections: [
        {
          id: 'v010-vs-master',
          heading: '1. 为什么正式版停在 2024 年，代码却一直在动',
          paragraphs: [
            '打开 Releases 页面只看到 2024-09-04 发布的 v0.1.0，很容易误以为项目停更了。其实切到 master 分支（744c0febf53b，2026-11-01）会发现它比 v0.1.0 超前了 136 个提交。CMakeLists.txt 里的版本号依然写着 0.1.0，vcpkg.json 写着 0.0.1-dev；2027-01-01 仓库又冒出更新，则是 Dependabot 开了依赖升级 PR #897。',
            '最关键的架构变动发生在 2026-10-16：提交 22ab229 直接移除了 bgfx，9dfde72 把底座升级到了 SDL3。现在主分支用 SDL_GPU（RendererSdl3Gpu.cpp）配 shader-slang 和 C++23。站内目录卡因为是 2026-10-15 核查的，上面写的 OpenGL / Vulkan 属于切换前的旧信息。',
            '按现状预期别拉太满：项目目前实现了镜头、地形、骨骼与变形网格、OpenAL Soft 音频、动态天空、村民寻路、Bullet 物理、早期 AI 状态机以及逆向还原的 LHVM 虚拟机；但依然没有安装器、没有启动器和全局设置菜单，v0.1.0 发行说明也直言天空、水面和部分网格存在偏色。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openblack',
              note: '站内卡片仍是 2026-10-15 快照（写着 OpenGL / Vulkan）。一天后主分支就移除了 bgfx 并切向 SDL3 + SDL_GPU + shader-slang；截至 2027-01-02 有 99 个开放 Issue 与 18 个 PR。',
            },
          ],
        },
        {
          id: 'downloads',
          heading: '2. 两条失效徽章，以及现在还能下的构建',
          paragraphs: [
            '2025-11-26 开的 Issue #840 吐槽过预编译下载链接 404，原因是 GitHub Actions 构建产物满 90 天会自动清理。更坑的是 README 里的徽章至今没改名：nightly.link 仍指向 openblack-ubuntu-24.04-master.zip 和 openblack-macos-13-master.zip，而 ci-vcpkg.yml 早就把环境换成了 ubuntu-26.04 和 macos-26。',
            '在作者重新打标签或加定时构建之前，能拿到的只有三条路：登录 GitHub 下最新 CI 产物、用老旧的 v0.1.0 正式包，或者自己拉源码编译。',
          ],
          table: {
            headers: ['来源', '构建产物 / 文件', '体积', '状态与限制（2027-01-02）'],
            rows: [
              ['CI run 41346194161', 'openblack-windows-latest-master', '249.0 MiB', '2027-01-30 UTC 过期；需登录 GitHub'],
              ['CI run 41346194161', 'openblack-ubuntu-26.04-master', '357.8 MiB', '2027-01-30 UTC 过期；README 仍写 24.04'],
              ['CI run 41346194161', 'openblack-macos-26-master', '79.5 MiB', '2027-01-30 UTC 过期；README 仍写 13'],
              ['v0.1.0（2024-09）', 'windows-x64 / linux-x64 / osx-x64 release', '10.6 / 28.6 / 21.7 MiB', '旧 bgfx 架构；缺 Mac ARM64 和安卓包'],
              ['v0.1.0（2024-09）', 'Linux ARM64 / iOS / Flatpak / Snap', '5.2 / 3.7 / 3.1 / 3.5 MiB', '未签名实验性产物'],
            ],
          },
          afterParagraphs: [
            'CI 产物之所以比 v0.1.0 的 Release 包大得多，是因为它把整个 bin 目录（多种构建配置和附属命令行工具）打包到了一起。我们在 2027-01-02 实测，即便是同名的 Windows nightly.link 链接也返回了 HTTP 404，所以目前最稳的途径仍是登录 GitHub 到 Actions 页面下载。README 把 Windows x86/ARM64、安卓、iOS、Linux x86/ARM64、Flatpak、AppImage 和 Snap 标为实验目标（提醒没有自己打补丁别指望直接启动）；WebAssembly 的实验性说明见 v0.1.0 发布说明。',
          ],
        },
        {
          id: 'assets-and-patches',
          heading: '3. 原版文件怎么准备，千万别装 1.3 补丁',
          paragraphs: [
            'openblack 依赖正版《黑与白》（2001）PC 安装目录里的 Audio、Data 和 Scripts 文件夹。补丁顺序必须照官方 README 来：先装本体，再依次打官方 1.10 和官方 1.20。民间 1.42 非必需，装了也不影响读取。',
            '唯一红灯是 1.3 补丁：README 专门加粗提醒不要装它，因为它是为 P5 Power Glove 外设出的补丁，整体不稳定。',
            'Windows 默认路径文档写作 C:\\Program Files (x86)\\Lionhead Studios\\Black & White\\，程序启动时也会查注册表 HKCU\\SOFTWARE\\Lionhead Studios Ltd\\Black & White 下的 GameDir。Linux 和 macOS 用户如果不想借用 Windows 电脑，上游文档建议用 Wine 装本体和前两个官方补丁，文件会落到 ~/.wine/drive_c/Program Files (x86)/Lionhead Studios Ltd/Black & White。',
          ],
        },
        {
          id: 'cli-and-fixes',
          heading: '4. 秒退排查、常用参数与 macOS 源码里的一个小笔误',
          paragraphs: [
            '压缩包里除了主程序，还塞了一堆开发命令行小工具（anmtool、glwtool、l3dtool、lhvmtool、lndtool、morphtool、packtool、slang-sdl3-gpu-compiler）。2026-12-29 的 Issue #896 就是典型例子：玩家用 Decomp Buddy 启动，结果工具误调了 anmtool.exe，打印一屏帮助文字后直接关闭，看着像游戏闪退。',
            '确认运行的是 openblack 本体后，只要 Windows 注册表里没有 GameDir，就得手动带上 -g / --game-path。src/main.cpp 核实过的常用参数如下：',
          ],
          table: {
            headers: ['参数', '默认值', '作用'],
            rows: [
              ['-g, --game-path', '仅 Win 查注册表', '指定包含 Data/ 和 Scripts/ 的原版目录'],
              ['-b, --backend-type', 'Vulkan（见下文）', 'Vulkan / Direct3D12 / Metal / Noop'],
              ['-W / -H', '1280 / 1024', '窗口宽高'],
              ['-m, --window-mode', 'windowed', 'windowed / fullscreen / borderless'],
              ['-s, --start-level', 'Land1.txt', '启动时加载的关卡脚本'],
              ['-V, --vsync', '关闭', '开启垂直同步'],
              ['-u, --ui-scale', '1.0', '调试界面的缩放倍数'],
              ['-l, --log-file', 'openblack.log', '日志输出文件（终端用 stdout）'],
            ],
          },
          afterParagraphs: [
            'macOS 用户留意一个源码细节：在 master（744c0fe）的 src/main.cpp 里，平台判断写成了 #ifdef _APPLE_（前后各少一个下划线，标准宏是 __APPLE__）。这意味着默认会落到 #else 分支选 Vulkan，在 Mac 上跑建议显式加上 -b Metal。此处仅做源码核查，未在 Mac 实机运行验证。',
            '如果打算自己编译，记得 git clone --recursive，准备 CMake 3.20+ 和支持 C++23 的编译器，优先选 ninja-multi-vcpkg 预设（macOS 用 xcode-vcpkg，打包者用 linux-system-deps，网页端用 emscripten-vcpkg）；Arch 系也能直接从 AUR 装 openblack-git。目前挂着的开放 Issue 里还包括寻路几何缺失（#864/#865）、村民待机动画（#863）和安卓 JNI 引用泄漏（#869）。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与引擎重写怎么区分' },
        { href: '/zh/guides/classic-game-ports-pc-browser/', label: '经典老游戏 PC 与浏览器移植盘点' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '下载前 5 分钟核查开源游戏仓库' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏' },
      ],
    },
  },
};
