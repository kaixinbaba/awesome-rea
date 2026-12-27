// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const openSmashUltimateGuide = {
  slug: 'guides/opensmash-ultimate-guide/',
  category: 'games',
  datePublished: '2026-12-27',
  dateModified: '2026-12-27',
  author: 'Jeff Xun',
  featuredProjects: ['opensmash-ultimate', 'brawl'],
  searchTerms: 'opensmash opensmash-ultimate ssbu pc recompiled safe v0.6.3 v0.6.4-rc.6 13.0.5 windowsmash ssbu-recomp antivirus telemetry brawl 任天堂明星大乱斗 特别版 重编译 安全',
  locales: {
    en: {
      link: 'OpenSmash-Ultimate safety & setup',
      title: 'OpenSmash-Ultimate Guide: Safety, v0.6.3 vs rc.6 & 13.0.5',
      description: 'Checked against v0.6.3 (Dec 18) and v0.6.4-rc.6 (Dec 27): safety checks, antivirus notes, 13.0.5 rules, opt-out telemetry, and how it differs from Brawl.',
      eyebrow: 'Safety & Status',
      h1: 'OpenSmash-Ultimate guide: is it safe, v0.6.3 vs rc.6, and what 13.0.5 requires',
      lead: 'If you searched “is open smash ultimate safe” or “is opensmash good yet,” start with the right repo. Active development moved out of ssbu-recomp into OpenSmash-Ultimate/OpenSmash-Ultimate (merged with WindowSmash, GPL-3.0-or-later, 639 stars). Latest stable is v0.6.3 (December 18, 2026). Pre-release v0.6.4-rc.6 (December 27, 2026) adds a unified Windows, macOS, and Linux launcher, yet sends test data by default unless you switch it off and cannot roll back to 0.6.3.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Switch copy required. No runtime audit claimed.',
      scopeText: 'Every figure, file size, and behavior below comes from OpenSmash-Ultimate v0.6.3 (8bf99afdf689) and v0.6.4-rc.6 (b8054f629d16), ssbu-recomp (73b09238416f), and WindowSmash checked December 27, 2026. No game files, keys, firmware, or dumping steps are provided.',
      figures: {
        overview: {
          src: '/guides/opensmash-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of OpenSmash-Ultimate: repo merge history, v0.6.3 stable vs v0.6.4-rc.6 pre-release, and safety checks including SmartScreen, antivirus, and rc.6 telemetry opt-out.',
          caption: 'Key facts to check before downloading OpenSmash.exe. Snapshot checked December 27, 2026.',
        },
      },
      sections: [
        {
          id: 'repos-and-brawl',
          heading: '1. Follow the merged repo, and do not mix it up with Brawl',
          paragraphs: [
            'Old links still point at OpenSmash-Ultimate/ssbu-recomp (663 stars, last code commit October 21, 2026) or WindowSmash (481 stars, last push November 17, 2026). Both were folded into OpenSmash-Ultimate/OpenSmash-Ultimate, which carries 124 open issues (plus 43 open pull requests) and ships the current releases.',
            'Super Smash Bros. Brawl is a separate effort too. On Awesome REA, the Brawl entry tracks doldecomp/brawl, a CC0-1.0 matching decompilation of the Wii USA disc (RSBE01_02) in progress, not a ready PC port.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'opensmash-ultimate',
              note: 'Catalog entry still links to ssbu-recomp. New releases ship under OpenSmash-Ultimate/OpenSmash-Ultimate (v0.6.3 stable, v0.6.4-rc.6 pre-release).',
            },
            {
              id: 'brawl',
              note: 'Separate Wii matching decompilation (CC0-1.0, doldecomp/brawl). Primarily targets RSBE01_02. Not a native Ultimate port.',
            },
          ],
        },
        {
          id: 'safety-checks',
          heading: '2. Is OpenSmash-Ultimate safe? What the repo shows and what it does not',
          paragraphs: [
            'An unsigned 72.8 MB Windows executable (OpenSmash.exe in v0.6.3) understandably makes people pause. Based on public source, CI workflows, and release notes, the installer is a bootstrapper that downloads the project from GitHub and builds the game locally on your PC from your own legally obtained Switch copy. It does not ship commercial game assets, keys, or firmware.',
            'CI includes a dedicated “No game data” check on Linux that rejects Switch binaries (.nca, .nsp, .nsz, .xci, .nso, .nro, .arc), key files, and any file over 10 MB in every commit. The repo also documents private vulnerability reporting in SECURITY.md and publishes OpenSmash.exe.sha256 alongside SHA256SUMS on every release.',
            'What stays unverified: we do not run or virus-scan the binary, and unsigned hobby builds trigger Windows SmartScreen and macOS Gatekeeper warnings. You should never turn off Windows Defender permanently to run a game launcher. Here is how upstream actually handles security software:',
          ],
          table: {
            headers: ['Question', 'What upstream does (v0.6.3 / rc.6)', 'Sensible player habit'],
            rows: [
              ['Installer checksum', 'SHA256SUMS and OpenSmash.exe.sha256 attached to releases', 'Verify SHA-256 locally before launching OpenSmash.exe'],
              ['SmartScreen / Gatekeeper', 'Unsigned binary triggers OS publisher warnings', 'Only fetch from GitHub Releases; check the URL carefully'],
              ['Antivirus file locks', 'v0.6.3 retries around brief AV locks on generated files and tests/', 'If Smart App Control blocks the compiler, do not gut OS protection'],
              ['Disk allowance under AV', 'rc.6 requests 11 GB (up from 8 GB) if non-NTFS or AV blocks its compiler', '18 GB when both apply; ~24 GB total if game input is .nsz'],
              ['AI-authored code', 'Maintainers disclose heavy AI coding assistance in README', 'Review changes and test logs; source-only tests do not audit binaries'],
            ],
          },
          afterParagraphs: [
            'Notice that AI disclosure in the README. Much of the runtime and tooling was drafted with AI coding assistants, then directed and checked by maintainers with unit tests, compile checks, and headless runs. That lowers the barrier for contributors, though it is no substitute for an independent security audit.',
          ],
        },
        {
          id: 'stable-vs-rc6',
          heading: '3. v0.6.3 (stable) vs v0.6.4-rc.6 (pre-release): pick with eyes open',
          paragraphs: [
            'Most players who just want matches should stay on v0.6.3 (December 18, 2026). Pre-release v0.6.4-rc.6 (December 27, 2026) is labeled “TEST VERSION, NOT THE FINAL 0.6.4” for a reason: upgrading a folder to rc.6 cannot be reverted back to 0.6.3, and online rollback matches only work between two players on the exact same test build.',
          ],
          table: {
            headers: ['Item', 'v0.6.3 (stable, Dec 18)', 'v0.6.4-rc.6 (pre-release, Dec 27)'],
            rows: [
              ['OpenSmash.exe size', '72,782,527 B (72.8 MB)', '87,188,536 B (87.2 MB)'],
              ['Launcher UI', 'Same Avalonia launcher program since v0.5.0 (old UI; web fallback)', 'Redesigned unified launcher UI (Play / Mods / News / Settings)'],
              ['Windows free-space doc', 'About 60 GB (v0.6.3 docs/INSTALL.md)', 'About 8 GB (~24 GB .nsz; 5.8 GB after setup)'],
              ['Online pool', 'Normal lobby servers (EU, NA East, South America)', 'Private rooms only; Quickplay/ranked stay on 0.6.3'],
              ['Auto test telemetry', 'Not described as forced in v0.6.3 release notes', 'On by default; Turn off button + Settings > Privacy'],
              ['Rollback to 0.6.3', 'Current stable baseline', 'One-way update; cannot revert folder to 0.6.3'],
            ],
          },
          afterParagraphs: [
            'Check the rc.6 telemetry list closely before agreeing to test. Signed in or not, rc.6 automatically uploads install logs, match frame times, rollback figures, crash reports (including a few hundred bytes of memory around the crash where player names cannot be stripped), Windows Event Log crash entries from the last 7 days, GPU hang checks, and hardware specs. Maintainers strip names, emails, IPs, room codes, and game folder paths where possible, delete data after 30 days, and provide a Turn off button on first launch plus three toggles in Settings > Privacy (Send performance stats, Send crash reports, Send setup error reports).',
            'On the maintainers’ own test machines for rc.6, first setup finished in 9.5 minutes on a 6-core Windows PC (5.8 GB after), 8.8 minutes on an M4 MacBook Air with 16 GB (5.9 GB after), and 11.3 minutes on a 4-core Linux PC (8.2 GB after). One rc.6 online Windows match still logged five stalls of 0.3 to 1.1 seconds each with no known root cause yet.',
          ],
        },
        {
          id: 'version-1305-and-platforms',
          heading: '4. Why only version 13.0.5 works, plus Linux and macOS status',
          paragraphs: [
            'OpenSmash builds exactly one game revision: 13.0.5 (the final official update, which includes Kazuya and Sora in the game data). Mixing versions splits online matchmaking, so the installer, build step, game executable, and lobby server all reject anything else, including older 11.0.0 installs.',
            'You must supply legally obtained game files and console keys from your own Switch. Firmware is optional and adds system fonts for CJK text. Over an original 1.0.0 base plus the 13.0.5 update, block hashes match directly; over a merged 13.0.4 base, upstream reports 1,074,276 of 1,074,277 blocks matched in passes 1 and 2, and the last block matched via hash search. Keep the source game file where it is after setup because the runtime reads layered data from it.',
            'On platform readiness, Windows 10/11 x64 (AVX2 recommended, SSE4.2 slower) is primary. Linux (x86-64, glibc 2.35+, Vulkan or DXVK fallback) and macOS (Metal renderer, SDL3) remain experimental. Note why an OpenSmash-macos-x64.tar.gz archive appears in the releases: docs/MACOS.md explains that tools/launcher_fetch.py downloads either the arm64 or x64 launcher binary, while the compiled game itself requires Apple silicon (M1 or newer; Intel Macs cannot run it).',
          ],
        },
        {
          id: 'good-yet-summary',
          heading: '5. Quick verdict: is OpenSmash-Ultimate good yet?',
          paragraphs: [
            'For offline play on a supported Windows PC, yes, v0.6.3 already compiles the full game and 98 modules, supports Vulkan (plus Direct3D 11), runs ARCropolis mods and Skyline plugins without installing duplicate frameworks (ARCropolis, Smashline 2, lib_paramconfig, and CSK Collection are built in), auto-skips any Vulkan pipeline that previously crashed the driver compiler on the next launch (SSBU_VK_AUTO_SKIP, addressing the Kirby flaming hammer crash), and drops the Quickplay -989 post-match error.',
            'What is still rough? Online matches depend on everyone matching both version and mods, docs/UPDATES.md admits 13.0.5 matches have not been tested as thoroughly as menus and data hashes, rc.6 still has unexplained short stalls, and the project notes that a built game holds compiled game code and data strictly for your own machines, never for sharing. Also read build/play.log and install.log before attaching them to bug reports, since they can hold folder names and player handles.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/opensmash-ultimate/', label: 'View OpenSmash-Ultimate catalog entry' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo in 5 minutes' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'OpenSmash-Ultimate 安全与安装对比',
      title: 'OpenSmash-Ultimate 指南：安全性、v0.6.3 与 rc.6 区别及 13.0.5 要求',
      description: '基于 v0.6.3（12-18）与 v0.6.4-rc.6（12-27）一手核对：说明仓库合并去向、杀软与遥测边界、13.0.5 版本校验、Linux/macOS 现状及与 Brawl 的区分。',
      eyebrow: '安全与版本',
      h1: 'OpenSmash-Ultimate 指南：安全吗、v0.6.3 和 rc.6 怎么选、13.0.5 有何要求',
      lead: '搜“is open smash ultimate safe”或想知道现在值不值得折腾，第一步是别走错仓库。日常开发已从 ssbu-recomp 迁入 OpenSmash-Ultimate/OpenSmash-Ultimate（合并了 WindowSmash，GPL-3.0-or-later，639 星）。最新稳定版是 v0.6.3（2026 年 12 月 18 日）；12 月 27 日的预发布版 v0.6.4-rc.6 换上了三端统一启动器，但默认自动上报测试数据（可关闭），且升级后无法退回 0.6.3。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版拷贝，不做运行实测。',
      scopeText: '下文数据、包体大小和行为说明均核对自 OpenSmash-Ultimate v0.6.3（8bf99afdf689）、v0.6.4-rc.6（b8054f629d16）、ssbu-recomp（73b09238416f）与 WindowSmash，核查日期 2026-12-27。不提供任何游戏文件、密钥、固件或提取教程。',
      figures: {
        overview: {
          src: '/guides/opensmash-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏对照图：OpenSmash 仓库合并关系、v0.6.3 稳定版与 v0.6.4-rc.6 预发布版差别，以及下载 OpenSmash.exe 前的安全核对清单。',
          caption: '下载 OpenSmash.exe 前先把这三件事看清楚。快照核对日期：2026-12-27。',
        },
      },
      sections: [
        {
          id: 'repos-and-brawl',
          heading: '1. 先认准合并后的主仓库，别和 Brawl 混为一谈',
          paragraphs: [
            '老链接常把人带去 OpenSmash-Ultimate/ssbu-recomp（663 星，代码停在 2026 年 10 月 21 日）或 WindowSmash（481 星，最后推送 11 月 17 日）。这两个仓库已合并到 OpenSmash-Ultimate/OpenSmash-Ultimate，现有 124 个开放 Issue（另有 43 个开放 PR），新版本全发在这里。',
            '顺带把另一款作品分开：站内收录的 Brawl 指向 doldecomp/brawl，那是 Wii 美版《大乱斗 X》（RSBE01_02）的 CC0-1.0 匹配反编译项目，还在推进中，和《特别版》（Ultimate）的 PC 重编译不是一回事。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'opensmash-ultimate',
              note: '本站条目暂仍链接 ssbu-recomp；实际发版与问题跟踪已迁至 OpenSmash-Ultimate/OpenSmash-Ultimate。',
            },
            {
              id: 'brawl',
              note: '另一款 Wii 版匹配反编译（CC0-1.0，doldecomp/brawl），默认目标美版 RSBE01_02，不是《特别版》移植。',
            },
          ],
        },
        {
          id: 'safety-checks',
          heading: '2. OpenSmash-Ultimate 到底安不安全？能查到什么、查不到什么',
          paragraphs: [
            '看到一个未签名的 72.8 MB 安装程序（v0.6.3 的 OpenSmash.exe），大家犯嘀咕很正常。按公开源码、CI 和发布说明看，它只是负责拉代码并引导本地构建的启动器，本身不含商业游戏本体、密钥或固件，构建仍依赖你自己的正版 Switch 拷贝。',
            '仓库 CI 里专门有一项 Linux 检查叫 “No game data”，会拦截任何提交里的 Switch 文件（.nca、.nsp、.nsz、.xci、.nso、.nro、.arc）、密钥文件以及超过 10 MB 的单文件。安全漏洞走 SECURITY.md 私密提报，每个版本也附带 OpenSmash.exe.sha256 和 SHA256SUMS。',
            '但边界得说透：我们没跑过实机也没做杀毒审计，未签名的开源构建在 Windows 上会弹 SmartScreen、在 macOS 上会弹 Gatekeeper。无论如何都别为了跑游戏永久关掉系统防护，上游文档对安全软件的真实处理方式是这样的：',
          ],
          table: {
            headers: ['关心的问题', '上游实际做法（v0.6.3 / rc.6）', '稳妥的使用习惯'],
            rows: [
              ['校验安装器', 'Release 附带 SHA256SUMS 与 OpenSmash.exe.sha256', '启动前先在本地算 SHA-256 比对'],
              ['系统弹窗拦截', '未签名构建会触发 SmartScreen / Gatekeeper', '只从 GitHub Releases 下载，核对域名拼写'],
              ['杀软短暂锁文件', 'v0.6.3 对生成文件和 tests/ 被杀软占用做了容错', '遇 Smart App Control 拦截编译器时，别硬关系统防护'],
              ['杀软下的空间要求', 'rc.6 在非 NTFS 或编译器被拦时要求 11 GB（常规 8 GB）', '两种情况叠加强制要 18 GB；输入为 .nsz 需约 24 GB'],
              ['AI 参与开发', 'README 公开说明大量代码由 AI 编程助手协作编写', '把它当积极迭代的开源项目，别当做过安全审计的成品'],
            ],
          },
          afterParagraphs: [
            'README 里那段 AI 开发披露写得很坦诚：运行库和工具里有相当一部分是维护者用 AI 编程助手起草，再靠单测、编译检查和无头运行验过合入的。它确实加快了修 bug 速度，但也谈不上替代独立安全审计。',
          ],
        },
        {
          id: 'stable-vs-rc6',
          heading: '3. v0.6.3 稳定版和 v0.6.4-rc.6 预发布版怎么选',
          paragraphs: [
            '只想安稳打对战，留在 v0.6.3（2026-12-18）就行。12 月 27 日放出的 v0.6.4-rc.6 标题明确标着测试版：一旦把现有目录升上去就不能退回 0.6.3，而且联机回滚只能和同为 rc.6 的测试玩家互连。',
          ],
          table: {
            headers: ['对比项', 'v0.6.3（稳定版，12-18）', 'v0.6.4-rc.6（预发布，12-27）'],
            rows: [
              ['OpenSmash.exe 体积', '72,782,527 字节（72.8 MB）', '87,188,536 字节（87.2 MB）'],
              ['启动器形态', 'v0.5.0 起三端已是同一启动器程序（旧界面，网页版备用）', '全新设计的三端统一界面（Play / Mods / News / Settings）'],
              ['Windows 预留空间', '文档写约 60 GB（v0.6.3 INSTALL.md）', '文档改为约 8 GB（.nsz 约 24 GB；装完 5.8 GB）'],
              ['联机范围', '正常大厅（欧区、美东、南美）', '仅限私人房间；快速匹配与排位留在 0.6.3'],
              ['自动测试数据上报', 'v0.6.3 说明未要求自动上报', '默认开启，首次启动有 Turn off，设置里可关'],
              ['退回 0.6.3', '当前稳定基线', '单向升级，目录无法降级回 0.6.3'],
            ],
          },
          afterParagraphs: [
            '决定试 rc.6 前，先看一眼它的遥测范围：无论登不登录账号，都会自动上传安装/更新日志、对局帧时间与回滚统计、崩溃报告（含崩溃点附近数百字节内存，其中的名字无法自动剔除）、最近 7 天 Windows 事件日志里的崩溃位置、显卡驱动无响应记录以及硬件配置。维护者会尽量去掉昵称、邮箱、IP、房间码和游戏路径，数据保留 30 天后删除。不想传的话，首启弹窗点 Turn off，或者进 Settings > Privacy 关掉 Send performance stats、Send crash reports 和 Send setup error reports。',
            '按 rc.6 发布说明自带的实测数字，首次完整构建耗时：6 核 Windows 9.5 分钟（装完 5.8 GB，联机峰值内存 5.9 GB），M4 MacBook Air 16 GB 8.8 分钟（5.9 GB / 4.8 GB），4 核 Linux 11.3 分钟（8.2 GB / 4.8 GB）。不过 Windows 测试机上仍出现过一局联机卡停 5 次（每次 0.3 到 1.1 秒），目前还没查出原因。',
          ],
        },
        {
          id: 'version-1305-and-platforms',
          heading: '4. 为什么死卡 13.0.5，以及 Linux 和 macOS 现状',
          paragraphs: [
            'OpenSmash 只构建 13.0.5 这一个版本（游戏最后一次官方更新，数据中含 Kazuya 和 Sora 在内的全部角色）。联机大厅、安装器、构建脚本和游戏本体都会校验版本号，老的 11.0.0 目录必须补上 13.0.5 更新重建才能进线上。',
            '输入文件必须来自你自己的 Switch 正版拷贝和密钥，固件可选（用于补充中日韩系统字体）。用 1.0.0 底包配 13.0.5 更新时所有块哈希直接对齐；用已合并的 13.0.4 底包时，上游测得前两轮对齐 1,074,276 / 1,074,277 块，最后一块靠哈希搜索找回。装完后原游戏文件别移动或删掉，运行时仍会直接读取。',
            '平台方面，Windows 10/11 64 位（推荐 AVX2，SSE4.2 较慢）是主力。Linux（x86-64，glibc 2.35+，Vulkan 或 DXVK 兜底）和 macOS（Metal + SDL3）都标着实验性。另外顺带解释一个容易误会的附件：Release 里同时提供 OpenSmash-macos-arm64.tar.gz 和 -x64，按 docs/MACOS.md 说明，它们是 tools/launcher_fetch.py 拉取的启动器二进制；游戏本体仍只支持 Apple silicon（M1 及以上），Intel Mac 不能跑。',
          ],
        },
        {
          id: 'good-yet-summary',
          heading: '5. 一句话判断：现在到底好不好用',
          paragraphs: [
            '如果你有合规的 Windows PC 和 13.0.5 文件，离线打体验已经挺完整：v0.6.3 编译主程序加 98 个模块，默认 Vulkan（可选 DX11），内置 ARCropolis、Smashline 2、lib_paramconfig 与 CSK Collection（装 Mod 时别重复装），会在下次启动时自动跳过曾致驱动编译器崩溃的 Vulkan 管线（SSBU_VK_AUTO_SKIP，对应卡比火焰锤崩驱场景），并消除了快速匹配赛后的 -989 报错。',
            '还没打磨完的地方也很明显：联机双方必须版本和 Mod 完全一致，docs/UPDATES.md 承认 13.0.5 的实战验证不如菜单和数据校验充分，rc.6 仍有偶发短卡顿，而且本地编好的产物包含游戏代码和数据，只能自己留着用、不能对外分享。往 Issue 贴 install.log 或 build/play.log 前记得先删掉文件夹名和昵称。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/opensmash-ultimate/', label: '查看 OpenSmash-Ultimate 收录条目' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断一个重编译仓库靠不靠谱' },
        { href: '/zh/categories/games/', label: '浏览全部游戏条目' },
      ],
    },
  },
};
