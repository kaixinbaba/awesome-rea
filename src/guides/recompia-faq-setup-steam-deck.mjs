// Bilingual long-form editorial FAQ guide. English and Chinese are written independently (not literal translations).
export const recompiaFaqGuide = {
  slug: 'guides/recompia-faq-setup-steam-deck/',
  category: 'games',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['recompia'],
  searchTerms: 'recompia safe steam deck linux android mods link play setup tutorial 3.0.0 2.0.1a 安全 教程 联机 存档',
  locales: {
    en: {
      link: 'Recompia FAQ & Steam Deck',
      title: 'Recompia FAQ: Safety, Steam Deck, Mods & Link Play',
      description: 'Answers from Dittobyte/Recompia docs as of v0.25.10: safety and telemetry, game 3.0.0 vs 2.0.1a, Steam Deck fps, Android, mods, and Link Play.',
      eyebrow: 'FAQ Guide',
      h1: 'Recompia FAQ: safety, Steam Deck, mods, and Link Play',
      lead: 'Search visitors keep landing on our Recompia card with the same handful of questions: Is it safe? Does it run on a Steam Deck or Android phone? Which mods work? Why is Link Play or co-op missing on older builds? Below are the answers checked directly against Dittobyte/Recompia v0.25.10 on December 21, 2026.',
      readTime: '6 min read',
      tocLabel: 'Jump to a question',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own copy required. No runtime audit.',
      scopeText: 'Recompia includes no game files or keys. This page summarizes upstream source documentation (guide.md, PRIVACY.md, SECURITY.md) and does not provide game assets, security audits, or hands-on gameplay testing.',
      figures: {
        checklist: {
          src: '/guides/recompia-checklist-en.svg',
          width: 920,
          height: 396,
          alt: 'Four-panel quick check covering Recompia safety and privacy, game 3.0.0 versus 2.0.1a, Steam Deck and Android support, and mods plus Link Play.',
          caption: 'Quick summary checked against Dittobyte/Recompia v0.25.10 on December 21, 2026. Check the release tag directly before updating.',
        },
      },
      sections: [
        {
          id: 'safety',
          heading: '1. Is Recompia safe, and why does Windows warn?',
          paragraphs: [
            'The only official source is the GPL-3.0 GitHub repository Dittobyte/Recompia. According to PRIVACY.md, there are no accounts, no sign-in, no analytics, and no automatic crash-report uploads. Crash reports stay as a local text file (pkp_crash.txt) unless you share them yourself.',
            'Two network features can run by default: launcher update checks at startup, and optional Community Achievements sharing. Everything else waits until you turn it on. Because the Windows executable is not commercially code-signed, Windows SmartScreen can show an unknown-publisher warning. Before clicking past it, verify the download URL starts with github.com/Dittobyte/Recompia and skip mirror sites offering pre-built game archives.',
            'Note the upstream caveat in guide.md too: the maintainer is looking for extra help, so updates can slow down at times. We inspect docs and public code metadata only; we have not run a formal malware audit on compiled releases.',
          ],
          figure: 'checklist',
        },
        {
          id: 'versions',
          heading: '2. Game 3.0.0 vs 2.0.1a, setup time, and saves',
          paragraphs: [
            'Starting with release 0.25.0, Recompia switched its main target to game version 3.0.0. Version 2.0.1a still gets limited compatibility for now, though the guide warns that new features and fixes go to 3.0.0 only and 2.0.1a support will eventually drop.',
            'Expect two slow steps on the first launch: compiling the game takes roughly 7 minutes on a typical PC, and building the shader cache takes 1 to 2 hours (you can pause and resume). Put the folder somewhere plain like C:\\Recompia instead of a OneDrive-synced folder, since sync tools and antivirus scanners can lock files mid-build.',
            'If you already play in Eden or Ryujinx, Settings has a one-button save importer that copies your save without touching the emulator folder. Existing Recompia saves are backed up before replacement, and when updating across releases your saves and shader cache stay intact.',
          ],
          cards: [
            {
              id: 'recompia',
              note: 'Catalog entry checked 2026-12-13 (GPL-3.0). Note that upstream v0.25.10 (2026-12-21) updated Link Play status relative to older 0.25.0 notes.',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '3. Steam Deck, Linux, and Android support',
          paragraphs: [
            'On Linux and SteamOS, the launcher ships as Recompia.AppImage. Add it to Steam via Settings (or Desktop Mode → Add a Non-Steam Game) with empty launch options so Game Mode launches straight into the updater and Play button. Upstream notes 16:10 screens fill edge to edge with no black bars, and cites player-reported speeds of roughly 26 to 53 fps on a Steam Deck and 55 to 75 fps on a Legion Go S. Those are community numbers, not our own benchmarks.',
            'On Android, one APK covers arm64 phones and tablets running Android 11 or newer with Vulkan 1.3. The phone builds the game code locally from your own copy with no PC step. Touch controls hide automatically when a USB or Bluetooth controller connects. In v0.25.10, Android also gained a Players screen for separate local profiles.',
          ],
        },
        {
          id: 'mods-coop',
          heading: '4. Mods, DLC, and Link Play vs Co-op',
          paragraphs: [
            'For desktop text or texture mods (and translations), open Settings > Game > Mods and select the inner folder that matches the game’s romfs layout, meaning the folder containing LD_C0_R.BIN directly. Selecting an outer wrapper folder causes pkp.log to report zero replaced files. Mods that replace shader-bearing files are not supported. On Android, file-only .pkmod packages go into Recompia/mods and work immediately; code mods require an Android build (bin/android-arm64/mod.so) inside the package.',
            'Link Play and Co-op are two separate features. Upstream guide.md says Link Play returned for game version 3.0.0 in release 0.25.6 (same-network LAN or public relay over the internet; note that the relay does not encrypt game traffic). Everyone in a session must match game versions (3.0.0 with 3.0.0, or 2.0.1a with 2.0.1a), and cross-play with the parent project pokopia-native works on 2.0.1 only. The separate World Server Co-op feature (Co-op v3) is still being reworked between releases, so check the changelog for your exact build tag before planning a session.',
          ],
          table: {
            headers: ['Question', 'Upstream status (v0.25.10)', 'What to watch'],
            rows: [
              ['Accounts or telemetry?', 'None (PRIVACY.md)', 'Launcher checks updates on start; Community Achievements can be active'],
              ['Game version?', '3.0.0 primary', '2.0.1a kept temporarily; new fixes target 3.0.0 only'],
              ['Steam Deck / Linux?', 'AppImage supported', 'Player-reported 26-53 fps on Deck; not benchmarked by us'],
              ['Android?', 'arm64 APK, Android 11+', 'Needs Vulkan 1.3; builds locally on phone'],
              ['Link Play?', 'Returned for 3.0.0 (0.25.6+)', 'Same version required; public relay traffic is unencrypted'],
              ['World Server Co-op?', 'Separate from Link Play', 'Guide marks it off pending later release; check exact tag notes'],
            ],
          },
        },
        {
          id: 'troubleshooting',
          heading: '5. Quick fixes for common setup problems',
          paragraphs: [
            'If setup stops with a file-access error, move the directory out of OneDrive or Desktop sync and let antivirus finish scanning or exclude your build folder. Open setup.log from the launcher to see the exact failing path. If a Linux or SteamOS bug pops up, upstream asks reporters to attach both pkp.log and setup.log.',
            'Remember too: if you are comparing community reports about multiplayer soft-locks or a missing Link Play tab, confirm the exact Recompia version first. Between 0.25.0 and 0.25.10, multiplayer toggles changed repeatedly, so advice from a two-week-old thread is often out of date.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/recompia/', label: 'Recompia catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/android-steam-deck-game-ports-guide/', label: 'Android & Steam Deck ports matrix' },
      ],
    },
    'zh-CN': {
      link: 'Recompia 常见问题与 Steam Deck',
      title: 'Recompia 常见问题：安全性、Steam Deck、Mod 与联机（v0.25.10）',
      description: '依据 Dittobyte/Recompia v0.25.10 一手文档解答：安不安全、3.0.0 与 2.0.1a 差异、Steam Deck 帧率、安卓、Mod 及 Link Play。',
      eyebrow: '常见问题',
      h1: 'Recompia 常见问题：安全性、Steam Deck、Mod 与联机',
      lead: '不少搜索用户点进我们的 Recompia 条目时，问的其实都是同一批事：这项目安不安全？Steam Deck 和安卓能跑吗？Mod 放哪一层？为什么老版本里没有 Link Play？下面按 Dittobyte/Recompia 在 2026-12-21 的 v0.25.10 文档逐条说清。',
      readTime: '6 分钟阅读',
      tocLabel: '跳到想看的问题',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '需自备合法拷贝，未做安全审计。',
      scopeText: 'Recompia 不包含任何游戏文件或密钥。本文只整理上游公开文档（guide.md、PRIVACY.md、SECURITY.md）中的记载，不提供游戏资产，也未对编译产物做代码安全审计或实机游玩测试。',
      figures: {
        checklist: {
          src: '/guides/recompia-checklist-zh.svg',
          width: 920,
          height: 396,
          alt: 'Recompia v0.25.10 四格速查图，涵盖安全与隐私、3.0.0 与 2.0.1a 版本、Steam Deck 与安卓、Mod 与联机。',
          caption: '基于 2026-12-21 的 Dittobyte/Recompia v0.25.10 文档整理；升级前建议再核对对应发布页说明。',
        },
      },
      sections: [
        {
          id: 'safety',
          heading: '1. Recompia 安全吗？为什么 Windows 会弹警告？',
          paragraphs: [
            '官方唯一来源是 GPL-3.0 协议的 GitHub 仓库 Dittobyte/Recompia。按仓库里的 PRIVACY.md，软件没有账号登录、没有统计遥测，也不会自动上传崩溃报告；崩溃信息只会写成你电脑上的 pkp_crash.txt，要不要发出去由你决定。',
            '默认会联网的只有两处：启动器每次打开时检查更新，以及可选的社区成就共享。其余联机功能都在你手动打开之前保持关闭。因为 Windows 安装包没有商业代码签名，SmartScreen 弹出“未知发布者”提示很常见；点运行前务必确认下载地址确实来自 github.com/Dittobyte/Recompia，别去下载站找所谓“打包好的整合版”。',
            '另外上游 guide.md 也坦白写着作者正在找协作维护者，更新节奏偶尔会放慢。本站只查公开仓库和文档，不对编译后的二进制包做恶意软件审计背书。',
          ],
          figure: 'checklist',
        },
        {
          id: 'versions',
          heading: '2. 3.0.0 和 2.0.1a 怎么选？首次构建要多久？',
          paragraphs: [
            '从 0.25.0 起，Recompia 已把主力目标切到 3.0.0。2.0.1a 目前还能凑合跑，但文档提醒后续新功能和修复只面向 3.0.0，以后会停掉 2.0.1a 支持。',
            '第一次启动有两步慢活：在电脑上编译游戏代码大约 7 分钟，生成着色器缓存则要 1 到 2 小时，好在中途可以暂停再继续。建议把目录放到 C:\\Recompia 这类简单路径里，别放 OneDrive 同步目录或桌面，否则云同步和杀毒软件扫文件时很容易把正在构建的文件锁住。',
            '原本在 Eden 或 Ryujinx 上玩的存档不用重打，设置里有一键导入，只复制、不动原模拟器文件。替换前会自动备份当前存档；升级版本时，存档和着色器缓存通常都能保留。',
          ],
          cards: [
            {
              id: 'recompia',
              note: '站内收录核对日期为 2026-12-13（GPL-3.0）；上游 v0.25.10（2026-12-21）的 Link Play 状态相比旧版 0.25.0 说明已有变化。',
            },
          ],
        },
        {
          id: 'platforms',
          heading: '3. Steam Deck、Linux 和安卓到底跑得怎么样？',
          paragraphs: [
            'Linux 和 SteamOS 直接提供 Recompia.AppImage。可以在启动器设置里点 Add to Steam，或在桌面模式添加为非 Steam 游戏，启动选项留空，这样在游戏模式点开就会先进启动器检查更新。上游记录 16:10 屏幕能铺满无黑边，玩家反馈 Steam Deck 大约 26 到 53 fps、Legion Go S 大约 55 到 75 fps。注意这些都是社区上报数字，本站没有实测。',
            '安卓端只需一个 APK，面向 Android 11 及以上、支持 Vulkan 1.3 的 arm64 手机或平板。游戏代码直接在手机本地构建，不用借电脑中转。连上 USB 或蓝牙手柄后，触控按钮会自动隐藏；v0.25.10 还给安卓端加了多玩家切换页，方便共用设备时分开存进度。',
          ],
        },
        {
          id: 'mods-coop',
          heading: '4. Mod 目录放哪一层？Link Play 和 Co-op 是一回事吗？',
          paragraphs: [
            '桌面端装文本、贴图或汉化 Mod，进 Settings > Game > Mods 时要选直接包含 LD_C0_R.BIN 的那一层目录。如果选成了外层套娃文件夹（比如 2.0.1 这一层），pkp.log 会直接提示没有替换到任何文件。涉及着色器文件的 Mod 目前不支持。安卓端把纯文件类 .pkmod 放进 Recompia/mods 即可生效；带代码的 Mod 则必须内置 bin/android-arm64/mod.so，桌面版代码包在手机上跑不了。',
            'Link Play 和 Co-op 是两套东西。按当前 guide.md，Link Play 已在 0.25.6 恢复支持 3.0.0（支持局域网或走公共中继互联网联机，但中继不加密流量）。同房玩家必须版本一致（3.0.0 对 3.0.0，2.0.1a 对 2.0.1a），与上游父项目 pokopia-native 互通则仅限 2.0.1。至于独立的 World Server Co-op，文档目前仍标注为关闭待后续回归，开黑前先核对你手头版本号的更新日志。',
          ],
          table: {
            headers: ['常见问题', '上游状态（v0.25.10）', '避坑提示'],
            rows: [
              ['有账号或遥测吗？', '无（PRIVACY.md）', '启动会检查更新；另有社区成就共享'],
              ['支持哪个游戏版本？', '主力 3.0.0', '2.0.1a 仅保留有限兼容，修复只给 3.0.0'],
              ['Steam Deck / Linux？', '原生 AppImage', '玩家上报 Deck 约 26–53 fps，本站未测'],
              ['安卓端要求？', 'arm64、Android 11+', '需支持 Vulkan 1.3，手机本地构建'],
              ['Link Play 联机？', '0.25.6 起恢复支持 3.0.0', '房内版本必须一致，中继流量未加密'],
              ['World Server Co-op？', '与 Link Play 独立', '文档标注仍关闭，看具体发布标签'],
            ],
          },
        },
        {
          id: 'troubleshooting',
          heading: '5. 报错排查先看这三处',
          paragraphs: [
            '构建中途报“文件无法打开或删除”，八成是云同步或杀毒软件插了一脚：把整个目录挪出 OneDrive，再在杀软里加白名单，然后点启动器里的 Open setup log 看停在哪个路径。Linux 或 SteamOS 出错反馈时，记得按作者要求同时带上 pkp.log 和 setup.log。',
            '另外在网上翻旧帖查联机卡死或找不到入口时，先盯一眼发帖日期和版本号。从 0.25.0 到 0.25.10 这段日子里，多人功能开关改过不止一次，两周前的经验放到今天很可能已经过时。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/recompia/', label: '查看 Recompia 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/guides/android-steam-deck-game-ports-guide/', label: '安卓与 Steam Deck 移植支持矩阵' },
      ],
    },
  },
};
