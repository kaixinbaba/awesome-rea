// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const openYammGuide = {
  slug: 'guides/openyamm-guide/',
  category: 'games',
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  author: 'Jeff Xun',
  featuredProjects: ['openyamm'],
  searchTerms: 'openyamm open yamm might and magic 6 7 8 9 android macos ios download github releases maw world of xeen savegame compatible 1.5 2.0 3.29 魔法门 重实现 安卓 存档 兼容',
  locales: {
    en: {
      link: 'OpenYAMM Might & Magic guide',
      title: 'OpenYAMM Guide: v3.29, Android, Saves, MAW & Xeen',
      description: 'Checked on OpenYAMM v3.29 (2026-12-22): 6 worlds, Android/macOS builds, SaveVersion 239 compatibility, MAW & Xeen, and content-pack rights.',
      eyebrow: 'Project Guide',
      h1: 'OpenYAMM guide: v3.29, Android, savegames, MAW, and Xeen',
      lead: 'Our catalog card for OpenYAMM still carries a snapshot from October 17, 2026, back when tag 1.5 covered Might and Magic VI to VIII on Windows, Linux, and Android. Two months later, the project sits at v3.29 with six worlds, macOS builds, co-op play, and content mods. Below are the straight answers to what readers keep searching for: downloads, save compatibility, MAW, World of Xeen, and the content-pack rights question.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Verify your own game rights. No playtest claimed.',
      scopeText: 'Every version number, file name, save format detail, and limitation below comes from pjasicek/openyamm public docs, release notes, and source headers at commit cc85205 (checked December 23, 2026). We do not host or link third-party game asset downloads.',
      figures: {
        overview: {
          src: '/guides/openyamm-overview-en.svg',
          width: 920,
          height: 432,
          alt: 'Four-panel snapshot of OpenYAMM v3.29 covering version milestones from 1.5 to v3.29, platform packages and Apple limits, SaveVersion 239 savegame rules with MAW and Xeen, and the GPL versus content-pack rights boundary.',
          caption: 'Checked against pjasicek/openyamm v3.29 (commit cc85205) on December 23, 2026. Check GitHub Releases for newer tags before installing.',
        },
      },
      sections: [
        {
          id: 'versions-worlds',
          heading: '1. From 1.5 to v3.29: six worlds in one engine',
          paragraphs: [
            'People still search “openyamm 1.5” and “openyamm 2.0” because older posts point there. The pace of releases is fast, so it helps to pin down the three tags that changed the project most.',
            'Tag 1.5 (October 17, 2026) is what our catalog card originally tracked: Enroth (MM6), Antagarich (MM7), and Jadame (MM8) playable with HD art and continent travel. Tag v2.0 (November 12, 2026) added Might and Magic IX as Chedian, a fourth continent, along with battle orders, playthrough statistics (F1), eight interface languages, and five dubbed voice packs. Tag v3.0 (November 22, 2026) brought World of Xeen (alpha), listen-server co-op multiplayer with a public lobby, shared party pouches, and a 1x to 4x speed toggle.',
            'By v3.29 (December 22, 2026), six worlds live on the shared C++20, SDL3, and bgfx engine: MM6 to MM8 (playable with travel between continents), MM9 (Chedian, still seeing regular fixes, including 166 player reports addressed in v3.26), World of Xeen in alpha (82 rebuilt maps for MM4 and MM5, English text only for now), and Hesper, a Kreegan hive planet reached after finishing MM6, MM7, or MM8 via Town Portal’s Web of Worlds (two outdoor regions and 14 dungeons).',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openyamm',
              note: 'Catalog entry still shows our 2026-10-17 snapshot (MM6 to MM8 on Win/Linux/Android). Upstream reached v3.29 on 2026-12-22 with six worlds, macOS DMG builds, co-op, and mod format 2.',
            },
          ],
        },
        {
          id: 'downloads-platforms',
          heading: '2. Downloads for Windows, Linux, Android, macOS, and iOS',
          paragraphs: [
            'Every GitHub release attaches thin packages plus matching .sha256 files. OpenYAMM builds its executables from CI and keeps player saves beside the app on desktop (except macOS, which moves data to Application Support). Check the .sha256 file before running an unsigned build, and read Section 5 first regarding the content-pack rights boundary.',
          ],
          table: {
            headers: ['Platform', 'Release asset (v3.29)', 'Key notes & known limits'],
            rows: [
              ['Windows x64', 'OpenYAMM-3.29-windows-x64.zip', 'Unsigned; SmartScreen warns. Saves and settings stay in the extracted folder.'],
              ['Linux x64', 'OpenYAMM-3.29-linux-x64.tar.gz', 'Static libstdc++; needs glibc 2.35+ (Ubuntu 22.04 / Debian 12 / Fedora 36) and libcurl.'],
              ['macOS arm64', 'OpenYAMM-3.29-macos-arm64.dmg', 'Apple Silicon, macOS 14+, Metal. Ad hoc signed, not notarized; no Intel build, no Retina scaling yet.'],
              ['Android arm64', 'OpenYAMM-3.29-android-arm64.apk', 'Touch controls + gamepad support on Odin/Retroid (v3.25+). v3.29 fixes startup after updating from 3.27.'],
              ['iOS / iPadOS', 'Source build only (no release IPA)', 'docs/BUILDING-APPLE.md targets arm64 and iOS 26.0; no updater (libcurl) and no notch safe-area handling.'],
            ],
          },
          afterParagraphs: [
            'On macOS, drag the app to Applications and clear quarantine once with xattr -dr com.apple.quarantine /Applications/OpenYAMM.app, or allow it under System Settings > Privacy & Security. The first launch installs into ~/Library/Application Support/OpenYAMM. On Android, user files live under Android/data/org.openyamm.android/files (moved there on December 10, 2026). Note that the Map Studio editor (openyamm-studio) is not adapted for macOS.',
            'iOS readers sometimes ask why there is no IPA in Releases. engine/update/HttpTransport.cpp relies on libcurl, which iOS apps cannot load, so the self-updater and first-start content download stay hidden on iPhone and iPad. Running it on iOS means building on a Mac with Xcode and copying the Android-profile asset packs (docs/BUILDING-APPLE.md cites about 3.2 GB from a local cook) into Documents/assets.',
          ],
        },
        {
          id: 'savegames',
          heading: '3. Are original Might and Magic saves compatible?',
          paragraphs: [
            'Short answer: no. OpenYAMM cannot load saves from vanilla Might and Magic VI, VII, or VIII, nor from the MMMerge mod.',
            'Open game/maps/SaveGame.h and SaveGame.cpp and you see a custom binary format currently at SaveVersion = 239. It stores fields the original games never had: ruleset selection, contentMods bindings, randomRootSeed, mawState, playthroughId, and optional playthrough timelines. There is no vanilla save converter under tools/ or game/. When the README mentions importing saves from the Load screen, it means importing saves from another OpenYAMM installation folder.',
            'Across OpenYAMM updates, map rebuilds are handled carefully. Since SaveVersion 162, every visited map stores a 64-bit mapLayoutIdentity hash. If an update changes geometry, doors, or event slots on that map, the game resets that map’s layout state so your party does not walk through a shut gate into a void. Since v3.13 (December 9, 2026), outdoor maps that only append new buildings keep their old state intact, and resets carry over automap exploration and killed monsters. Starting in v3.29, saves can also continue onto a newer mod release when the mod author declares support; the game asks first and backs up the old save.',
          ],
        },
        {
          id: 'maw-xeen-modes',
          heading: '4. MAW ruleset, World of Xeen, and co-op',
          paragraphs: [
            'The “openyamm maw” query asks whether you need to install the separate Maw-Mod-MMMerge package. You do not. OpenYAMM ships MAW as a built-in ruleset option alongside Standard (MMMerge), chosen when starting a new game and locked to that save. Its formulas are synced to Maw-Mod-MMMerge commit 3c6c990f (December 12, 2026), with intentional bug fixes logged openly in docs/maw/DEVIATIONS.md: separating Easy and Normal difficulties, lifting the 32-bit experience clamp to 64-bit, and fixing duplicate map-level keys. Missing the MAW package prevents a MAW save from loading.',
            'World of Xeen (alpha) rebuilds Might and Magic IV and V (Clouds and Darkside) across 82 maps using the notes of the original MM4/MM5 songs rendered via FluidSynth and MuseScore General SoundFont. Start from the “Xeen (alpha)” card or travel there by Dimension Door. Texts remain English-only for now. Under MAW, Xeen gets its own level bank and counts toward the Supreme threshold (any four of the five worlds).',
            'You can also pick a party of up to six heroes (added in v3.26) or a Solo run (talents currently exist only in MAW solo mode), plus optional adventure scenarios (Original, Rise of Baa, Mandate of the Hive) and Doomfall sliders. Friendly fire sits under Settings > Rules > Friendly fire: on by default in Standard, off by default in MAW (SaveVersion 230). Co-op runs as a listen server where each player brings one hero to the host’s world, with matching ruleset and mutator choices required.',
          ],
        },
        {
          id: 'mods-rights',
          heading: '5. Content mods and the 12.4 GB rights boundary',
          paragraphs: [
            'For custom files, put loose overrides under mods/engine/ or mods/worlds/<world>/ inside your OpenYAMM data folder rather than editing the downloaded packs (the updater overwrites modified packs unless you set keep_modified_packs=on). Full content mods use format 2 (api: "1.1" in v3.29) and can add maps, quests, bosses, item sets, and endings via the in-game Mods menu.',
            'Stop and read COPYRIGHT before clicking download. OpenYAMM’s own C++ code, scripts, and docs are licensed under GPL-3.0-or-later. The same COPYRIGHT file explicitly states that original Might and Magic assets, converted scripts, and upscaled or restored artwork are not covered by the GPL license and require rights from their respective owners.',
            'Here is the practical difference from engines like MeitouClient (which reads a local Steam or GOG install) or redalert2-recomp (which reads a local Steam or EA App install). Per packaging/RELEASE.md and the v3.29 release notes, OpenYAMM’s small GitHub release packages automatically download packed game content on first launch (about 12.4 GB on desktop and 7.1 GB on Android, up from 9 / 5.3 GB in v2.0 and 10.5 / 6.1 GB in v3.0), and runtime assets are committed directly in Git. We do not link to the project’s external content server and cannot give legal advice. Make sure you own legitimate copies of the games and check copyright rules in your jurisdiction before downloading any prepackaged content.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/openyamm/', label: 'OpenYAMM catalog record' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & Steam Deck game ports guide' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
      ],
    },
    'zh-CN': {
      link: 'OpenYAMM（魔法门 6–9）指南',
      title: 'OpenYAMM 指南：v3.29、安卓、存档兼容、MAW 与 Xeen',
      description: '核对 pjasicek/openyamm v3.29（2026-12-22）：六世界进度、安卓与苹果包、SaveVersion 239 存档不互通说明、MAW 与 Xeen 玩法及内容包版权边界。',
      eyebrow: '项目指南',
      h1: 'OpenYAMM 指南：v3.29、安卓、存档兼容、MAW 与 Xeen',
      lead: '本站对 OpenYAMM 的收录卡还停在 2026 年 10 月 17 日的 1.5 版快照（当时只覆盖魔法门 6–8 和 Win/Linux/Android）。两个月过去，上游已经更新到 v3.29，塞进了六个世界、苹果端、合作联机和模组系统。这篇文章直接回答搜索里最常问的五件事：各个版本差在哪、各平台怎么下、原版存档能不能导、MAW 与 Xeen 怎么玩，以及它那个首启 12.4 GB 内容包的版权边界。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '请自行核实原版版权归属，未做实机游玩测试。',
      scopeText: '以下版本号、文件名、存档结构与已知限制均来自 pjasicek/openyamm 公开文档、发行说明和源码头文件 commit cc85205（2026-12-23 核对）。本站不提供任何游戏资产包下载链接。',
      figures: {
        overview: {
          src: '/guides/openyamm-overview-zh.svg',
          width: 920,
          height: 432,
          alt: 'OpenYAMM v3.29 四格速查图，包括从 1.5 到 v3.29 的版本演进与六世界、全平台安装包与苹果端限制、SaveVersion 239 存档与 MAW/Xeen 规则、GPL 代码与 12.4 GB 内容包版权边界。',
          caption: '依据 2026-12-23 核对的 pjasicek/openyamm v3.29（commit cc85205）整理；安装前请在 GitHub 发布页确认最新标签。',
        },
      },
      sections: [
        {
          id: 'versions-worlds',
          heading: '1. 从 1.5 到 v3.29：一个引擎装下六个世界',
          paragraphs: [
            '老帖子里常见“openyamm 1.5”和“openyamm 2.0”，但这个仓库几乎隔一两天就发新版，先捋清三个节点就不会看花眼。',
            '1.5（2026-10-17）就是我们旧收录卡对应的那版：主打魔法门 6–8（Enroth、Antagarich、Jadame）高清化与跨大陆通行。v2.0（2026-11-12）把魔法门 9 做成第四块大陆 Chedian，并加了战斗指令（Battle orders）、F1 通关统计、8 种界面语言（含简体中文）和 5 种配音。v3.0（2026-11-22）又加入了 World of Xeen（alpha）、房主建服（listen server）合作联机（支持局域网发现与公开大厅）、队伍共享药水与任务袋，以及 1x–4x 游戏速度切换键。',
            '到了 2026-12-22 发布的 v3.29，同一套 C++20 / SDL3 / bgfx 引擎里已经放了六个世界：魔法门 6–8（可跨大陆旅行）、魔法门 9（持续修复中，光 v3.26 就处理了 166 条玩家反馈）、World of Xeen（alpha，重做魔法门 4 和 5 共 82 张地图，目前文本仅英文），以及 Hesper（打通 6/7/8 任一主线后经城镇传送门进入，含 2 张室外地图与 14 个地牢）。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openyamm',
              note: '站内收录卡仍为 2026-10-17 快照（魔法门 6–8，Win/Linux/Android）。上游已在 2026-12-22 推进至 v3.29，新增 MM9、World of Xeen、macOS DMG、联机与 Mod 格式 2。',
            },
          ],
        },
        {
          id: 'downloads-platforms',
          heading: '2. Windows、Linux、安卓、macOS 和 iOS 各自怎么装',
          paragraphs: [
            'GitHub Release 里每次都会放出几十 MB 的轻量安装包和配套 .sha256 校验文件。桌面版（除 macOS 外）把存档和设置留在解压目录旁；运行未签名包前，建议先核对一遍哈希，并先看第 5 节关于首启内容包的版权边界说明。',
          ],
          table: {
            headers: ['平台', 'v3.29 发布包', '关键要求与已知限制'],
            rows: [
              ['Windows x64', 'OpenYAMM-3.29-windows-x64.zip', '未签名，SmartScreen 会拦截提示；存档与 settings.ini 就在解压目录。'],
              ['Linux x64', 'OpenYAMM-3.29-linux-x64.tar.gz', '静态链接 libstdc++，仅需 glibc 2.35+（如 Ubuntu 22.04 / Debian 12）与 libcurl。'],
              ['macOS arm64', 'OpenYAMM-3.29-macos-arm64.dmg', '仅 Apple Silicon，macOS 14+，Metal 渲染；无 Intel 包，未公证，暂不支持 Retina 高分屏渲染。'],
              ['Android arm64', 'OpenYAMM-3.29-android-arm64.apk', '带触控操作，v3.25 起支持 Odin/Retroid 掌机手柄；v3.29 修复从 3.27 升级后无法启动的问题。'],
              ['iOS / iPadOS', '无官方包（仅源码文档）', 'docs/BUILDING-APPLE.md 目标 iOS 26.0；因不能加载 libcurl 无自更新器，未做刘海屏安全区适配。'],
            ],
          },
          afterParagraphs: [
            'Mac 玩家把 App 拖进“应用程序”后，因为没有 Apple 公证，需要执行一次 xattr -dr com.apple.quarantine /Applications/OpenYAMM.app，或者在“系统设置 → 隐私与安全性”里点“仍要打开”。首次启动会把安装数据放到 ~/Library/Application Support/OpenYAMM；另外地图编辑器 openyamm-studio 还没适配 macOS。安卓端的数据目录自 2026-12-10 起放在 Android/data/org.openyamm.android/files。',
            '很多人问为什么 Release 里没有 iPhone 用的 IPA：更新模块 engine/update/HttpTransport.cpp 依赖 libcurl，iOS 不允许应用直接这么加载，所以首启拉包和游戏内更新在 iOS 上都被隐藏了。真想在 iPad/iPhone 上跑，只能用 Mac 配 Xcode 自己交叉编译，再把本地打包的 Android 纹理规格的内容包（文档记录约 3.2 GB）手工拷进 Documents/assets。',
          ],
        },
        {
          id: 'savegames',
          heading: '3. 原版魔法门 6–8 或 MMMerge 的存档能用吗？',
          paragraphs: [
            '直接说答案：不能。',
            '翻开仓库里的 game/maps/SaveGame.h 和 SaveGame.cpp，就能看到它用的是自研二进制存档格式，当前已经演进到 SaveVersion = 239。里面塞进了 ruleset、contentMods、randomRootSeed、mawState、playthroughId 和游玩时间线等大量原版根本不存在的字段；tools/ 和 game/ 里也没有任何原版存档转换工具。README 里说读档界面能“导入存档”，指的是从另一份 OpenYAMM 安装目录搬存档过来，别指望把老游戏里的 .sav 丢进去接着玩。',
            '至于 OpenYAMM 自己跨版本升级，作者做得比较细。SaveVersion 162 起每张地图都会算一个 64 位 mapLayoutIdentity 哈希。升级后如果某张图改了几何结构或门的位置，引擎会重置该图状态，免得出现推开空气门掉进虚空的坏档；从 v3.13（2026-12-09）起，室外地图只要只是在末尾追加新建筑，就能保留原状态；哪怕触发重置，也会尽量保留已探明的小地图和击杀记录。v3.29 起如果 Mod 作者声明兼容，升级 Mod 后存档也能确认并备份后继续读取。',
          ],
        },
        {
          id: 'maw-xeen-modes',
          heading: '4. MAW 规则集、World of Xeen 和合作联机怎么选',
          paragraphs: [
            '搜“openyamm maw”的人多半以为还得另外去装 Maw-Mod-MMMerge。不用，MAW 已经被做成了开新档时的内置规则选项，与 Standard（标准 MMMerge 规则）并列，选中后会锁死在该存档里。它的公式同步到了 Maw-Mod-MMMerge 的 3c6c990f（2026-12-12），同时作者在 docs/maw/DEVIATIONS.md 里坦白列出了蓄意修复的差异，比如把原本落在同一难度档、效果完全相同的 Easy 和 Normal 拆开、把经验上限从 32 位提到 64 位。缺少 MAW 数据包时，MAW 存档会拒绝加载。',
            'World of Xeen（alpha）在 82 张新地图上重做了魔法门 4 和 5，配乐是用原版 .m 曲谱通过 FluidSynth 和 MuseScore General 音源重新渲染的。开局点“Xeen (alpha)”卡片或用次元门都能过去，但目前文本只有英文。MAW 规则也已支持 Xeen，五个世界打通任意四个就能满足 Supreme 门槛。',
            '队伍规模在 v3.26 扩展到了最多 6 人；也支持单人 Solo 挑战（但独立天赋树目前只在 MAW 单人模式下实装）。新开局还能勾冒险剧本（Original、Rise of Baa、Mandate of the Hive）和 Doomfall 难度滑条。友军伤害开关在“设置 → 规则 → Friendly fire”，Standard 默认开、MAW 默认关（SaveVersion 230）。联机采用房主建服（listen server）模式，每人带一个角色进入房主世界，前提是规则集和调整项必须一致。',
          ],
        },
        {
          id: 'mods-rights',
          heading: '5. 模组放哪里，以及首启 12.4 GB 内容包的版权边界',
          paragraphs: [
            '想自己改数据表或脚本，把文件按挂载路径放进数据目录的 mods/engine/ 或 mods/worlds/<世界>/ 即可。别直接改打包好的资源包，因为自更新器启动时会校验并把改动覆盖回去（除非你在配置里开了 keep_modified_packs=on）。完整内容 Mod 已升级到格式 2（v3.29 对应 api: "1.1"），能在游戏内 Mods 界面安装和回滚。',
            '点下载前，一定要先看清仓库的 COPYRIGHT 文件。OpenYAMM 自己的 C++ 源码、构建脚本和文档采用 GPL-3.0-or-later，但同一份声明写得很直白：原版《魔法门》游戏素材、提取转换的脚本以及高清重制的美术，都不在 GPL 许可范围内，需要各自权利人的授权。',
            '这一点和 MeitouClient（读取本地 Steam/GOG 正版目录）或 redalert2-recomp（读取本地 Steam/EA App 正版目录）完全不同。按 packaging/RELEASE.md 和 v3.29 发布说明，OpenYAMM 的轻量包在首次启动时会自己联网下载打包好的游戏内容（桌面版约 12.4 GB、安卓版约 7.1 GB；v2.0 时是 9 / 5.3 GB，v3.0 时是 10.5 / 6.1 GB），运行资产也直接放在 Git 仓库里。我们不提供那个外部资源服务器的直链，也没法替你做法律判断。下载前请确认自己拥有合法的原版游戏拷贝，并留意当地版权规定。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/openyamm/', label: '查看 OpenYAMM 收录条目' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与 Steam Deck 游戏移植兼容性指南' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '静态重编译、反编译与引擎重写区别' },
      ],
    },
  },
};
