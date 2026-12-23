// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const redAlert2RecompGuide = {
  slug: 'guides/redalert2-recomp-guide/',
  category: 'games',
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  author: 'Jeff Xun',
  featuredProjects: ['redalert2-recomp', 'openra'],
  searchTerms: 'redalert2-recomp red alert 2 recomp ra2 recomp gamemd.exe 1.001 game.exe 1.006 yuri revenge openra ares phobos 4k hd voxels 红警2 尤里的复仇 静态重编译 开源',
  locales: {
    en: {
      link: 'redalert2-recomp vs OpenRA guide',
      title: 'redalert2-recomp Guide: gamemd.exe, v0.1.4 & OpenRA',
      description: 'Checked on redalert2-recomp v0.1.4 (2026-11-21): game.exe 1.006 & gamemd.exe 1.001, HD voxels, 4K fix, Win/Linux/Mac limits, and OpenRA.',
      eyebrow: 'Project Guide',
      h1: 'redalert2-recomp guide: gamemd.exe 1.001, v0.1.4, and OpenRA',
      lead: 'Readers searching for “red alert 2 decomp”, “gamemd.exe 1.001”, or how OpenRA relates to Red Alert 2 all land on the same catalog entry. Clear one misconception up front: redalert2-recomp ships no source code of Red Alert 2 and no playable game executable. It gives you an installer that recompiles your own copy locally into native C. Below is what v0.1.4 (November 21, 2026) adds, how it compares with OpenRA, and where it hits hard walls.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own RA2 / Yuri’s Revenge copy required. No playtest claimed.',
      scopeText: 'Every binary version, function count, flag, and limitation below comes from sp00nznet/redalert2-recomp at tag v0.1.4 (commit c973ad7) and OpenRA/OpenRA release-20250330 (checked December 23, 2026).',
      figures: {
        routes: {
          src: '/guides/ra2-routes-en.svg',
          width: 920,
          height: 448,
          alt: 'Comparison of redalert2-recomp, OpenRA, and Ares/Phobos DLL mods alongside the local static recompilation pipeline from game.exe 1.006 and gamemd.exe 1.001 to native Windows, Linux, and macOS binaries.',
          caption: 'Route comparison and local build flow checked against sp00nznet/redalert2-recomp v0.1.4 and OpenRA release-20250330 on December 23, 2026.',
        },
      },
      sections: [
        {
          id: 'routes',
          heading: '1. Recompilation, not decompilation, and not OpenRA',
          paragraphs: [
            'People search “red alert 2 source code” expecting a readable GitHub repo of Westwood’s game. That is not what this repository contains. Built on the pcrecomp toolchain, redalert2-recomp reads your own Win32 executables and translates them into C right on your machine. Its NOTICE.md spells out the legal split: the MIT license covers only the host, tools, and setup scripts. Anything lifted into work/ or src/recomp/gen*/ stays a derivative work of the original binary and is never committed.',
            'It is also completely separate from OpenRA. OpenRA is a GPL-3.0-or-later engine built from scratch that ships reimagined rules for Red Alert 1, Tiberian Dawn, and Dune 2000 (latest release: release-20250330, March 30, 2025), without running Red Alert 2’s shipping binaries. For players asking about OpenRA and RA2, there is a separate community mod repository, OpenRA/ra2 (GPL-3.0, last pushed July 17, 2026), built on the OpenRA engine rather than the original exe. If you want Westwood’s exact Red Alert 2 and Yuri’s Revenge code, that is what redalert2-recomp targets; the same author runs a sister repo, tiberiansun-recomp (MIT, active as of December 13, 2026), for Tiberian Sun and Firestorm.',
          ],
          figure: 'routes',
          cards: [
            {
              id: 'redalert2-recomp',
              note: 'Catalog card checked 2026-11-03. By 2026-11-21, v0.1.4 added 2x/3x UI scale, attack-move, Battle info, macOS .app packaging, and up to 60 fps voxel speed (from about 22 fps) at 1440p.',
            },
            {
              id: 'openra',
              note: 'Separate GPL-3.0-or-later engine for Red Alert 1, Tiberian Dawn, and Dune 2000 (release-20250330). Does not execute RA2 or Yuri’s Revenge binaries; a separate OpenRA/ra2 mod exists.',
            },
          ],
        },
        {
          id: 'binaries-build',
          heading: '2. Required binaries (game.exe 1.006 & gamemd.exe 1.001) and build time',
          paragraphs: [
            'The installer looks for a Steam or EA App (Origin) copy of Command & Conquer: Red Alert 2 and Yuri’s Revenge (about 1.9 GB). Both executables come from the same folder and build separately: game.exe 1.006 produces Red Alert 2 (build-game/ra2.exe), and gamemd.exe 1.001 produces Yuri’s Revenge (build/ra2.exe). Retail copies at the same build number used to exit immediately with “Launcher not running....Bail!”, so v0.1.2 patched out that check during the lift.',
            'How complete is the lift? Upstream’s README reports 24,940 functions cataloged for Yuri’s Revenge (91.8% of the code range) and 24,954 lifted with zero errors; docs/building.md adds that 7,167 of those are named automatically from RTTI, COM tables, and debug strings. Red Alert 2 catalogs 23,191 functions and lifts 23,201 with zero errors. Scripted playtests hit 30 of 30 on Windows, native Linux, and native macOS.',
            'Expect a real wait the first time. Pressing “Build my recomp” takes 30 to 60 minutes and roughly 6 GB of free disk space. On Windows it pulls Visual Studio Build Tools if missing. Installers ship unsigned with SHA256SUMS.txt, so Windows SmartScreen and macOS Gatekeeper will warn on first launch. Verify the checksum and allow the single app rather than disabling system protections. One older Windows pitfall affects source builders upgrading across versions: v0.1.3 fixed a startup failure on some PCs (“The subsystem needed to support the image type is not present”) caused by the exe overlapping the address Windows picked at random for 32-bit ntdll.dll, so Windows source builders must delete build/ and build-game/ once before rebuilding.',
          ],
        },
        {
          id: 'platforms',
          heading: '3. Windows, Linux, and macOS are not feature-identical',
          paragraphs: [
            'All three desktop builds run natively without Wine or CrossOver, though the Linux and macOS hosts run on pcrecomp’s win32hle layer (SDL2 and ffmpeg) instead of the Windows Direct3D 11 presenter. That creates a real feature gap you should know before picking a platform.',
          ],
          table: {
            headers: ['Platform (v0.1.4)', 'Installer & runtime', 'Features missing vs Windows'],
            rows: [
              ['Windows x64', 'RA2-Recomp-Installer-windows-x64.exe (D3D11)', 'Baseline: Modern controls, Battle info, --original oracle, opt-in --audio wasapi.'],
              ['Linux x64', 'RA2-Recomp-Installer-linux-x64.tar.gz (32-bit win32hle)', 'No Modern controls, no Battle info, no --original; cross-OS LAN with Windows untried.'],
              ['macOS arm64', 'RA2-Recomp-Installer-macos-arm64.zip (64-bit, 4 GB guest)', 'Same host gaps as Linux. Hold fn for F keys; fullscreen is Option+Return (F11 taken).'],
            ],
          },
          afterParagraphs: [
            'On Apple Silicon, v0.1.4 added tools/package_macos.py and tools/deps-macos.sh (compiling SDL3, sdl2-compat, FreeType, SDL2_ttf, and a trimmed ffmpeg with pinned SHA-256 hashes targeting macOS 11) so a locally built .app can move to another Apple Silicon Mac. You can also run ./setup.sh --wine for CrossOver or Wine if you need the Windows presenter, though HD vehicles start off there and --record does not work under Wine.',
          ],
        },
        {
          id: 'remaster-features',
          heading: '4. What v0.1.4 actually upgrades: 4K, UI scale, and 60 fps voxels',
          paragraphs: [
            'Running the original --original binary at 3840×2160 crashes straight away with a read fault at 0x006ABF96. The sidebar cameo layout loop divides height by 50 and writes past a static array of roughly 240 entries. Rather than hide the limit, run_lift.py caps sidebar rows at 30 across 26 sites (60 buttons per tab), so skirmishes run cleanly from 1280×720 up to 3840×2160, including 21:9 ultrawide sizes like 3440×1440. The presenter itself caps frames at 4096×2160, so 5120×2160 and 32:9 are not offered.',
            'High resolution zooms the battlefield out, which shrinks classic icons. v0.1.4 adds F10 > UI scale (2x or 3x) for the sidebar, radar, and bottom bar while keeping the map 1:1. It also adds an opt-in Battle info toggle on Windows (off by default): health bars on damaged or all units, plus build percentage and list build time on sidebar cameos. Modern controls (Windows only, F10) switch to left-click select, right-click order, middle-drag pan, A for attack-move, Shift-click to queue five units, and Alt+QWER/ASDF/ZXCV sidebar grid hotkeys.',
            'The visual headline is HD vehicles. The game re-renders .VXL/.HVA models with sub-pixel passes into a sparse overlay at 2x (up to 2048×1080) or 3x (up to ~1365×720), or 1x smooth antialiasing; anything over the 4096×2160 cap falls back to 1x. In v0.1.4, moving the voxel plotter’s pixel reads onto a native path pushed 1440p performance from about 22 fps up to 60 fps. HD voxel debris and explosions (RA2_HD_VOXEL_ANIMS=1) stay opt-in because no scripted test has triggered one on screen yet.',
          ],
        },
        {
          id: 'mods-multiplayer',
          heading: '5. Mods, Ares/Phobos limits, and multiplayer gaps',
          paragraphs: [
            'Drop plain data mods into separate folders per game: Yuri’s Revenge files (rulesmd.ini, artmd.ini, ra2md.csf, expandmd*.mix, *.yrm maps) go under mods/yr/<name>/, and Red Alert 2 files (rules.ini, art.ini, ra2.csf, expand*.mix, *.mpr maps) go under mods/ra2/<name>/. The project never modifies your original game folder, and each mod keeps its own saves and settings. Switch mods via F10 on Windows or F9 at the main menu on Linux and macOS.',
            'Do not expect Ares or Phobos mods to load. Both rely on Syringe injecting DLLs that patch gamemd.exe machine code in memory; a statically recompiled binary does not have those byte addresses or DLL hooks. Mods built on NPatch that shipped their own exe can sometimes work if you rename NPatch.mix to expandmd90.mix.',
            'Multiplayer is LAN only right now, over IPXEmu (IPX over UDP). Your Steam folder needs its stock wsock32.dll; if a CnCNet updater removed or replaced it, IPX socket creation fails with error 10047. Westwood Online servers are gone, and ROADMAP.md keeps both CnCNet online play and two-player co-op campaigns on the future to-do list, not shipped features.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/redalert2-recomp/', label: 'redalert2-recomp catalog record' },
        { href: '/projects/openra/', label: 'OpenRA catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
      ],
    },
    'zh-CN': {
      link: 'redalert2-recomp 与 OpenRA 指南',
      title: 'redalert2-recomp 指南：1.001、v0.1.4 与 OpenRA 区别',
      description: '依据 sp00nznet/redalert2-recomp v0.1.4（2026-11-21）：gamemd.exe 1.001 本地重编译、HD 体素与 4K 修复、三端差距、Mod 限制及对比 OpenRA。',
      eyebrow: '项目指南',
      h1: 'redalert2-recomp 指南：gamemd.exe 1.001、v0.1.4 与 OpenRA',
      lead: '不少玩家搜“red alert 2 decomp”“gamemd.exe 1.001”或对比 OpenRA 时会点进这个条目。先把最容易误解的一点讲明：redalert2-recomp 仓库里既没有红警 2 源码，也没有能直接双击游玩的游戏程序。它发的是一个安装器，在你自己电脑上把正版可执行文件静态重编译成原生 C 再编出来。下面按 2026 年 11 月 21 日的 v0.1.4，把依赖版本、画质升级、三端差距和现有边界列清楚。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版红警 2 / 尤里的复仇，未做实机游玩测试。',
      scopeText: '下文二进制版本、函数统计、启动参数与已知缺口均来自 sp00nznet/redalert2-recomp 标签 v0.1.4（commit c973ad7）与 OpenRA release-20250330（2026-12-23 核对）。',
      figures: {
        routes: {
          src: '/guides/ra2-routes-zh.svg',
          width: 920,
          height: 448,
          alt: '对比 redalert2-recomp、OpenRA 与 Ares/Phobos DLL 模组三条技术路线，以及从 game.exe 1.006 与 gamemd.exe 1.001 在本机重编译出原生 Win/Linux/macOS 程序的流程。',
          caption: '依据 2026-12-23 核对的 sp00nznet/redalert2-recomp v0.1.4 与 OpenRA release-20250330 整理。',
        },
      },
      sections: [
        {
          id: 'routes',
          heading: '1. 它是静态重编译，不是反编译源码，也不是 OpenRA',
          paragraphs: [
            '搜“red alert 2 source code”的人多半想看一眼 Westwood 当年的可读代码。这个仓库里没有。它基于 pcrecomp 工具链，在你本地读取正版 Win32 可执行文件，把指令翻译成 C 代码后再编译。NOTICE.md 把界限画得很明白：MIT 协议只覆盖宿主程序、安装脚本和工具本身；翻译到 work/ 或 src/recomp/gen*/ 里的 C 代码仍属原版二进制的衍生品，不会提交进仓库，也不适用 MIT。',
            '它和 OpenRA 也不是一回事。OpenRA 是用 C# 从零重写的 GPL-3.0-or-later 开源 RTS 引擎（最新正式版 release-20250330，2025-03-30），内置的是重新平衡后的《红色警戒 1》《泰伯利亚黎明》和《沙丘 2000》，并不执行红警 2 或尤里的复仇的原版程序。若想知道“OpenRA 里有没有红警 2”，另有一个独立的社区模组仓库 OpenRA/ra2（GPL-3.0，最近推送 2026-07-17），同样基于 OpenRA 引擎重写，不是原版 exe。redalert2-recomp 则盯紧 Westwood 原版代码本身；同作者另开了一个姐妹仓库 tiberiansun-recomp（MIT，2026-12-13 仍有推送），用同样思路处理《泰伯利亚之日》与《火线风暴》。',
          ],
          figure: 'routes',
          cards: [
            {
              id: 'redalert2-recomp',
              note: '站内收录卡核对于 2026-11-03。2026-11-21 的 v0.1.4 已补上 2x/3x UI 缩放、攻击移动、战斗血条、macOS .app 打包，并把 1440p 体素帧率从约 22 fps 提升到最高 60 fps。',
            },
            {
              id: 'openra',
              note: '独立的 GPL-3.0-or-later 开源引擎，覆盖红警 1、泰伯利亚黎明与沙丘 2000（release-20250330），不运行红警 2 / 尤里的复仇二进制；另有社区模组 OpenRA/ra2。',
            },
          ],
        },
        {
          id: 'binaries-build',
          heading: '2. 需要哪个版本？game.exe 1.006 与 gamemd.exe 1.001',
          paragraphs: [
            '准备 Steam 或 EA App（Origin）正版《红色警戒 2 与尤里的复仇》安装目录（约 1.9 GB）。同一份目录能编出两个独立程序：game.exe 1.006 编出红警 2 本体（build-game/ra2.exe），gamemd.exe 1.001 编出尤里的复仇（build/ra2.exe）。老盒装零售版就算版本号相同，以前也会报“Launcher not running....Bail!”秒退；v0.1.2 起已在重编译阶段把这条启动器校验绕开了。',
            '完成度按仓库公开数字算：README 记录尤里的复仇识别出 24,940 个函数（代码段覆盖 91.8%），提升出 24,954 个函数、0 报错；docs/building.md 补充其中 7,167 个靠 RTTI、COM 表和调试日志自动恢复命名。红警 2 本体识别出 23,191 个、提升 23,201 个、0 报错。脚本化回放测试集在 Windows、原生 Linux 和原生 macOS 上都跑通了 30/30。',
            '心理预期要留够：第一次点“Build my recomp”大概需要 30 到 60 分钟、约 6 GB 空闲硬盘（Windows 缺编译器时会弹窗装 Visual Studio Build Tools）。安装器暂未签名，附带 SHA256SUMS.txt，Windows SmartScreen 和 macOS Gatekeeper 都会报警。核对哈希后放行单个文件即可，别关系统安全防护。顺带记一条老坑：v0.1.3 修复了部分电脑的启动失败（exe 体积膨胀撞上了 Windows 每次启动随机分配的 32 位 ntdll.dll 地址，报“The subsystem needed to support the image type is not present”），从源码升级的 Windows 用户需要先把旧 build/ 和 build-game/ 删掉重编。',
          ],
        },
        {
          id: 'platforms',
          heading: '3. Win、Linux、macOS 三端原生，但功能还没对齐',
          paragraphs: [
            '现在三个桌面系统都能原生跑，不用挂 Wine 或 CrossOver。区别在于 Windows 用的是自研 Direct3D 11 渲染窗口，而 Linux 与 macOS 跑在 pcrecomp 的 win32hle 兼容层（SDL2 + ffmpeg）上，功能清单并不一样。',
          ],
          table: {
            headers: ['平台（v0.1.4）', '安装器与后端', '相比 Windows 缺失的功能'],
            rows: [
              ['Windows x64', 'RA2-Recomp-Installer-windows-x64.exe（D3D11）', '完整基准：现代操作、战斗信息、--original 原版对照、可选 --audio wasapi。'],
              ['Linux x64', 'RA2-Recomp-Installer-linux-x64.tar.gz（32 位 win32hle）', '无现代操作、无战斗信息、无 --original；与 Windows 跨系统局域网未测。'],
              ['macOS arm64', 'RA2-Recomp-Installer-macos-arm64.zip（64 位，映射 4 GB 客机内存）', '同 Linux 缺口；F 键需按住 fn，全屏改用 Option+Return（F11 被系统占）。'],
            ],
          },
          afterParagraphs: [
            'Apple Silicon 在 v0.1.4 新增了 tools/package_macos.py 与 tools/deps-macos.sh（拉取带固定 SHA-256 的源码编 SDL3、sdl2-compat、FreeType、SDL2_ttf 和精简版 ffmpeg，目标 macOS 11），方便打包出能拷给别的 Mac 双击运行的 .app。如果需要在 Linux 或 Mac 上使用 Windows 渲染窗口，仍能用 ./setup.sh --wine 走 Wine/CrossOver 路线，不过那边 HD 体素默认关着，--record 录屏也用不了。',
          ],
        },
        {
          id: 'remaster-features',
          heading: '4. v0.1.4 到底改强了哪几处：4K、UI 缩放和 60 fps 体素',
          paragraphs: [
            '原版 --original 在 3840×2160 下会直接读空指针崩在 0x006ABF96：侧边栏按钮布局循环按高度除以 50 往一个约 240 格的静态数组里写，一到 2160p 就越界。run_lift.py 直接在 26 处计算点把行数锁死在 30 行（每页 60 按钮），所以 1280×720 到 3840×2160（含 3440×1440 等 21:9 超宽屏）都能正常开局。上限卡在窗口的 4096×2160，暂不提供 5120×2160 或 32:9。',
            '高分辨率扩大的是视野，侧边栏图标反而缩得特别小。v0.1.4 加了 F10 → UI scale，可以把侧边栏、雷达和底栏放大 2x 或 3x，同时保持战场 1:1。Windows 端还能在 F10 打开 Battle info（默认关）：给受伤或全部单位加血条、在生产图标上显示百分比和基础建造时间。Modern controls（仅 Windows）则把操作改成左键框选、右键下令、中键拖图、A 键攻击移动、Shift 点生产连造 5 个，外加 Alt+QWER/ASDF/ZXCV 侧边栏热键。',
            '最抓眼球的 HD 体素载具把原版 .VXL/.HVA 模型做亚像素多遍渲染，叠加在原画面上：支持 Off、1x smooth、2x（最高 2048×1080）和 3x（最高约 1365×720），超出窗口 4096×2160 上限时会自动退回 1x。v0.1.4 把体素光栅器的像素读取改走原生路径后，1440p 帧率从约 22 fps 提升到最高 60 fps。体素碎片与爆炸动画（RA2_HD_VOXEL_ANIMS=1）仍默认关闭，因为测试脚本还没在画面里稳定触发过。',
          ],
        },
        {
          id: 'mods-multiplayer',
          heading: '5. Mod、Ares/Phobos 兼容性和联机缺口',
          paragraphs: [
            '纯数据与地图类 Mod 要按两款游戏分目录放：尤里的复仇文件（rulesmd.ini、artmd.ini、ra2md.csf、expandmd*.mix、*.yrm）放进 mods/yr/<name>/，红警 2 本体文件（rules.ini、art.ini、ra2.csf、expand*.mix、*.mpr）放进 mods/ra2/<name>/，不污染原版目录，存档和设置也各自隔离。Windows 在 F10 里切 Mod，Linux 和 macOS 在主菜单按 F9 切换。',
            '依赖 Ares 或 Phobos 的大型 Mod 目前无法运行。它们靠 Syringe 注入 DLL 去改内存里的 gamemd.exe 机器码，静态重编译后的程序压根没有那些原版地址和钩子。以前自带修改版 exe 的 NPatch Mod，可以试试把 NPatch.mix 改名为 expandmd90.mix 再放进去。',
            '联机目前只有局域网 LAN（IPXEmu，UDP 封装 IPX），且需要 Steam 原版目录里的 wsock32.dll。如果装过 CnCNet 客户端把这文件替换或删了，建联机套接字会报 10047。Westwood 官方战网早已停服，ROADMAP.md 把 CnCNet 在线对战和双人合作战役都还放在后续计划里，现在还没有成品。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/redalert2-recomp/', label: '查看 redalert2-recomp 收录条目' },
        { href: '/zh/projects/openra/', label: '查看 OpenRA 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
      ],
    },
  },
};
