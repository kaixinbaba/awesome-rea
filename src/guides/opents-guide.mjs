// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const openTsGuide = {
  slug: 'guides/opents-guide/',
  category: 'games',
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  author: 'Jeff Xun',
  featuredProjects: ['opents', 'opents2', 'openra'],
  searchTerms: 'opents open ts open tiberian sun opents2 openra firestorm v0.2.0 win32 x64 ea section 7 gpl command and conquer 泰伯利亚之日 开源引擎 模拟人生2 区别',
  locales: {
    en: {
      link: 'OpenTS vs OpenTS2 & OpenRA',
      title: 'OpenTS Guide (v0.2.0): Tiberian Sun vs OpenTS2 & OpenRA',
      description: 'Checked against OpenTS v0.2.0 (2026-12-12): how it differs from OpenTS2 and OpenRA, Win32 vs x64 save limits, EA Section 7 terms, and migration notes.',
      eyebrow: 'Comparison Guide',
      h1: 'OpenTS guide: Tiberian Sun v0.2.0, OpenTS2 confusion, and OpenRA limits',
      lead: 'If you searched for “OpenTS” or “OpenTS2,” check which franchise you actually want before grabbing a build. OpenTS (OpenTS-Developers/OpenTS, v0.2.0 published December 12, 2026) is a standalone Windows engine reconstruction for Command & Conquer: Tiberian Sun 2.03 Firestorm. OpenTS2 is an unrelated early Unity reimplementation of The Sims 2 with no releases. And OpenRA’s latest release (release-20250330) ships playable installers for Red Alert, Tiberian Dawn, and Dune 2000 only; mods/ts/ sits in the source tree and source tarball.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own Tiberian Sun copy required. No runtime test claimed.',
      scopeText: 'Every release file, requirement, commit hash, and migration flag below comes from OpenTS v0.2.0 (HEAD 66984722cf4e), OpenTS2 (bdabb07f4689), and OpenRA (release-20250330) checked December 26, 2026. No game assets are distributed.',
      figures: {
        map: {
          src: '/guides/opents-family-map-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column comparison of OpenTS v0.2.0 for Tiberian Sun, OpenTS2 for The Sims 2, and OpenRA release-20250330, plus key v0.2.0 migration flags at the bottom.',
          caption: 'Same “TS” shorthand, three very different projects. Snapshot checked December 26, 2026.',
        },
      },
      sections: [
        {
          id: 'disambiguation',
          heading: '1. Three projects people keep mixing up',
          paragraphs: [
            'Search queries for “open ts” and “opents2” pull in readers from two completely separate game communities, plus longtime Command & Conquer players wondering how OpenTS relates to OpenRA. Put all three side by side and the boundary is clear:',
          ],
          figure: 'map',
          cards: [
            {
              id: 'opents',
              note: 'Tiberian Sun 2.03 Firestorm. v0.2.0 shipped December 12, 2026 (HEAD 66984722cf4e, 682 stars). GPL-3.0-or-later plus EA Section 7 terms.',
            },
            {
              id: 'opents2',
              note: 'The Sims 2 in Unity 2020.3.32f1 (MPL-2.0, 458 stars). Zero releases, last pushed July 25, 2026. Main menu and neighborhood view only.',
            },
            {
              id: 'openra',
              note: 'Reimagining engine (GPL-3.0-or-later). release-20250330 (March 30, 2025) ships installers for RA, TD, and Dune 2000 only; mods/ts/ is only in the source tarball.',
            },
          ],
          table: {
            headers: ['Project', 'Game', 'Status & latest release', 'License', 'Assets required'],
            rows: [
              ['OpenTS', 'C&C: Tiberian Sun 2.03 Firestorm', 'Playable; v0.2.0 (2026-12-12), Win32 & x64 zips', 'GPL-3.0-or-later + EA Section 7', 'Owned Tiberian Sun (Steam / EA App)'],
              ['OpenTS2', 'The Sims 2', 'Early prototype; no releases, push 2026-07-25', 'MPL-2.0', 'Owned Sims 2 Ultimate Collection'],
              ['OpenRA', 'RA, Tiberian Dawn, Dune 2000 (mods/ts in source)', 'Mature; release-20250330 (2025-03-30; installers + source tar)', 'GPL-3.0-or-later', 'Disc/official classic freeware files'],
            ],
          },
          afterParagraphs: [
            'If you actually wanted a Sims 2 engine rewrite, stop reading here and jump to the OpenTS2 catalog card. Even there, temper expectations: upstream describes a basic main menu, neighborhood info preview, and neighborhood view, built in Unity 2020.3.32f1 with no prebuilt downloads.',
          ],
        },
        {
          id: 'install-and-limits',
          heading: '2. Installing OpenTS v0.2.0 and the Win32 vs x64 trap',
          paragraphs: [
            'OpenTS has no installer and expects no extra runtime libraries. Install Tiberian Sun from Command & Conquer: The Ultimate Collection (Steam or EA App), pick one release ZIP from v0.2.0, unpack it directly into your game directory, and launch Game.exe.',
            'Each ZIP ships three files: Game.exe, Language.dll, and Game.pdb. OpenTS-v0.2.0-Win32.zip is 22.1 MiB (23,140,087 bytes); OpenTS-v0.2.0-x64.zip is 23.2 MiB (24,344,210 bytes). Check four hard constraints before picking a build:',
          ],
          table: {
            headers: ['Constraint', 'Upstream detail (README & BUILDING.md)', 'What happens if you ignore it'],
            rows: [
              ['OS & CPU', 'Windows 10 1903 (build 18362)+ and SSE4.1 (Core 2 Penryn / AMD FX+)', 'Older Windows unsupported; bgfx bx lacks a runtime SSE4.1 check'],
              ['Linux', 'No supported native Linux build', 'Wine may work, yet upstream does not support it'],
              ['32-bit vs 64-bit', 'Win32 has longer runtime history; x64 is 64-bit Windows only', 'Saves & net packets use native pointer width with no header check'],
              ['Source builds', 'VS 2022 MSVC 19.30+, Windows SDK, CMake 3.23+, C++20', 'Other compilers, generators, and architectures unsupported'],
            ],
          },
          afterParagraphs: [
            'That pointer-width quirk is the easiest mistake to make in multiplayer. Neither build checks whether a save file or network packet came from 32-bit or 64-bit code, so mixing them surfaces directly as a failed load or a match desync. Keep saves with the build that wrote them, and agree on Win32 or x64 before hosting a LAN game.',
          ],
        },
        {
          id: 'v020-changes',
          heading: '3. Upgrading from v0.1.0 to v0.2.0: flags and files that moved',
          paragraphs: [
            'Between v0.1.0 (August 27, 2026) and v0.2.0 (December 12, 2026, after rc1 and rc2), the release notes list 21 breaking changes, 111 new features, 141 bug fixes, 8 balance changes, 2 performance updates, and 6 internal changes (replacing DirectSound with the OpenTS audio engine, moving window and input to SDL, and adding developer overlays). Westwood Online is retired.',
            'If you run custom launchers, mods, or old INI overrides from v0.1.0, check these breaking changes first:',
          ],
          table: {
            headers: ['Old setup (v0.1.0)', 'New v0.2.0 behavior', 'Quick fix'],
            rows: [
              ['-CD<path> launch flag', 'Retired', 'Use -DATADIR=<path>, -USERDIR=<path>, or OPENTS.INI SearchPaths'],
              ['SAVEGAME.NET', 'Renamed for numbered multiplayer saves', 'Update external tools to look for SVGM_nnn.NET'],
              ['Firestorm detection', 'Driven by expansion rules file alone', 'Remove FIRESTRM.INI to disable; enabling needs SOUNDS01.MIX'],
              ['SOUND.INI Volume > 1', 'Yuri’s Revenge percentage scale', 'Set Volume=100 for full volume; >1 no longer boosts audio'],
              ['Leftover player base', 'Destroyed by default on disconnect', 'Set AutoSurrender=No in SPAWN.INI [Settings] to hand to AI'],
              ['Rally points', 'Plain click sets rally point', 'Set AltToRally=yes in sun.ini [Options] for classic input'],
            ],
          },
          afterParagraphs: [
            'Also verify AutoScroll in sun.ini (set yes if you still want edge scrolling), and check MultipleFactory in rules.ini because the factory build-time discount is now cumulative like Red Alert 2 (for example, 0.8 cuts build time per extra factory; 0 disables it). Nightly builds are available through GitHub Actions and nightly.link without release validation, expiring after 90 days.',
          ],
        },
        {
          id: 'lineage-and-license',
          heading: '4. Why GitHub shows NOASSERTION for the license (and how the code was rebuilt)',
          paragraphs: [
            'If you glance at the OpenTS repository sidebar, GitHub labels its license “Other” (NOASSERTION). That does not mean it is closed source. LICENSE.md is GPL-3.0-or-later paired with Electronic Arts’ additional terms under GPL Section 7: no EA trademark or publicity rights, no affiliation claims, mandatory copyright and term retention when redistributing, indemnification if you assume extra contractual liability, and a supplemental warranty disclaimer.',
            'docs/HISTORY.md traces the lineage clearly. Reconstruction started in 2024 from EA’s GPL-released C&C repositories (the 2020 Remastered Collection Red Alert code, the 2025 Ultimate Collection Red Alert release, plus shared code from Tiberian Dawn, Renegade, and Generals/Zero Hour) and targeted the retail English US executable GAME.EXE v2.03 (June 5, 2000; MD5 C2C58CBBF83AF0458DC44EF64A3C011F).',
            'The archived code-only matching baseline lives in OpenTS-Developers/TibSun: all roughly 11,150 known functions are implemented, around 500 still emit different instruction sequences (with no known user-visible divergence), and the baseline holds roughly 98% weighted, penalty-adjusted instruction-level matching. Upstream warns not to read that number as byte similarity or feature completion. Developers also disclose that Codex, Claude, and DeepSeek proposed candidate implementations during final matching; humans reviewed, compiled, and diffed every candidate against the reference executable.',
          ],
        },
        {
          id: 'roadmap-and-faq',
          heading: '5. Quick answers and current roadmap',
          paragraphs: [
            'Does OpenTS include full Firestorm campaigns? Yes: upstream reports full playthrough testing of the GDI, Nod, and Firestorm campaigns, skirmish, and save/load as of v0.1.0, using a bgfx renderer supporting up to 4K and ultrawide. LAN multiplayer has received more limited testing, and the repository currently holds 303 open issues and pull requests combined (for example, #575 on jumpjet fog-of-war sight and #580–#582 feature requests).',
            'Can I use OpenRA instead for Tiberian Sun? Only if you build OpenRA from source and accept a reimagining rather than the original rules. OpenRA’s official release-20250330 installers and AppImages ship Red Alert, Tiberian Dawn, and Dune 2000 only (mods/ts/ is present in the source tarball, not as a ready-to-run build).',
            'What comes next? Three milestones sit on the README roadmap: (1) CnCNet client support and the parts of ts-patches it needs; (2) parity with Vinifera and the rest of ts-patches; and (3) extending Tiberian Sun toward Red Alert 2 / Yuri’s Revenge engine capabilities. Alongside those three milestones, the project is gradually adopting an entity-component layout without a full rewrite.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/opents/', label: 'View OpenTS catalog entry' },
        { href: '/guides/redalert2-recomp-guide/', label: 'Red Alert 2 Recomp & OpenRA guide' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'OpenTS 与 OpenTS2、OpenRA 区别',
      title: 'OpenTS 指南（v0.2.0）：泰伯利亚之日、OpenTS2 与 OpenRA 区别',
      description: '基于 2026-12-12 发布的 OpenTS v0.2.0 一手核对：厘清它与 OpenTS2、OpenRA 的区别，说明 Win32/x64 存档不互通、EA 第 7 条许可及升级改动。',
      eyebrow: '对比指南',
      h1: 'OpenTS 指南：泰伯利亚之日 v0.2.0、OpenTS2 混淆与 OpenRA 边界',
      lead: '搜“OpenTS”或“OpenTS2”时，先看清你要的到底是哪款游戏。OpenTS（v0.2.0，2026 年 12 月 12 日发布）是《命令与征服：泰伯利亚之日 2.03 烈火风暴》的独立 Windows 重建引擎；OpenTS2 是《模拟人生 2》的早期 Unity 重写，目前没有任何正式发行包；OpenRA 最新正式版（release-20250330）的安装包和 AppImage 只含红警、泰伯利亚黎明和沙丘 2000，mods/ts/ 只在源码及源码归档包里，需要自己编译。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版拷贝，不做运行实测。',
      scopeText: '下文所有包体、参数、提交号和升级说明均核对自 OpenTS v0.2.0（HEAD 66984722cf4e）、OpenTS2（bdabb07f4689）与 OpenRA（release-20250330），核查日期 2026-12-26。不提供任何游戏资产。',
      figures: {
        map: {
          src: '/guides/opents-family-map-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏对照 OpenTS v0.2.0（泰伯利亚之日）、OpenTS2（模拟人生2）与 OpenRA release-20250330，并在底部标出 v0.2.0 的关键迁移改动。',
          caption: '都带“TS”缩写，实际是三摊完全不同的项目。快照核对日期：2026-12-26。',
        },
      },
      sections: [
        {
          id: 'disambiguation',
          heading: '1. 先把最容易搞混的三个项目拆开',
          paragraphs: [
            '“open ts”和“opents2”把两拨完全不相干的玩家引到了同一片搜索结果里，老 C&C 玩家还会顺带问 OpenTS 和 OpenRA 有啥关系。直接放进一张表里看：',
          ],
          figure: 'map',
          cards: [
            {
              id: 'opents',
              note: '《泰伯利亚之日 2.03 烈火风暴》。v0.2.0 于 2026-12-12 发布（HEAD 66984722cf4e，682 星），GPL-3.0-or-later 叠加 EA 第 7 条。',
            },
            {
              id: 'opents2',
              note: 'Unity 2020.3.32f1 做的《模拟人生 2》重写（MPL-2.0，458 星）。0 个发布包，最后推送 2026-07-25，只有主菜单和社区预览。',
            },
            {
              id: 'openra',
              note: 'RTS 重塑引擎（GPL-3.0-or-later）。release-20250330 安装包仅含 RA/TD/D2K，mods/ts/ 只在源码包里。',
            },
          ],
          table: {
            headers: ['项目', '对应游戏', '状态与最新版', '许可证', '需自备文件'],
            rows: [
              ['OpenTS', '泰伯利亚之日 2.03 烈火风暴', '可玩；v0.2.0（2026-12-12），Win32/x64 压缩包', 'GPL-3.0-or-later + EA 第 7 条', '正版《泰伯利亚之日》（Steam / EA App）'],
              ['OpenTS2', '模拟人生 2', '早期原型；无 Release，最后推送 2026-07-25', 'MPL-2.0', '正版《模拟人生 2 终极合集》'],
              ['OpenRA', '红警 / 泰伯利亚黎明 / 沙丘 2000', '成熟；release-20250330（2025-03-30；安装包+源码包）', 'GPL-3.0-or-later', '原版或官方免费经典包'],
            ],
          },
          afterParagraphs: [
            '如果你本来想找《模拟人生 2》，直接点 OpenTS2 条目看就行，不过别抱太高预期：上游自己写明只做到基础主菜单、社区信息预览和社区视图，连成品下载包都没有，得自己装 Unity 2020.3.32f1 打开。',
          ],
        },
        {
          id: 'install-and-limits',
          heading: '2. 装 OpenTS v0.2.0 之前，先避开 32/64 位存档坑',
          paragraphs: [
            'OpenTS 没有安装器，也不靠额外运行库。从 Steam 或 EA App 装好《命令与征服：终极合集》里的《泰伯利亚之日》，把 v0.2.0 压缩包直接解压进游戏目录，双击 Game.exe 就能起。',
            '每个压缩包里只有三个文件：Game.exe、Language.dll 和 Game.pdb。OpenTS-v0.2.0-Win32.zip 体积 22.1 MiB（23,140,087 字节），OpenTS-v0.2.0-x64.zip 体积 23.2 MiB（24,344,210 字节）。挑版本前盯紧这四条硬约束：',
          ],
          table: {
            headers: ['限制项', '上游要求（README 与 BUILDING.md）', '忽略后果'],
            rows: [
              ['系统与 CPU', 'Windows 10 1903（18362）以上 + SSE4.1 指令集', '老系统不受支持；bgfx 的 bx 启动时不检查 SSE4.1'],
              ['Linux', '无官方原生 Linux 构建', 'Wine 可能能跑，但上游不作支持承诺'],
              ['Win32 与 x64', '32 位运行历史更长；64 位仅限 64 位 Windows', '存档和联机包按指针宽度读写，且不做版本校验'],
              ['源码编译', 'VS 2022 MSVC 19.30+、CMake 3.23+、C++20', '其他编译器、生成器与架构均不支持'],
            ],
          },
          afterParagraphs: [
            '最容易翻车的是 32 位和 64 位混用。两边存档和网络包都不带位数校验头，一旦交叉读档或联机，直接表现就是读档失败或者中途失同步。联机前先和队友约好统一用 Win32 还是 x64，存档也固定留在生成它的那一套里。',
          ],
        },
        {
          id: 'v020-changes',
          heading: '3. 从 v0.1.0 升到 v0.2.0，哪些参数和文件变了',
          paragraphs: [
            'OpenTS 的首个正式版 v0.1.0 发于 2026-08-27；v0.2.0 在经历 rc1、rc2 后于 2026-12-12 落地。发行日志单列了 21 条破坏性变更、111 条新特性、141 条缺陷修复、8 条平衡调整、2 条性能优化和 6 条内部重构（音频换成 OpenTS 自研引擎、窗口与输入切到 SDL、加了开发者浮层），并且正式移除了 Westwood Online。',
            '如果你手里还留着 v0.1.0 时代的启动脚本或自定义 INI，先按下面这张表逐项改一遍：',
          ],
          table: {
            headers: ['旧写法（v0.1.0）', 'v0.2.0 新行为', '迁移做法'],
            rows: [
              ['-CD<路径> 参数', '已废弃', '改用 -DATADIR=、-USERDIR= 或 OPENTS.INI 的 SearchPaths'],
              ['SAVEGAME.NET', '联机存档改为编号文件', '把外部工具改成读取 SVGM_nnn.NET'],
              ['Firestorm 判定', '只看资料片规则文件', '禁用需移走 FIRESTRM.INI；启用须保留 SOUNDS01.MIX'],
              ['SOUND.INI Volume > 1', '对齐尤里复仇百分比写法', '满音量写 Volume=100，大于 1 不再放大音量'],
              ['断线玩家基地', '默认直接销毁', '想交给 AI，就在 SPAWN.INI [Settings] 设 AutoSurrender=No'],
              ['集结点操作', '普通左键即可设定', '想恢复旧手感，在 sun.ini [Options] 加 AltToRally=yes'],
            ],
          },
          afterParagraphs: [
            '顺手再看一眼 sun.ini 的 AutoScroll（还要边缘滚屏就改 yes），以及 rules.ini 里的 MultipleFactory（多工厂加速现在像红警 2 一样累乘，例如 0.8 表示每多一厂缩短约两成建造时间，填 0 关闭）。想追最新开发提交可走 Actions 的 Nightly 包或 nightly.link，但没过正式版验收且 90 天后过期。',
          ],
        },
        {
          id: 'lineage-and-license',
          heading: '4. GitHub 为啥把许可标成 NOASSERTION，代码又是怎么重建的',
          paragraphs: [
            'OpenTS 仓库右侧把许可证显示为 “Other”（NOASSERTION），不少访客以为它没开源。其实不是。它的 LICENSE.md 是 GPL-3.0-or-later 叠加 EA 的 GPL 第 7 条附加条款：不授予任何 EA 商标权、不得暗示官方关系、再分发必须保留版权声明与本条款、若自行承担额外合同责任需对 EA 免责赔偿，另附无担保声明。',
            'docs/HISTORY.md 把代码来源写得很坦诚：2024 年起以 EA 开源的 C&C 系列代码为底座（2020 年重制版红警源码、2025 年终极合集红警源码，加部分泰伯利亚黎明、叛逆者和将军/绝命时刻共用代码），对照原版美区可执行文件 GAME.EXE v2.03（2000-06-05，MD5 C2C58CBBF83AF0458DC44EF64A3C011F）逐项补齐逆向。',
            '冻结后的基准代码放在 OpenTS-Developers/TibSun：约 11,150 个已知函数全部实现，剩约 500 个生成的指令序列还不完全一样（目前未发现玩家可见差异），加权惩罚后的指令级匹配度约 98%。上游特地提醒：这个百分比既不是字节相似度，也不是功能完成度。文档还公开说明，收尾匹配时用了 Codex、Claude 和 DeepSeek 协助给候选实现，再由人工逐一审阅、编译并对照原版做二进制差异核验。',
          ],
        },
        {
          id: 'roadmap-and-faq',
          heading: '5. 常见问题和接下来三条路线图',
          paragraphs: [
            '烈火风暴战役能打通吗？上游说明从 v0.1.0 起，GDI、Nod 与 Firestorm 三条战役、遭遇战和存取档都跑过完整通关测试，bgfx 渲染器最高支持 4K 和超宽屏。局域网联机测得相对少，仓库当前仍有 303 个未关闭的 Issue 与 PR 合计（比如 #575 喷气兵战争迷雾视野、#580–#582 采矿车与攻击移动需求）。',
            '想直接用 OpenRA 玩泰伯利亚之日行不行？成品安装包不行。OpenRA release-20250330 的安装包和 AppImage 只含红警、泰伯利亚黎明和沙丘 2000；mods/ts/ 在源码（含该 tag 的源码压缩包）里，想试得自己编译，而且 OpenRA 走的是规则重塑，不是原汁原味复刻。',
            '后面还做什么？README 写了三个里程碑：先对接 CnCNet 客户端和所需的 ts-patches；再追平 Vinifera 和其余 ts-patches 功能；最后往红警 2 / 尤里复仇的引擎扩展能力靠拢。与这三个里程碑并行，项目也在逐步往实体组件（ECS）架构迁移，不搞推倒重写。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/opents/', label: '查看 OpenTS 收录条目' },
        { href: '/zh/guides/redalert2-recomp-guide/', label: '红警 2 重编译与 OpenRA 对比' },
        { href: '/zh/categories/games/', label: '浏览全部游戏条目' },
      ],
    },
  },
};
