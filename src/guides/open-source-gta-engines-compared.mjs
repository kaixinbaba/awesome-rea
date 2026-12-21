// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const gtaGuide = {
  slug: 'guides/open-source-gta-engines-compared/',
  category: 'games',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['san-andreas-unity', 'openrw', 'gta-vcs-recomp'],
  searchTerms: 'gta san andreas open source engine unity openrw gta 3 gta vcs vc recomp 圣安地列斯 罪恶都市物语 开源 引擎 重编译',
  locales: {
    en: {
      link: 'Open-source GTA projects compared',
      title: 'Open-Source GTA Engines & Recomps: GTA III, SA & VCS',
      description: 'Compares the three listed open-source GTA projects: OpenRW (GTA III), San Andreas Unity (SA), and GTA VCS Recomp (PS2 Vice City Stories).',
      eyebrow: 'Comparison Guide',
      h1: 'Open-source GTA engines and recomps: GTA III, San Andreas, and VCS',
      lead: 'Searchers keep asking for “GTA San Andreas recomp,” “open-source GTA engine,” or “GTA VC recomp” and landing on a single card page that covers only one game. Three different listed projects cover three different titles, and none of them is a full remake of the classic trilogy.',
      readTime: '5 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own original copy required. No playtest claimed.',
      scopeText: 'Every project below needs assets from your own legally obtained game copy. Status and activity dates reflect GitHub metadata and READMEs checked December 21, 2026.',
      figures: {
        map: {
          src: '/guides/gta-family-map-en.svg',
          width: 920,
          height: 356,
          alt: 'Comparison map of OpenRW for GTA III, San Andreas Unity for GTA San Andreas, and GTA VCS Recomp for Vice City Stories PS2 USA.',
          caption: 'Three titles, three technical routes. Pay special attention to VCS (Vice City Stories) versus VC (Vice City).',
        },
      },
      sections: [
        {
          id: 'overview',
          heading: '1. Match the exact title before picking a repo',
          paragraphs: [
            'Most frustration comes from mixing up engine reimplementations with static recompilations, or mixing up Vice City Stories with Vice City. Before cloning anything, check which exact release and platform each project expects.',
            'Of the three active GTA entries in our catalog, two (OpenRW and San Andreas Unity) rewrite the engine from scratch for PC game files, while only one (GTA VCS Recomp) statically recompiles a PS2 executable.',
          ],
          figure: 'map',
        },
        {
          id: 'projects',
          heading: '2. Side-by-side breakdown of the three listed projects',
          paragraphs: [
            'Here is what each repository actually ships, how recently it moved on GitHub, and the biggest caveat you will hit first:',
          ],
          cards: [
            {
              id: 'openrw',
              note: 'GPL-3.0-or-later, last pushed June 2025. Reimplements GTA III (2001 PC) for Windows, Linux, macOS, and BSD; mission completeness stays partial.',
            },
            {
              id: 'san-andreas-unity',
              note: 'MIT license, last pushed June 2023. Unity 2020.3+ engine focused on multiplayer and mods; the README states plainly it will not be complete.',
            },
            {
              id: 'gta-vcs-recomp',
              note: 'GPL-3.0, latest release v0.3.0 (Nov 2026). Static recomp of PS2 USA SLUS-21590 to Windows D3D11 and Linux Vulkan; first build takes 20-60 min.',
            },
          ],
          table: {
            headers: ['Game', 'Listed project', 'Method', 'Required copy & key limit'],
            rows: [
              ['GTA III (2001)', 'OpenRW', 'C++ reimplementation', 'Original PC GTA III files; mission parity tracked upstream'],
              ['GTA: San Andreas', 'San Andreas Unity', 'Unity reimplementation', 'PC GTA SA install; incomplete by design; last push Jun 2023'],
              ['GTA: Vice City Stories', 'GTA VCS Recomp (v0.3.0)', 'PS2 static recomp', 'PS2 USA SLUS-21590 image; ~6 GB VS build tools on Win'],
              ['GTA: Vice City', 'None listed here', '-', 'Do not confuse VCS queries with original VC'],
            ],
          },
        },
        {
          id: 'sa-unity',
          heading: '3. Why “GTA San Andreas recomp” lands on San Andreas Unity',
          paragraphs: [
            'We do not currently list a static recompilation of GTA San Andreas. When people search “GTA San Andreas engine” or “GTA SA open source,” San Andreas Unity is usually the closest active GitHub reference—it has over 2,700 stars, runs on Windows, Linux, macOS, and Android, and supports dedicated-server multiplayer plus C# DLL plugins.',
            'Just keep expectations realistic. The author says in the opening paragraph that it will not be a complete reimplementation, and the repository’s last GitHub push was June 16, 2023. Treat it as a sandbox and multiplayer framework, not a bug-for-bug campaign replacement.',
          ],
        },
        {
          id: 'vcs-vs-vc',
          heading: '4. Vice City Stories (VCS) is not Vice City (VC)',
          paragraphs: [
            'Our analytics show dozens of searches for “gta vc recomp” landing on GTA VCS Recomp. They are two different games: GTA VCS Recomp targets the PlayStation 2 USA edition of Vice City Stories (SLUS-21590).',
            'Its Windows installer (VCSLauncher.exe) walks through four steps and compiles locally using Microsoft’s free C++ build tools (roughly 6 GB download). Expect a 20 to 60 minute first build, and place it in a short non-OneDrive path such as C:\\Games\\VCS. On Linux, it builds with clang 19+ and runs on Vulkan. It is still marked in development, so check docs/PROGRESS.md before assuming a specific mission works cleanly.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/guides/how-to-vet-a-recomp-repo/', label: 'How to vet a recomp repo' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: 'GTA 开源引擎与重编译对照',
      title: 'GTA 开源引擎与重编译怎么分：GTA 3、圣安地列斯与罪恶都市物语',
      description: '一次理清三款站内 GTA 开源项目：OpenRW（GTA 3）、San Andreas Unity（圣安地列斯）、GTA VCS Recomp（PS2 罪恶都市物语）。',
      eyebrow: '对比答疑',
      h1: 'GTA 开源引擎与重编译对照：GTA 3、圣安地列斯与罪恶都市物语',
      lead: '不少人搜“GTA 圣安地列斯重编译”“开源 GTA 引擎”或“GTA VC 重编译”，点进单页却发现只讲了一款游戏。本站目前收录的三款 GTA 项目各自对应不同作品，没有哪一个能当成三部曲完整替换版来玩。',
      readTime: '5 分钟阅读',
      tocLabel: '目录',
      authorLabel: '作者',
      updatedLabel: '更新',
      scopeStrong: '需自备原版拷贝，未做实机测试。',
      scopeText: '下文所有项目都不含任何游戏资产。活跃时间和版本均按 2026-12-21 的 GitHub 仓库元数据与 README 核对。',
      figures: {
        map: {
          src: '/guides/gta-family-map-zh.svg',
          width: 920,
          height: 356,
          alt: 'OpenRW、San Andreas Unity 与 GTA VCS Recomp 三款 GTA 开源项目对照图。',
          caption: '三款作品、三条技术路线。尤其别把《罪恶都市物语》（VCS）和《罪恶都市》（VC）搞混。',
        },
      },
      sections: [
        {
          id: 'overview',
          heading: '1. 动手前先对准作品名和平台',
          paragraphs: [
            '看这类仓库最容易踩的坑有两个：把“引擎重写”当成“静态重编译”，以及把《罪恶都市物语》（VCS）错认成《罪恶都市》（VC）。',
            '站内这三款现行项目里，OpenRW 和 San Andreas Unity 都是从零重写的引擎（读 PC 原版文件），只有 GTA VCS Recomp 是针对 PS2 原盘可执行文件的静态重编译。',
          ],
          figure: 'map',
        },
        {
          id: 'projects',
          heading: '2. 三款站内项目横向对照',
          paragraphs: [
            '先看各自的协议、最近一次仓库推送时间和最容易碰壁的限制：',
          ],
          cards: [
            {
              id: 'openrw',
              note: 'GPL-3.0-or-later，最近推送 2025 年 6 月。用 C++ 重写 GTA III（2001 PC），支持 Win/Linux/macOS/BSD，任务完成度仍为部分支持。',
            },
            {
              id: 'san-andreas-unity',
              note: 'MIT 协议，最近推送 2023 年 6 月。基于 Unity 2020.3+，主打多人联机与扩展框架，作者明确说不做完整还原。',
            },
            {
              id: 'gta-vcs-recomp',
              note: 'GPL-3.0，最新标签 v0.3.0（2026-11-14）。静态重编译 PS2 美版 SLUS-21590，Windows 走 D3D11、Linux 走 Vulkan，首编约 20–60 分钟。',
            },
          ],
          table: {
            headers: ['游戏', '站内项目', '技术路线', '所需原版与关键限制'],
            rows: [
              ['GTA III（2001）', 'OpenRW', 'C++ 引擎重实现', 'PC 原版 GTA III 文件；任务完成度看上游清单'],
              ['GTA：圣安地列斯', 'San Andreas Unity', 'Unity 引擎重写', 'PC 原版安装目录；不做完整剧情；停更于 2023-06'],
              ['GTA：罪恶都市物语', 'GTA VCS Recomp (v0.3.0)', 'PS2 静态重编译', '美版 SLUS-21590 镜像；Win 需约 6 GB 编译工具'],
              ['GTA：罪恶都市', '本站暂未收录', '-', '别和 VCS 重编译混淆'],
            ],
          },
        },
        {
          id: 'sa-unity',
          heading: '3. 搜“圣安地列斯重编译”，为什么总落到 San Andreas Unity？',
          paragraphs: [
            '本站目前没有收录圣安地列斯的静态重编译项目。搜索这类词时，San Andreas Unity 往往是最接近的开源参考——GitHub 超过 2,700 星，支持 Windows、Linux、macOS 和安卓，能开独立服联机，也能用 C# DLL 挂插件。',
            '但别拿它当完整通关替代品。作者在 README 开头就说了“won’t be a complete reimplementation”，而且仓库上一次推送停在 2023-06-16。把它看成联机沙盒和 Mod 实验框架，心里预期会准得多。',
          ],
        },
        {
          id: 'vcs-vs-vc',
          heading: '4. 罪恶都市物语（VCS）不是罪恶都市（VC）',
          paragraphs: [
            '后台搜索词里有不少人在搜 “gta vc recomp”，点进来的其实是 GTA VCS Recomp。这两款游戏完全不同，GTA VCS Recomp 只面向 PS2 美版《罪恶都市物语》（SLUS-21590）。',
            'Windows 上用官方启动器 VCSLauncher.exe 按四步走就行，会在本机调用微软免费的 C++ 编译工具（约 6 GB）现场构建，首次编译通常要 20 到 60 分钟；记得解压在类似 C:\\Games\\VCS 的短路径里，别放桌面或 OneDrive 同步目录。Linux 上需要 clang 19+，渲染走 Vulkan。项目仍处开发期，某一个具体任务能不能顺通，先翻仓库里的 docs/PROGRESS.md。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与重写有什么区别' },
        { href: '/zh/guides/how-to-vet-a-recomp-repo/', label: '5 分钟判断重编译仓库靠不靠谱' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏项目' },
      ],
    },
  },
};
