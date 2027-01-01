// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const smm2RecompGuide = {
  slug: 'guides/smm2recomp-guide/',
  category: 'games',
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  author: 'Jeff Xun',
  featuredProjects: ['smm2recomp'],
  searchTerms: 'smm2recomp super mario maker 2 pc port v0.8.5 opencourse world 100 mario challenge nextendo macos ios android 超级马力欧创作家2 马里奥制造2 重编译 电脑版',
  locales: {
    en: {
      link: 'SMM2 Recomp v0.8.5 & platforms',
      title: 'SMM2 Recomp Guide: v0.8.5, PC Setup & Platform Status',
      description: 'SMM2 Recomp v0.8.5 (GPL-3.0): how PC local recomp works, six-platform status, 100 Mario Challenge, OpenCourse World, Nextendo shutdown, and caveats.',
      eyebrow: 'Field Guide',
      h1: 'SMM2 Recomp v0.8.5: PC local setup, six-platform status, and course server limits',
      lead: 'SMM2 Recomp (smm2recomp/smm2recomp, 360 stars) compiles Super Mario Maker 2 (v3.0.3) into a native app across macOS, Windows, Linux, iOS/iPadOS, and Android using a fork of LAS Recomp. People searching how to play Mario Maker 2 on PC often assume every download ships ready to play or includes online matchmaking. Neither is true: packages contain only the launcher and recompiler, and online Network Play ended when Nextendo Network shut down in December 2026.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own SMM2 v3.0.3 copy required. No runtime test here.',
      scopeText: 'Every detail below comes from smm2recomp/smm2recomp release v0.8.5 (tag and HEAD a50904b1e20d, December 27, 2026), release.yml, no-proprietary.yml, LICENSE, and Issue #152 checked January 1, 2027. This site does not publish dump, key, or firmware instructions.',
      figures: {
        overview: {
          src: '/guides/smm2recomp-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of SMM2 Recomp v0.8.5 covering local recompilation and no-proprietary CI checks, platform build availability across six targets, and open-source course server features versus known gaps.',
          caption: 'Architecture, platform reality, and known limits for SMM2 Recomp v0.8.5. Snapshot checked January 1, 2027.',
        },
      },
      sections: [
        {
          id: 'how-it-works',
          heading: '1. Why releases weigh 107 to 122 MB and still hold zero game files',
          paragraphs: [
            'Every archive on the v0.8.5 release page weighs roughly 107 to 122 MB (binary MiB), with SHA256SUMS.txt right alongside them. That bulk is not Mario Maker data. Look at .github/workflows/release.yml: each package bundles the launcher, native runtime, Python, the recompiler, Zig, and hactool so the app can translate your legally owned Super Mario Maker 2 v3.0.3 copy into C and compile it locally on first launch.',
            'The repo goes further than most fan ports on guardrails. A separate workflow (.github/workflows/no-proprietary.yml) scans tracked files on every push and pull request, and scripts/check_package.py inspects every release bundle before GitHub publishes it. Upgrading from v0.8.4 to v0.8.5 skips the recompile entirely because v0.8.5 changed no game code.',
            'Check the license wording if you plan to fork or redistribute: the README states GNU General Public License v3.0 or later (GPL-3.0-or-later), while GitHub’s API reports GPL-3.0 from the GPLv3 LICENSE text. Components from LAS Recomp (MIT) and third_party libraries keep their own notices listed in recomp/UPSTREAM.md. None of those licenses touch Nintendo game assets.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'smm2recomp',
              note: 'Catalog entry still shows checked 2026-11-11. As of January 1, 2027, the project sits at v0.8.5 (a50904b1e20d, December 27, 2026) with 41 open issues and 3 open PRs.',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '2. Six platforms, four prebuilt downloads, and real maturity gaps',
          paragraphs: [
            'Do not treat all six advertised platforms as equally finished. Apple Silicon macOS is the reference target where input replays match Ryujinx frame for frame and 71 of 90 style-by-theme combinations are pixel-identical in courses. Intel macOS and Android have no prebuilt download yet, and iPhone/iPad builds are produced by the Mac app using Xcode.',
          ],
          table: {
            headers: ['Platform', 'Backend', 'v0.8.5 download', 'Tested status (README / release)'],
            rows: [
              ['macOS 15+ (Apple Silicon)', 'Metal', 'SMM2Recomp-macos-arm64.zip (121.9 MiB)', 'Reference platform; unsigned app (right-click > Open once)'],
              ['macOS (Intel x86-64)', 'Metal', 'Source build only (AVX2)', 'Boots to title at 60 fps and Course World on GT 755M'],
              ['iOS / iPadOS (arm64)', 'Metal', 'Built via Mac app + Xcode', '60 fps on iPad Pro; v0.8.5 adds TV out / AirPlay'],
              ['Windows 10/11 (x64)', 'Vulkan 1.3', 'SMM2Recomp-windows-x86_64.zip (113.5 MiB)', 'Needs x86-64-v2 and vendor Vulkan driver; playtesters active'],
              ['Linux (x64 / arm64)', 'Vulkan 1.3', 'x64 (116.4 MiB) / arm64 (107.5 MiB)', 'Needs SDL3 3.2+; Steam Deck runs slowly; arm64 VM title boot'],
              ['Android 13+ (arm64)', 'Vulkan', 'Source build only', 'Emulator boot/title course only; no real device test yet'],
            ],
          },
          afterParagraphs: [
            'First setup on desktop asks for your own v3.0.3 game copy plus console keys and firmware files solely for fonts and Mii data (upstream says they are read in place and never copied or logged), and takes anywhere from a few minutes to half an hour. Windows keeps all data beside the executable, so extract it to a writable folder separate from your source game files. On Windows, Remote Desktop and most virtual machines lack Vulkan 1.3 drivers; install vendor drivers from NVIDIA, AMD, or Intel instead of relying on Windows Update defaults.',
          ],
        },
        {
          id: 'features',
          heading: '3. Course World without Nintendo servers, plus optional SMM1 extras',
          paragraphs: [
            'Nintendo’s original servers are not reachable here. Instead, SMM2 Recomp embeds a Rust course server (core/) that speaks the game’s requests and defaults on first setup to letting you pick OpenCourse World (recommended by upstream) or your own self-hosted instance via mmk-cli.',
            'An older default source (TGRCode’s archive) answered HTTP 502 for days in December 2026 and is no longer offered to new installs. If you want offline levels for Endless or the 100 Mario Challenge, the app can optionally download a repacked course pack derived from TheGreatRambler’s February 2022 Course World archive (CC BY-NC-SA 4.0); it is not bundled with the release.',
            'Four built-in mod switches bring back Super Mario Maker 1 touches: Mystery Mushroom costumes, Lanky Mario (Weird Mushroom), mid-air shell jumps, and overlapping pipes. Both the 100 Mario Challenge and those built-in SMM1 mods require supplying your own Wii U Super Mario Maker copy at setup (README lists it as optional for SMM1 mods). Separate LayeredFS game-file mods sit in mods/, and the built-in GameBanana tab fetches individual packs on demand from gamebanana.com/games/7348. ExeFS code patches (.ips) are not supported yet.',
          ],
        },
        {
          id: 'v085',
          heading: '4. What v0.8.5 fixed (and how to diagnose stutters)',
          paragraphs: [
            'Because v0.8.5 leaves the recompiled game code untouched, updating from v0.8.4 finishes quickly without another long compile. Highlights include fullscreen TV output via cable or AirPlay on iPhone and iPad (rendering at up to 1080p upscaled for smooth pacing while the phone displays a Menu button), faster priority shader builds that persist across restarts, edge-to-edge layout on the iPhone Duo outer screen, a co-op Start Again fix that stops a bubble-pop freeze, and a default-off No freeze on player death mod.',
            'If frame times feel uneven on Windows or Linux, skip guessing in comments and run smm2recompBenchmark.exe (or ./smm2recompBenchmark on Linux). It plays a test course three times and generates benchmark-report.txt and benchmark-report.zip containing hardware specs, frame pacing, and shader compile timings. Review the zip before posting publicly because logs can show local paths and your user name.',
          ],
        },
        {
          id: 'limits',
          heading: '5. Online play is gone, plus five other limits to note',
          paragraphs: [
            'Keep these real gaps in mind before inviting friends over:',
          ],
          table: {
            headers: ['Area', 'Current reality (Jan 1, 2027)', 'Source / Issue'],
            rows: [
              ['Online multiplayer', 'Unavailable. Nextendo Network shut down in Dec 2026. Local co-op works.', 'README.md, Issue #152'],
              ['Offline mode questions', 'Course packs keep 100 Mario running; users still ask how to configure offline play.', 'Issue #181'],
              ['Overlapping pipes editor', 'Course Maker draws the shorter pipe on top while editing; play view is correct.', 'v0.8.5 Known issues'],
              ['Controller rumble', 'Still untested on a physical controller according to v0.8.5 notes.', 'v0.8.5 Known issues'],
              ['Course World likes/comments', 'Working on macOS with own OpenCourse World account; wider parity still in progress.', 'README.md'],
              ['Switch homebrew (.nro)', 'Not supported; requested as an open feature issue.', 'Issue #173'],
            ],
          },
          afterParagraphs: [
            'When reporting crashes, include your OS, version, smm2recomp.log (plus smm2recomp.previous.log after a crash), and logs/setup.log. Built on a fork of LAS Recomp, this project is still labeled early development, yet its release discipline (automated proprietary-file scanning, benchmark tool, explicit platform honesty) stands out among Switch recomp repos.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/las-recomp/', label: 'LAS Recomp (upstream recompiler fork base)' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'SMM2 Recomp v0.8.5 与六端现状',
      title: 'SMM2 Recomp 指南：v0.8.5 电脑端流程与六平台现状',
      description: '核对 SMM2 Recomp v0.8.5（GPL-3.0）：本地重编译流程、六端支持现状、百人马里奥与 OpenCourse World、Nextendo 关停后的联机限制与已知问题。',
      eyebrow: '实用指南',
      h1: 'SMM2 Recomp v0.8.5：电脑版怎么跑起来、六端差在哪、能联机吗',
      lead: 'SMM2 Recomp（smm2recomp/smm2recomp，360 星）基于 LAS Recomp 分叉，把《超级马力欧创作家 2》（v3.0.3）静态重编译为 macOS、Windows、Linux、iOS/iPadOS 和 Android 原生程序。搜电脑版怎么玩的读者常误以为下载解压就能开玩、还能直接连网对战。其实两边都想错了：发布包里只有启动器和重编译器，而且线上对战随着 Nextendo Network 在 2026 年 12 月关停已经没法用了。',
      readTime: '6 分钟阅读',
      tocLabel: '目录跳转',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '须自备合法 v3.0.3 拷贝；本站未做实机试玩。',
      scopeText: '本文事实全部核对自 smm2recomp/smm2recomp 发布版 v0.8.5（标签及 HEAD 均为 a50904b1e20d，2026-12-27）、release.yml、no-proprietary.yml、LICENSE 与 Issue #152（核查日期 2027-01-01）。本站不提供任何提取、密钥或固件教程。',
      figures: {
        overview: {
          src: '/guides/smm2recomp-overview-zh.svg',
          width: 920,
          height: 460,
          alt: 'SMM2 Recomp v0.8.5 三栏速览：启动器加本地重编译及防专有文件 CI 守卫、六平台现成包与自编译差距、课程服务器扩展与 Nextendo 关停等已知限制。',
          caption: 'SMM2 Recomp v0.8.5 的打包机制、六端完成度与已知缺口（2027-01-01 核查）。',
        },
      },
      sections: [
        {
          id: 'how-it-works',
          heading: '1. 安装包有一百多 MB，为什么还是不含游戏文件',
          paragraphs: [
            'v0.8.5 每个平台的下载包在 107 到 122 MB（二进制 MiB）之间，旁边配有 SHA256SUMS.txt 校验表。体积大并不是塞进了游戏资产。翻看 .github/workflows/release.yml 就清楚了：里面装的是启动器、原生运行时、Python、重编译器、Zig 和 hactool，用来在你自己电脑上把合法获得的 v3.0.3 拷贝转成 C 代码并现场编译。',
            '在合规守卫上，这个仓库比很多同好项目做得严：每次 push 和 PR 都会触发 .github/workflows/no-proprietary.yml 扫描仓库文件；打好的发布包在上传前还会再过一遍 scripts/check_package.py，专门拦住混入的游戏产物。另外一个好消息：v0.8.5 没有改游戏本体代码，从 v0.8.4 升上来不用重新熬一遍编译。',
            '如果打算二次开发或分发，注意一处许可细节：README 写明采用 GPL-3.0-or-later，而 GitHub License API 按 LICENSE 全文显示 GPL-3.0；来自 LAS Recomp（MIT）和 third_party 的库则保留各自声明（详见 recomp/UPSTREAM.md）。这些许可都不覆盖任天堂的游戏内容。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'smm2recomp',
              note: '站内目录卡仍为 2026-11-11 快照。截至 2027-01-01，上游最新为 v0.8.5（a50904b1e20d，2026-12-27），当前挂着 41 个开放 Issue 和 3 个 PR。',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '2. 六个平台里只有四个有现成包，成熟度差很远',
          paragraphs: [
            '千万别把“支持六端”理解成每端都一样稳。目前 Apple Silicon Mac 是主参考平台，输入回放在 Ryujinx 上能做到逐帧同步，90 种风格加主题组合里有 71 组做到逐像素一致；Intel Mac 和 Android 还没放出现成包，iPhone 和 iPad 版则需要通过 Mac 端应用配合 Xcode 自己构建。',
          ],
          table: {
            headers: ['平台', '图形后端', 'v0.8.5 发布包', '实测现状（README 与发布说明）'],
            rows: [
              ['macOS 15+（Apple Silicon）', 'Metal', 'SMM2Recomp-macos-arm64.zip（121.9 MiB）', '主参考端；未公证，首次需右键 > 打开'],
              ['macOS（Intel x86-64）', 'Metal', '仅源码编译（需 AVX2）', '曾在 GT 755M 上进标题 60 帧并打开课程世界'],
              ['iOS / iPadOS（arm64）', 'Metal', '用 Mac 端配合 Xcode 构建', 'iPad Pro 可跑 60 帧；v0.8.5 新增投屏'],
              ['Windows 10/11（x64）', 'Vulkan 1.3', 'SMM2Recomp-windows-x86_64.zip（113.5 MiB）', '需 x86-64-v2 和显卡官网驱动；社区测试活跃'],
              ['Linux（x64 / arm64）', 'Vulkan 1.3', 'x64（116.4 MiB）/ arm64（107.5 MiB）', '需 SDL3 3.2+；Steam Deck 偏慢；arm64 仅虚拟机进标题'],
              ['Android 13+（arm64）', 'Vulkan', '仅源码编译', '仅在模拟器跑通标题关卡，尚未真机测试'],
            ],
          },
          afterParagraphs: [
            '桌面端首次启动除了指定自己的 v3.0.3 游戏拷贝，还需要提供主机密钥与固件文件以读取字体和 Mii 数据（上游声明就地读取、不会复制也不写进日志），首次编译视硬件大约要几分钟到半小时。Windows 版所有数据都存在程序目录里，解压时选个有写权限的独立目录，别和原始游戏文件混放；另外远程桌面和多数虚拟机没有 Vulkan 1.3，别依赖系统自动装的旧驱动，直接去 NVIDIA、AMD 或 Intel 官网更稳。',
          ],
        },
        {
          id: 'features',
          heading: '3. 脱离任天堂服务器怎么找关卡，以及一代模组开关',
          paragraphs: [
            '项目本身连不上任天堂官方课程服务器，而是内置了一套 Rust 写的开源课程服（core/）。首次启动会让你选在线源：上游推荐 OpenCourse World，也可以用 mmk-cli 自建私服填地址和令牌。',
            '以前默认的 TGRCode 存档源在 2026 年 12 月连续多天报 HTTP 502，新装版本已经去掉了这个默认选项。想离线玩无尽挑战或百人马里奥，程序支持按需另外下载一套基于 TheGreatRambler 2022 年 2 月存档（CC BY-NC-SA 4.0）重打包的关卡包，它不包含在 GitHub 发布包里。',
            '内置模组开关还原了四项初代特色：神秘蘑菇换装、细长马力欧、空中蹬壳跳和重叠水管。想开启“百人马里奥挑战”或者这四项内置 SMM1 模组，都需要在安装阶段另行提供自己的 Wii U 初代《超级马力欧创作家》拷贝。材质、音轨这类 LayeredFS 模组放到 mods/ 下即可开关，内置的 GameBanana 页面也能按需拉取 gamebanana.com/games/7348 上的资源。不过代码补丁类模组（exefs / .ips）目前还不支持。',
          ],
        },
        {
          id: 'v085',
          heading: '4. v0.8.5 重点改了什么，卡顿怎么自查',
          paragraphs: [
            '这次升级因为不动重编译后的游戏代码，体验相当轻快。重点改动有五项：iPhone 和 iPad 接入有线或 AirPlay 后可全屏投到电视（最高以 1080p 渲染再放大，手机端只留菜单按钮）；着色器改成优先编当前急用的，而且重启后保留缓存减少卡顿；适配了 iPhone Duo 外屏铺满显示；修好了双人协作“重新开始”和进泡泡卡死的崩溃；还新增了默认关闭的“单人阵亡不冻结”模组。',
            '如果你在 Windows 或 Linux 上觉得帧率不稳，不用凭感觉猜，直接运行同目录的 smm2recompBenchmark.exe（Linux 是 ./smm2recompBenchmark）。它会自动跑三遍测试关卡，输出带硬件配置、慢帧和着色器编译耗时的 benchmark-report.txt 与压缩包。不过上传压缩包到 Issue 前先看一眼，里面日志可能带着本地路径和系统用户名。',
          ],
        },
        {
          id: 'limits',
          heading: '5. 在线联机已经关停，外加五个容易忽略的坑',
          paragraphs: [
            '折腾之前把这几项限制先核清楚，省得叫朋友准备半天却连不上：',
          ],
          table: {
            headers: ['模块', '当前真实情况（2027-01-01）', '出处 / Issue'],
            rows: [
              ['在线多人对战', '已不可用。Nextendo Network 于 2026 年 12 月永久关停；仅支持本地合作。', 'README、Issue #152'],
              ['纯离线玩法说明', '有离线关卡包可撑住百人马里奥，但玩家仍在问离线配置细节。', 'Issue #181'],
              ['重叠水管编辑视图', '编辑模式会把较短水管画在上层，实际试玩和发布后遮挡顺序正常。', 'v0.8.5 已知问题'],
              ['手柄震动', 'v0.8.5 明确标注还没在实体手柄上测过。', 'v0.8.5 已知问题'],
              ['课程世界点赞评论', '仅在 macOS 配合自有 OpenCourse World 账号跑通，其余端仍在推进。', 'README'],
              ['Switch 原生自制版（.nro）', '目前不支持，属于开放中的功能请求。', 'Issue #173'],
            ],
          },
          afterParagraphs: [
            '遇到闪退提单时，按要求附上系统信息、版本号、smm2recomp.log（崩溃后加上 smm2recomp.previous.log）以及 logs/setup.log。虽然项目还在早期开发阶段，但它把防专有文件扫描、内置压测工具和各端真实进度表都摊在明面上，在 Switch 重编译项目里算相当克制透明的一家。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/las-recomp/', label: 'LAS Recomp（上游重编译器分叉来源）' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '五分钟核查重编译仓库靠谱程度' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与重写引擎怎么区分' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏' },
      ],
    },
  },
};
