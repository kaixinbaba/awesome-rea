// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const meitouClientGuide = {
  slug: 'guides/meitouclient-kenshi-guide/',
  category: 'games',
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
  author: 'Jeff Xun',
  featuredProjects: ['meitouclient'],
  searchTerms: 'meitouclient meitou client kenshi launcher engine vulkan metal .net 11 mods re_kenshi multiplayer download 剑士 重实现 启动器 模组 联机',
  locales: {
    en: {
      link: 'MeitouClient Kenshi guide',
      title: 'MeitouClient Guide: Launcher, .NET 11, Mods & Multiplayer',
      description: 'Checked on VlcekM/MeitouClient v0.44.0 (2026-12-22): launcher vs game zips, macOS 14+ Metal vs 13 legacy, RE_Kenshi mods, protocol 89, and warnings.',
      eyebrow: 'Project Guide',
      h1: 'MeitouClient for Kenshi: launcher, mods, macOS, and safety',
      lead: 'More search visitors land on our MeitouClient page than anywhere else on the site, and most leave with the same practical questions: Is this a decompiled copy of Kenshi? Which download do I grab? Do RE_Kenshi mods still load? What about macOS and multiplayer? Our catalog card was checked back on November 2, 2026. Below is what changed by v0.44.0 (December 22, 2026).',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Kenshi copy required. No playtest claimed.',
      scopeText: 'MeitouClient ships no game assets or proprietary SDKs. Every version number, flag, and limitation below comes from VlcekM/MeitouClient public docs and release notes at commit 4434109 (checked December 22, 2026).',
      figures: {
        overview: {
          src: '/guides/meitouclient-overview-en.svg',
          width: 920,
          height: 422,
          alt: 'Four-panel overview of MeitouClient v0.44.0 covering architecture and license, launcher v1.30.0 OS builds, mod and multiplayer rules, and unsigned binary warnings.',
          caption: 'Snapshot checked against VlcekM/MeitouClient v0.44.0 and launcher-v1.30.0 on December 22, 2026. Confirm the latest tag on GitHub before updating.',
        },
      },
      sections: [
        {
          id: 'what-it-is',
          heading: '1. Reimplementation, not a decompiled download',
          paragraphs: [
            'People search “kenshi decompiled” and “kenshi recomp” and land here, so it helps to clear that up first. MeitouClient is a C# reimplementation of the Kenshi engine that reads the files from a legal Windows copy you already own (Steam or GOG, located by checking data/gamedata.base). The repository states that its readers and game logic rely on interoperability facts and do not distribute original assets, proprietary SDKs, or decompiled code.',
            'Its license is GPL-3.0-or-later, paired with LICENSE-EXCEPTION.md (a GPLv3 section 7 exception covering only optional linking against NVIDIA DLSS and Streamline runtime libraries). That exception does not extend to any other non-free library.',
            'One big drift from our older catalog snapshot: on November 2, 2026, MeitouClient targeted .NET 10. By December 22, 2026 (v0.44.0), standard builds have moved to .NET 11, with .NET 10 kept strictly for the macOS 13 Ventura legacy builds.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'meitouclient',
              note: 'Catalog entry still reflects our 2026-11-02 check (.NET 10 / early slice). Live upstream reached v0.44.0 (.NET 11) and launcher-v1.30.0 by 2026-12-22.',
            },
          ],
        },
        {
          id: 'download-platforms',
          heading: '2. Which file to download on Windows, Linux, and macOS',
          paragraphs: [
            'The repository uses two separate tag families: game releases look like v0.44.0, and launcher releases look like launcher-v1.30.0 (published December 21, 2026). The GitHub /releases/latest redirect always points to the newest launcher, never a game zip. Most players grab the launcher so it can install updates, handle mod presets, and check asset digests against GitHub SHA-256 metadata.',
            'If you are on macOS, check your OS version before clicking. Standard builds use .NET 11 and need macOS 14 or newer; on Apple Silicon they run on Metal directly without Homebrew or MoltenVK unless you pass --renderer vulkan. Users still on macOS 13 Ventura need the separate MeitouLauncherLegacy installer (.NET 10), which installs game builds under versions-legacy/.',
          ],
          table: {
            headers: ['Platform', 'Installer (launcher-v1.30.0)', 'Renderer & runtime notes'],
            rows: [
              ['Windows x64', 'MeitouLauncher-win-x64-Setup.exe', '.NET 11; Vulkan renderer; bundles DLSS/Streamline & FSR DLLs; unsigned'],
              ['Linux x64', 'MeitouLauncher-linux-x64.AppImage', '.NET 11; system Vulkan loader; upstream verified KDE + RTX 3070 Laptop'],
              ['macOS 14+ (arm64 / x64)', 'MeitouLauncher-osx-*-Setup.pkg', '.NET 11; Auto uses Vulkan if installed, else Metal on Apple Silicon; not notarized'],
              ['macOS 13 Ventura', 'MeitouLauncherLegacy-osx-*-legacy-Setup.pkg', '.NET 10 legacy channel; separate versions-legacy/ folder; not notarized'],
            ],
          },
          afterParagraphs: [
            'Windows and Linux find Steam installs automatically (including Flatpak Steam on Linux). On macOS, Kenshi has no native Steam client download, so upstream documents copying a Windows install or pulling the Windows build with SteamCMD (app ID 233860) and setting KENSHI_PATH.',
          ],
        },
        {
          id: 'mods',
          heading: '3. FCS mods, code mods, and RE_Kenshi plugins',
          paragraphs: [
            'Standard Forgotten Construction Set (.mod) mods load through the same mods.cfg and __mods.list files the original game uses. Edits made in MeitouLauncher carry back to regular Kenshi too, and the launcher flags misnamed folders when a mod folder lacks a matching <folder>.mod file.',
            'RE_Kenshi is a different story. MeitouClient reads file rebinds and sound banks declared in RE_Kenshi.json, and it ignores RE_Kenshi plugin DLLs completely. If a mod depended on a DLL plugin, it only works here when MeitouClient already ships an equivalent setting (tracked in CoveredMods) or someone ports it to the C# code-mod API. The launcher includes a toggle to hide incompatible RE_Kenshi plugins without changing your load order.',
          ],
        },
        {
          id: 'multiplayer-gaps',
          heading: '4. Multiplayer protocol 89 and what is still unfinished',
          paragraphs: [
            'MeitouClient now goes well beyond its first single-player slice, adding zone-chunked multiplayer and a GHCR Docker dedicated server image. Releases move fast and break wire compatibility regularly: v0.44.0 (December 22, 2026) requires both clients and servers to update to protocol 89. New server flags in v0.44.0 include --no-road-building (250 m buffer), --npc-redress (default 24 game hours), and Linux tuning options (--sim-threads, --pin-cores, --huge-pages). Note for server admins too: v0.43.3 writes anonymous player positions every five seconds into positions.sqlite3.',
            'Read the parity docs before expecting a 1:1 drop-in replacement. Both Faithful and Meitou UI modes share the same MyGUI in-game screens, so open fidelity gaps affect both. The original Shift+F12 level and fog editor is not reproduced 1:1; Meitou ships its own level editor under F10 > Tools, and pressing Shift+F12 in v0.44.0 shows a one-time hint pointing there. On Linux, docs/launcher.md notes testing on KDE with an RTX 3070 Laptop and leaves other distributions, AMD, and Intel GPUs untested. Several recent PRs in v0.43.0 and v0.43.1 also explicitly carry “Metal runtime untested” tags.',
          ],
        },
        {
          id: 'warnings-safety',
          heading: '5. Smart App Control, Gatekeeper, and safer defaults',
          paragraphs: [
            'None of the Windows or macOS binaries are code-signed or notarized. On Windows, issue #127 documented Windows 11 Smart App Control blocking DotRecast.Recast.dll (error 0x800711C7). Be careful here: upstream docs mention a message box telling users to turn Smart App Control off. We recommend verifying SHA256SUMS from github.com/VlcekM/MeitouClient/releases first, and never disabling Windows security features just to test an unsigned hobby build.',
            'On macOS, right-click the downloaded .pkg or .app and choose Open, or allow it inside System Settings > Privacy & Security, rather than turning off Gatekeeper globally. Remember also that Steam overlay tracking on Linux works only on X11/XWayland (or inside gamescope for combined HDR + overlay), and Launch as Kenshi on Steam is on by default in launcher settings (and can be turned off).',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/meitouclient/', label: 'MeitouClient catalog record' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
      ],
    },
    'zh-CN': {
      link: 'MeitouClient（Kenshi）使用指南',
      title: 'MeitouClient 指南：.NET 11、启动器下载、Mod 与联机协议 89',
      description: '依据 VlcekM/MeitouClient v0.44.0 与 launcher-v1.30.0（2026-12-22）一手文档整理：非反编译包、macOS 14+ Metal 与老系统 Legacy 版、RE_Kenshi 限制及安全提示。',
      eyebrow: '项目指南',
      h1: 'MeitouClient（Kenshi）指南：启动器、Mod、macOS 与安全性',
      lead: '站内搜索曝光最高的就是 MeitouClient，可跳出率也偏高。大家反复在搜那几件事：它是不是反编译版 Kenshi？下载该点哪个包？RE_Kenshi 插件还能用吗？Mac 和联机现在做到哪一步？我们的收录卡片还停在 2026 年 11 月 2 日，下面直接按 2026 年 12 月 22 日的 v0.44.0 与 launcher-v1.30.0 逐条说清。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版 Kenshi，未做实机游玩测试。',
      scopeText: 'MeitouClient 不包含任何游戏资源或闭源 SDK。下文版本号、启动参数与缺口均来自 VlcekM/MeitouClient 仓库 commit 4434109 的公开文档和发布日志（2026-12-22 核对）。',
      figures: {
        overview: {
          src: '/guides/meitouclient-overview-zh.svg',
          width: 920,
          height: 422,
          alt: 'MeitouClient v0.44.0 四格速查图，覆盖引擎与协议、launcher-v1.30.0 各平台版本、Mod 与联机协议 89，以及未签名弹窗与缺口。',
          caption: '依据 2026-12-22 的 VlcekM/MeitouClient v0.44.0 与 launcher-v1.30.0 整理；升级前请在 GitHub 发布页复核最新标签。',
        },
      },
      sections: [
        {
          id: 'what-it-is',
          heading: '1. 它是重写引擎，不是反编译整合包',
          paragraphs: [
            '不少人搜“kenshi decompiled”或“kenshi recomp”摸进来，先说结论：MeitouClient 是用 C# 重新实现的 Kenshi 引擎，运行时直接读取你自己购买的 Windows 正版安装目录（Steam 或 GOG，以 data/gamedata.base 为准）。仓库明确说明文件读取与逻辑依据互操作事实编写，不分发原游戏素材、闭源 SDK 或反编译代码。',
            '许可证是 GPL-3.0-or-later，另附 LICENSE-EXCEPTION.md：依据 GPLv3 第 7 条，仅放开与 NVIDIA DLSS / Streamline 动态库的可选链接，不影响其他闭源库。',
            '顺带纠正一下我们旧收录卡上的信息：11 月 2 日核对时它还基于 .NET 10；到了 12 月 22 日的 v0.44.0，标准版已经升到 .NET 11，.NET 10 现在只留给 macOS 13 Ventura 的 Legacy 兼容分支。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'meitouclient',
              note: '站内收录卡仍为 2026-11-02 快照（当时为 .NET 10 早期切片）。上游在 2026-12-22 已更新至 v0.44.0（.NET 11）与 launcher-v1.30.0。',
            },
          ],
        },
        {
          id: 'download-platforms',
          heading: '2. Windows、Linux、macOS 分别该下哪个包',
          paragraphs: [
            '这个仓库共用两套标签：游戏本体叫 v0.44.0，启动器叫 launcher-v1.30.0（2026-12-21 发布）。点 GitHub 的 /releases/latest 永远只会跳转到最新启动器，不会给游戏本体压缩包。普通玩家装启动器最省心，它负责下载版本、管理模组预设，并在 GitHub 提供摘要时校验 SHA-256。',
            'Mac 玩家点下载前先看一眼系统版本。标准版基于 .NET 11，要求 macOS 14 及以上，Apple Silicon 机型默认直走 Metal，不用先装 Homebrew 或 MoltenVK（除非你硬传 --renderer vulkan）。还在用 macOS 13 Ventura 的老机器，必须改下 MeitouLauncherLegacy（.NET 10），游戏会被装进独立的 versions-legacy/ 目录。',
          ],
          table: {
            headers: ['平台', '安装包（launcher-v1.30.0）', '渲染器与运行说明'],
            rows: [
              ['Windows x64', 'MeitouLauncher-win-x64-Setup.exe', '.NET 11，Vulkan，内置 DLSS/Streamline 与 FSR DLL，未签名'],
              ['Linux x64', 'MeitouLauncher-linux-x64.AppImage', '.NET 11，用系统 Vulkan；文档仅确认 KDE + RTX 3070 Laptop 实测'],
              ['macOS 14+（arm64/x64）', 'MeitouLauncher-osx-*-Setup.pkg', '.NET 11，Auto 有 Vulkan 时优先走它，否则 Apple Silicon 走 Metal，未公证'],
              ['macOS 13 Ventura', 'MeitouLauncherLegacy-osx-*-legacy-Setup.pkg', '.NET 10 旧分支，装入 versions-legacy/，未公证'],
            ],
          },
          afterParagraphs: [
            'Windows 和 Linux（含 Flatpak 版 Steam）会自动找 Steam 安装目录。macOS 版 Steam 下不到 Kenshi，上游给了两种获取方式：从 Windows 电脑整目录拷过来，或用 SteamCMD 指定 Windows 平台拉取（App ID 233860，上游提醒该方式可能受 Steam 条款与游戏 EULA 约束，仅限用于你自己拥有的正版副本），再配好环境变量 KENSHI_PATH。',
          ],
        },
        {
          id: 'mods',
          heading: '3. FCS 模组基本可用，但 RE_Kenshi DLL 插件不行',
          paragraphs: [
            '传统的 Forgotten Construction Set（.mod）模组沿用原版 mods.cfg 和 __mods.list，在启动器里排好顺序，切回原版游戏也能读到。如果某文件夹里只有 .mod 却和文件夹不同名，启动器还会直接提示改名。',
            '容易踩坑的是 RE_Kenshi。MeitouClient 支持读取 RE_Kenshi.json 里声明的文件重定向和音效库，但会直接忽略所有 RE_Kenshi 的 DLL 插件。依赖 DLL 的功能想跑起来，要么仓库已经做成了内置选项（见 CoveredMods），要么社区另外移植了 C# 代码模组。启动器自带“隐藏不兼容 RE_Kenshi 插件”的开关，隐藏后不会乱改原有加载顺序。',
          ],
        },
        {
          id: 'multiplayer-gaps',
          heading: '4. 联机升到了协议 89，但还远没做到 100% 等价',
          paragraphs: [
            '现在它早已不是单人试玩切片，仓库自带分区同步联机和 GHCR 上的 Docker 独立服镜像。代价是迭代太猛，协议经常断代：12 月 22 日的 v0.44.0 升到了联机协议 89，客户端和服务器必须一起更新。新版加了 --no-road-building（距道路 250 米内禁建）、--npc-redress（默认 24 游戏小时给被扒光的 NPC 补衣甲）和 Linux 服性能参数（--sim-threads、--pin-cores、--huge-pages）。搭私服的人留意一条：从 v0.43.3 起，独立服每 5 秒会把匿名玩家坐标写入 positions.sqlite3。',
            '缺口也摆在明面上。Faithful 和 Meitou 两套界面共用同一套游戏内 MyGUI 窗口，已列出的还原度差距两边都会撞上。原版 Shift+F12 的关卡与雾效编辑器没有 1:1 复刻，Meitou 自己的关卡编辑器放在 F10 → Tools 里；v0.44.0 起首次按 Shift+F12 会弹一次提示指过去。另外 Linux 文档明确只测过 KDE 配 RTX 3070 Laptop，别的发行版和 AMD/Intel 显卡还没验证；v0.43.0 与 v0.43.1 的多条更新甚至直接标着“Metal runtime untested”。',
          ],
        },
        {
          id: 'warnings-safety',
          heading: '5. 弹安全警告怎么办？别为了玩它硬关系统防护',
          paragraphs: [
            '项目没有付费购买 Windows 代码签名或 Apple 公证，弹窗在所难免。Windows 端 #127 曾记录 Win 11 智能应用控制拦截了未签名的 DotRecast.Recast.dll（报错 0x800711C7）。这里要特别提醒：上游代码里的弹窗提示会引导玩家关闭智能应用控制，但我们不建议为了试一个开源小项目就去关掉整机安全防护。更稳的做法是先核对 github.com/VlcekM/MeitouClient/releases 上的 SHA256SUMS，确认来源唯一且哈希一致。',
            'macOS 遇到“无法验证开发者”时，右键 .pkg 或 .app 选“打开”，或在“系统设置 → 隐私与安全性”里单独放行即可，别去全局关闭 Gatekeeper。顺带一提，Linux 下想看 Steam 覆盖层需要走 X11/XWayland（要同时开 HDR 就得套一层 gamescope）。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/meitouclient/', label: '查看 MeitouClient 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '静态重编译、反编译与引擎重写区别' },
      ],
    },
  },
};
