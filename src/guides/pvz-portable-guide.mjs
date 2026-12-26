// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const pvzPortableGuide = {
  slug: 'guides/pvz-portable-guide/',
  category: 'games',
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  author: 'Jeff Xun',
  featuredProjects: ['pvz-portable'],
  searchTerms: 'pvz portable plants vs zombies portable 0.3.3 mods widescreen switch ios android wasm pwa v4 save make-compat-overrides goty 1.2.0.1073 1.2.0.1096 植物大战僵尸 移植 存档 兼容性',
  locales: {
    en: {
      link: 'PvZ-Portable 0.3.3 guide',
      title: 'PvZ-Portable 0.3.3 Guide: Versions, Mods, Saves & Platforms',
      description: 'Checked on PvZ-Portable 0.3.3 (LGPL-3.0+, 2026-12-24): GOTY 1.2.0.1073 vs Steam 1.2.0.1096 text fixes, no mod loader (#184), 9 assets, and .v4 saves.',
      eyebrow: 'Field Guide',
      h1: 'PvZ-Portable 0.3.3 guide: asset version fixes, mod limits, and .v4 saves',
      lead: 'Before copying your Plants vs. Zombies files into PvZ-Portable 0.3.3 (released December 24, 2026), note three facts that save a lot of troubleshooting. First, it targets standalone PopCap GOTY EN 1.2.0.1073; Steam 1.2.0.1096 and Chinese 1.1.0.1056 work mechanically, though four UI strings need make-compat-overrides.py. Second, there is no mod loader or widescreen patch (issue #184 was closed plainly with “No. Read README.md.”). Third, although the README and CMakeLists.txt mention Nintendo Switch, none of releases 0.2.5 through 0.3.3 attach a Switch .nro file; you have to compile that target yourself.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own GOTY assets required. No runtime playtest claimed.',
      scopeText: 'Every asset size, release PR, compatibility quirk, and script flag below comes from wszqkzqk/PvZ-Portable release 0.3.3 (HEAD 46d936bb8784, LGPL-3.0-or-later) checked December 26, 2026.',
      figures: {
        overview: {
          src: '/guides/pvz-portable-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Four-card summary of PvZ-Portable 0.3.3 covering clean-room C++20 scope and no-mod stance, GOTY asset override fixes, nine shipped release assets with no Switch NRO, and portable .v4 TLV save limits.',
          caption: 'Checked against wszqkzqk/PvZ-Portable release 0.3.3 and HEAD 46d936bb8784 on December 26, 2026.',
        },
      },
      sections: [
        {
          id: 'scope-and-mods',
          heading: '1. Clean-room engine, and why “PvZ-Portable mods” hits a wall',
          paragraphs: [
            'PvZ-Portable is a manual C++20 reimplementation built on SDL3 (>= 3.2.12), OpenGL ES 2.0 (with desktop OpenGL 2.1+ fallback), SDL3_mixer, and libopenmpt for the original .mo3 music. Its code sits under LGPL-3.0-or-later (LICENSE plus GPL-3.0 COPYING at the root), carrying refactored portions of PopCap’s SexyAppFramework.',
            'Unlike reverse-engineering ports, the author explicitly refuses code derived directly from disassembling the retail binary. All gameplay rules come from public community documentation (Baidu Tieba, PvZ Wiki, and PvZ Tools).',
            'If you searched for “pvz portable mods,” know where the maintainer stands: issue #184 (“Widescreen & Mod Support”) was closed directly by wszqkzqk with “No. Read README.md.” The build keeps the classic 4:3 game logic (resizing scales the window cleanly) and ships no mod loader. Gameplay quirk fixes stay off by default via DO_FIX_BUGS=OFF so classic behavior matches 1.2.0.1073 unless you opt in at compile time.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'pvz-portable',
              note: 'Release 0.3.3 shipped December 24, 2026 (HEAD 46d936bb8784, 1,059 stars). Only 7 open items remain: 2 issues (#280, #585) and 5 PRs.',
            },
          ],
        },
        {
          id: 'asset-versions',
          heading: '2. Standalone 1.2.0.1073 vs Steam 1.2.0.1096 text glitches',
          paragraphs: [
            'PvZ-Portable ships zero PopCap or EA artwork, audio, or fonts. You supply main.pak and the properties/ folder from a legally purchased copy of Plants vs. Zombies: Game of the Year Edition (Steam or EA).',
            'Gameplay mechanics are identical across official GOTY releases, yet text keys drifted slightly after PopCap’s standalone English 1.2.0.1073 release. If you use Steam GOTY 1.2.0.1096, DE/ES/FR/IT 1.2.0.1093, or Chinese 1.1.0.1056 without generating overrides, four cosmetic bugs show up:',
          ],
          table: {
            headers: ['Cosmetic issue', 'Why it happens on non-1.2.0.1073 EN assets'],
            rows: [
              ['Missing Almanac blue intro text', '1.2.0.1096 split [XXX_DESCRIPTION] into [XXX_DESCRIPTION_HEADER]'],
              ['Blank Restart button label', '[RESTART_LEVEL] was renamed to [RESTART_LEVEL_BUTTON]'],
              ['Unseen zombie shows “???”', '[NOT_ENCOUNTERED_YET] changed to “???”; old text moved to _DESCRIPTION'],
              ['Crazy Dave sell price looks 10x too low', '1.2.0.1073 appends a literal 0 after {SELL_PRICE}; 1.2.0.1096 dropped it'],
            ],
          },
          afterParagraphs: [
            'Run the repository’s override generator once against your main.pak to write properties/pvz-portable.xml next to your game data: python3 scripts/make-compat-overrides.py "/path/to/main.pak" (pass -o for a custom path or --force to overwrite).',
          ],
        },
        {
          id: 'platforms-and-033',
          heading: '3. What 0.3.3 actually ships across platforms',
          paragraphs: [
            'Release 0.3.3 (December 24, 2026) adds an offline-capable PWA Web build with no CDN dependencies (PR #574), Web .dmo demo recording and playback (PR #570), adjustable/uncapped replay speed with transport controls (PRs #566 and #571), a reworked LOW_MEMORY resource lifecycle (PR #562), indexed multi-texture batching in GLRenderer with fragment-shader FilterEffect (PRs #576 and #580), and a 2 * PI pool wave phase fix (PR #579).',
            'Here are all nine downloadable assets attached to 0.3.3, alongside the real platform limits documented upstream:',
          ],
          table: {
            headers: ['Platform / asset (0.3.3)', 'Size', 'Where data goes & key caveat'],
            rows: [
              ['Windows MSVC x64 / x86 / UCRT64 (.exe)', '8.6 / 7.3 / 14.0 MiB', 'Assets beside exe; saves in %APPDATA%\\io.github.wszqkzqk\\PvZPortable\\'],
              ['Linux static / Arch (x86_64)', '10.6 / 3.1 MiB', 'Assets beside binary; saves in ~/.local/share/io.github.wszqkzqk/PvZPortable/'],
              ['macOS aarch64 (.zip)', '4.7 MiB', 'Saves in ~/Library/Application Support/io.github.wszqkzqk/PvZPortable/'],
              ['Android arm64-v8a (.apk)', '13.5 MiB', 'Android 7.0+; SAF ZIP/folder import; keeps 4:3 touch-to-mouse layout'],
              ['iOS / iPadOS arm64 (unsigned .ipa)', '4.1 MiB', 'iOS 16.4+; free Apple ID via AltStore expires in 7 days (TrollStore permanent)'],
              ['WebAssembly (.zip) / hosted player', '2.7 MiB', 'IndexedDB saves; self-host over HTTP/localhost (file:// blocked); PWA shell'],
              ['Nintendo Switch (source build only)', 'Not in 0.2.5–0.3.3', 'CMake NINTENDO_SWITCH builds .nro; hardware works, Kenji-NX crashes'],
            ],
          },
          afterParagraphs: [
            'Two other platform footnotes from the README: Haiku runs partially without music, and big-endian support is coded into the design yet untested on physical hardware. The restored hidden Limbo Page opens if you click or tap any blank space five times quickly on the Mini-Games, Puzzle, or Survival screen.',
          ],
        },
        {
          id: 'saves-and-flags',
          heading: '4. Portable .v4 saves, YAML tools, and build flags',
          paragraphs: [
            'Global profiles (users.dat, user1.dat) stay directly compatible with PC GOTY across all platforms, while fixing the Year 2038 timestamp overflow. Mid-level “Save and Exit” files switched from the original game’s fragile raw C++ struct dumps (.dat) to a structured TLV format (.v4) that moves freely between Windows, Linux, macOS, Android, iOS, Web, and 32/64-bit CPUs. Old .dat mid-level saves still load as a fallback and auto-migrate to .v4.',
            'Do not copy cache64/ or cache32/ between machines; those store native-layout startup caches and rebuild automatically if mismatched. To inspect or edit saves from a terminal (requires PyYAML), scripts/pvzp-v4-converter.py (info/export/import for game1_13.v4) ships with 0.3.3; scripts/pvzp-user-converter.py (info/set/export/import for user1.dat) was added on main after 0.3.3 (PR #535, HEAD 46d936bb8784) and is not in the 0.3.3 tag. Back up your file before importing edits.',
            'If you compile from source with CMake and Ninja, note five switches: PVZ_DEBUG (OFF in Release, ON in Debug; cheat/debug keys), DO_FIX_BUGS (OFF, enables seven optional fixes such as Bungee sun duplication in I, Zombie and mind-controlled Gargantuar/Jalapeno/Squash targeting), LOW_MEMORY (OFF, skips resource pre-caching), CONSOLE (OFF in Release, ON in Debug), and BUILD_STATIC (OFF). Open items #280 (keyboard/script control), #585 (controller support), PR #582 (OPFS caching on Web), and PR #509 (HarmonyOS port) show where community requests stand right now.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/pvz-portable/', label: 'View PvZ-Portable catalog entry' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & handheld game ports guide' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'PvZ-Portable 0.3.3 实操指南',
      title: 'PvZ-Portable 0.3.3 指南：版本修复、Mod 边界与 .v4 存档',
      description: '基于 2026-12-24 发布的 PvZ-Portable 0.3.3（LGPL-3.0-or-later）核对：Steam 1.2.0.1096 四处文字错位修复、拒收 Mod 加载器、9 个包体及跨端 .v4 存档。',
      eyebrow: '实战指南',
      h1: 'PvZ-Portable 0.3.3 指南：GOTY 版本兼容、Mod 边界与跨端存档',
      lead: '把自己的《植物大战僵尸》资源塞进 PvZ-Portable 0.3.3（2026 年 12 月 24 日发布）之前，先看清三条省时间的事实。第一，它默认按独立版 PopCap 英文 GOTY 1.2.0.1073 测试，Steam 1.2.0.1096 和中文版 1.1.0.1056 玩法完全一致，但会有四处小文字错位，跑一遍 make-compat-overrides.py 就修好。第二，项目明确不做 Mod 加载器和宽屏改版（Issue #184 被作者直接回了一句“No. Read README.md.”）。第三，README 和 CMakeLists.txt 虽提到 Switch，但 0.2.5 到 0.3.3 的 Release 都没挂 Switch 的 .nro 包，真要用得自己编译。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版 GOTY 资源，未做实机通关测试。',
      scopeText: '下文所有包体大小、PR 编号、文本差异和脚本命令均核对自 wszqkzqk/PvZ-Portable 0.3.3（HEAD 46d936bb8784，LGPL-3.0-or-later），核查日期 2026-12-26。',
      figures: {
        overview: {
          src: '/guides/pvz-portable-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '四卡片概览 PvZ-Portable 0.3.3：净室 C++20 与拒收 Mod 边界、GOTY 资源覆盖修复、9 个已发布平台包（无 Switch .nro）、.v4 跨端存档与已知限制。',
          caption: '核对自 wszqkzqk/PvZ-Portable 0.3.3 与 HEAD 46d936bb8784，核查日期 2026-12-26。',
        },
      },
      sections: [
        {
          id: 'scope-and-mods',
          heading: '1. 净室重写架构，以及为啥“pvz portable mods”要踩空',
          paragraphs: [
            'PvZ-Portable 是基于 SDL3（>= 3.2.12）、OpenGL ES 2.0（可回退桌面 OpenGL 2.1+）、SDL3_mixer 和 libopenmpt（原声 .mo3 音乐）的 C++20 重写工程。源码采用 LGPL-3.0-or-later（根目录同时附 LICENSE 和 GPL-3.0 COPYING），包含经社区重构的 PopCap SexyAppFramework 源码。',
            '作者特意标明这是“净室重写”：逻辑参考植物大战僵尸吧、PvZ Wiki 和 PvZ Tools 等公开资料，拒收直接逆向原版二进制得来的代码。',
            '如果你搜的是“pvz portable mods”，先死心也省事：Issue #184（Widescreen & Mod Support）被作者 wszqkzqk 直接关单，留言只有一句话：“No. Read README.md.”。它保留经典 4:3 逻辑（窗口可自由缩放），不带 Mod 加载器；连修复原版 1.2.0.1073 奇特 bug 的开关 DO_FIX_BUGS 默认都是 OFF，只有自己编译时打开才会生效。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'pvz-portable',
              note: '0.3.3 发布于 2026-12-24（HEAD 46d936bb8784，1,059 星）。仓库目前只剩 7 个开放项（2 条 Issue #280/#585 + 5 个 PR）。',
            },
          ],
        },
        {
          id: 'asset-versions',
          heading: '2. Steam 1.2.0.1096 与中文版的四处文字差异怎么修',
          paragraphs: [
            '仓库不含任何 PopCap 或 EA 的图片、音频和字体。启动前必须自备正版《植物大战僵尸：年度版》（Steam 或 EA）里的 main.pak 和 properties/ 目录。',
            '游戏机制在各官方年度版里完全一样，只是不同版本改过几条 XML 文本键名。如果拿 Steam 1.2.0.1096、德西法意 1.2.0.1093 或中文版 1.1.0.1056 直接跑，会碰到四处纯显示层小瑕疵：',
          ],
          table: {
            headers: ['显示异常', '非 1.2.0.1073 英文版原因'],
            rows: [
              ['图鉴蓝色简介段消失', '1.2.0.1096 把 [XXX_DESCRIPTION] 拆成了 [XXX_DESCRIPTION_HEADER]'],
              ['重开按钮文字空白', '[RESTART_LEVEL] 改名成了 [RESTART_LEVEL_BUTTON]'],
              ['未遭遇僵尸显示 “???”', '[NOT_ENCOUNTERED_YET] 改成 “???”，原文移进 _DESCRIPTION'],
              ['戴夫卖植物价少一个零', '1.2.0.1073 引擎传 price/10 并在文案末尾补 0；1.2.0.1096 删了末尾 0'],
            ],
          },
          afterParagraphs: [
            '修法很省事：跑一遍仓库自带脚本 python3 scripts/make-compat-overrides.py "/你的路径/main.pak"，它会在 properties/ 里生成 pvz-portable.xml 兼容覆盖文件（要指定路径加 -o，覆盖旧文件加 --force）。',
          ],
        },
        {
          id: 'platforms-and-033',
          heading: '3. 0.3.3 更新了什么，9 个官方包覆盖哪些平台',
          paragraphs: [
            '2026-12-24 刚发的 0.3.3 改动很实在：网页版变成不依赖外部 CDN 的离线 PWA（PR #574）、网页端支持 .dmo 录像录制与回放（PR #570）、录像回放可调速甚至不限速（PR #566/#571）、重写 LOW_MEMORY 资源回收（PR #562）、GLRenderer 改为带索引的多纹理合批并把 FilterEffect 放到片元着色器（PR #576/#580），还修回了泳池波浪 2 * PI 相位（PR #579）。',
            '下表列出 0.3.3 实际挂出的全部 9 个资产及各自的数据目录和限制：',
          ],
          table: {
            headers: ['平台 / 0.3.3 资产', '体积', '数据路径与注意事项'],
            rows: [
              ['Windows MSVC x64 / x86 / UCRT64 (.exe)', '8.6 / 7.3 / 14.0 MiB', '资源放 exe 同目录；存档在 %APPDATA%\\io.github.wszqkzqk\\PvZPortable\\'],
              ['Linux 静态包 / Arch (x86_64)', '10.6 / 3.1 MiB', '资源放程序旁；存档在 ~/.local/share/io.github.wszqkzqk/PvZPortable/'],
              ['macOS aarch64 (.zip)', '4.7 MiB', '存档在 ~/Library/Application Support/io.github.wszqkzqk/PvZPortable/'],
              ['Android arm64-v8a (.apk)', '13.5 MiB', 'Android 7.0+；走 SAF 导入 ZIP/目录，保留 4:3 触控模拟鼠标'],
              ['iOS / iPadOS arm64 (未签名 .ipa)', '4.1 MiB', 'iOS 16.4+；免费 Apple ID + AltStore 7 天过期，TrollStore 永久'],
              ['WebAssembly (.zip) / 在线页', '2.7 MiB', 'IndexedDB 存进度；自托管须走 HTTP/localhost，不能直接双击 file://'],
              ['Nintendo Switch（仅源码）', '0.2.5–0.3.3 无包', 'CMake 可编 .nro；实机可跑，Kenji-NX 模拟器启动崩溃'],
            ],
          },
          afterParagraphs: [
            'README 还坦白了两个边缘平台短板：Haiku 系统能跑但没音乐；大端架构按设计兼容但没在真机上测过。项目恢复了原版隐藏的“混乱页（Limbo Page）”入口：在小游戏、解谜或生存模式选关界面空白处连点五下就能进。',
          ],
        },
        {
          id: 'saves-and-flags',
          heading: '4. 跨平台 .v4 存档、YAML 工具和编译开关',
          paragraphs: [
            '全局档案（users.dat、user1.dat）与原版 PC 年度版直接互通，同时修掉了 2038 年时间戳溢出。关卡中途“保存并退出”的存档则从原版脆弱的 C++ 原始内存结构（.dat）换成了带 TLV 标签的 .v4 格式，可在 Windows、Linux、macOS、Android、iOS、网页和 32/64 位架构之间随意搬家。旧 .dat 关卡存档仍可作为兼容回退读取，并会自动迁成 .v4。',
            '别把 cache64/ 或 cache32/ 拷去另一台设备：那是本机内存布局缓存，对不上时程序会自动重建。想在终端查看或修改存档（需安装 PyYAML），0.3.3 自带 scripts/pvzp-v4-converter.py（查/导/导回 game1_13.v4）；scripts/pvzp-user-converter.py（查/改/导/导回 user1.dat）是 0.3.3 之后通过 PR #535 合进 main（HEAD 46d936bb8784）的，0.3.3 源码包里没有。写回前记得先备份原文件。',
            '自己用 CMake + Ninja 编译时，五个常用选项在 Release 构建下默认全是 OFF（PVZ_DEBUG 和 CONSOLE 在 Debug 构建下默认 ON）：PVZ_DEBUG（调试与作弊键）、DO_FIX_BUGS（可选的 7 项原版 bug 修复，含蹦极僵尸“我是僵尸”多掉阳光、魅惑巨人/辣椒/窝瓜目标修正等）、LOW_MEMORY（关掉资源预缓存）、CONSOLE 与 BUILD_STATIC。社区目前还在讨论键盘脚本控制（#280）、手柄支持（#585）、网页 OPFS 缓存（PR #582）以及鸿蒙移植（PR #509）。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/pvz-portable/', label: '查看 PvZ-Portable 收录条目' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与掌机开源移植指南' },
        { href: '/zh/categories/games/', label: '浏览全部游戏条目' },
      ],
    },
  },
};
