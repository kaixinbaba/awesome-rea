// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const minishCap3dsGuide = {
  slug: 'guides/minish-cap-3ds-guide/',
  category: 'games',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  author: 'Jeff Xun',
  featuredProjects: ['minish-cap-3ds'],
  searchTerms: 'minish cap 3ds port dual screen project picori cia 3dsx eu usa sha1 zelda tmc 缩小帽 3ds 双屏 欧版 美版 移植 存档',
  locales: {
    en: {
      link: 'The Minish Cap 3DS guide',
      title: 'The Minish Cap 3DS Guide: v2.2, Dual Screen & EU ROM',
      description: 'Checked against zelda-tmc-3ds v2.2 (2026-10-18): Project Picori lineage, EU vs USA ROM SHA-1 rules, New vs Old 3DS modes, audio, and updates.',
      eyebrow: 'Project Guide',
      h1: 'The Minish Cap 3DS guide: v2.2, dual screens, and EU vs USA ROMs',
      lead: 'If you searched “minish cap dual screen” or “project picori 3ds” and wondered how the repositories fit together, start here. EstebanPdN/zelda-tmc-3ds v2.2 builds a native Nintendo 3DS app directly from the zeldaret/tmc decompilation line. You bring your own clean GBA ROM (European is strongly recommended for testing parity and native backports); the CIA and 3DSX carry zero game files.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own clean GBA ROM required. No playtest claimed.',
      scopeText: 'Every filename, SHA-1 hash, license note, and console limit below comes from EstebanPdN/zelda-tmc-3ds at commit 3ef0209 and release v2.2 (checked December 24, 2026). We do not link ROM downloads or dumping instructions.',
      figures: {
        overview: {
          src: '/guides/minish-cap-3ds-overview-en.svg',
          width: 920,
          height: 448,
          alt: 'Overview diagram of The Minish Cap 3DS v2.2 showing the four-repo lineage from zeldaret/tmc to zelda-tmc-3ds, top and bottom screen roles with New vs Old 3DS profiles, European versus USA ROM rules with three native backports, and SD card setup plus troubleshooting shortcuts.',
          caption: 'Checked against EstebanPdN/zelda-tmc-3ds (v2.2, commit 3ef0209) on December 24, 2026. Do not rely on the stale v1.3-E3 filename still shown in platform/3ds/README.md.',
        },
      },
      sections: [
        {
          id: 'lineage',
          heading: '1. Project Picori vs tmc-android vs zelda-tmc-3ds',
          paragraphs: [
            'Searchers often treat “Project Picori dual screen” and “The Minish Cap 3DS” as competing forks. They are actually steps on the same branch of work.',
            'At the base sits zeldaret/tmc, the original matching decompilation (still without an OSI license on GitHub, which is why we do not list it separately). Project Picori (999sian/tmc) turned that decomp into a native engine and port framework; it was still receiving pushes on December 22, 2026. samyost1/tmc-android then built a dual-screen Android layout on top of Project Picori. EstebanPdN/zelda-tmc-3ds adapts that dual-screen source base to native Nintendo 3DS hardware using devkitARM, Citro2D, and a software GBA PPU.',
            'The repo’s own license is GPL-3.0-or-later. Open docs/legal/THIRD-PARTY-LICENSES.md and the upstream author spells out the moving parts clearly: audio runs through agbplay (LGPL-3.0), the software PPU derives from VirtuaPPU 5cf5e99 (GPL-3.0-or-later), and optional quality-of-life toggles derive from Admentus64/The-Minish-Cap-Reborn (GPL-3.0). In AI_DEVELOPMENT.md, EstebanPdN also notes that OpenAI Codex and Claude Code helped with investigation, debugging, tests, and code edits while the maintainer handled final decisions, bug checks, and most hand-drawn pixel art.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'minish-cap-3ds',
              note: 'Catalog snapshot matches v2.2 (2026-10-18) on GPL-3.0-or-later. Latest GitHub push on main was 2026-11-25 (Discord link update).',
            },
          ],
        },
        {
          id: 'rom-and-backports',
          heading: '2. Why the README pushes the European ROM (no IPS patch needed)',
          paragraphs: [
            'Neither the CIA nor the 3DSX ships game data, extracted graphics, saves, or firmware. Place your own legally obtained clean .gba dump inside sdmc:/3ds/The Minish Cap 3DS/. Any filename works as long as it ends in .gba; the port inspects the region code automatically before booting.',
            'Both USA and European dumps are accepted, yet the maintainer strongly advises the European edition. That is the ROM used across day-to-day testing, and it already contains multiple languages including English. USA behaves slightly differently in some parts of the game, so rare region-only bugs are more likely there.',
          ],
          table: {
            headers: ['Region', 'Clean ROM SHA-1 (upstream README)', 'Testing & backport note'],
            rows: [
              ['Europe (recommended)', 'cff199b36ff173fb6faf152653d1bccf87c26fb7', 'Primary dev/test target; includes English; gets 3 native EU backports'],
              ['USA', 'b4bd50e4131b027c334547b4524e2dbbd4227130', 'Supported with auto-detection, but less tested upstream'],
            ],
          },
          afterParagraphs: [
            'Historically, European Minish Cap players patched their ROM with Prof9’s Minish Cap EU Backport IPS patch to fix three regional omissions. Open docs/eu-backport.md and you will see you should feed a clean ROM instead. The port reimplements those three fixes natively in C (inspired by Prof9’s Unlicense documentation, with zero ROM bytes copied): cancelling Eenie’s first Kinstone fusion keeps the offer available (with narrow recovery for older vanilla saves after a backup), Stockwell sells the missing 600-Rupee bomb bag upgrade once you meet the wallet and boomerang checks, and the Ocarina works on the Wind Tribe tower roof.',
            'Regional handling also guards embedded GBA pointers such as the Goron wall-event table, choosing the right regional table and checking bounds before applying tile patterns so European ROMs do not read USA offsets.',
          ],
        },
        {
          id: 'v22-and-files',
          heading: '3. v2.2 changes and one stale filename trap',
          paragraphs: [
            'Release v2.2 landed on October 18, 2026 with four assets: tmc-3ds-v2.2.cia (install via FBI), tmc-3ds-v2.2.3dsx (for Homebrew Launcher), QR-v2.2-github.png, and SHA256SUMS.txt. It folded in the save-compatibility fix from pre-release v2.2-E1 (October 4, 2026), which stopped empty or inactive legacy metadata from rejecting normal .sav files while still protecting active or unrecognized profiles. It also dropped the experimental Full View camera combination under Wide + Pixel Perfect.',
            'Watch out for one documentation mismatch: platform/3ds/README.md still names tmc-3ds-v1.3-E3.cia in its install snippet. Ignore that line and grab v2.2 from the Releases page. When upgrading an existing install, install right over the old app and leave your .sav and companion files in place.',
          ],
        },
        {
          id: 'screens-and-hardware',
          heading: '4. Dual-screen modes and New vs Old 3DS performance',
          paragraphs: [
            'The top screen (400×240) separates aspect ratio from scaling filter. You can pick Wide, Original, or Stretch independently of Blur (linear), Bilinear (2× sharp), or Pixel Perfect (centered 1:1 pixels). Fresh installs default to Bilinear + Stretch, and Wide + Pixel Perfect sticks to the standard 160-line viewport. The bottom screen (320×240) holds a live map, dungeon info, quest status, touch item slots, and settings. Since v2.1 (September 20, 2026), it stays black during the opening Picori legend and shows only its stone frame until Link actually gets the overworld map.',
          ],
          table: {
            headers: ['Model', 'CPU / render path', 'Extra features & limits'],
            rows: [
              ['New Nintendo 3DS', '804 MHz, L2 cache, multi-core rendering', 'Optional 2x–5x C-Stick turbo; full presentation path'],
              ['Old Nintendo 3DS', 'Optimized CPU renderer & lighter audio', 'Adaptive presentation skipping targets 60 Hz logic; visual FPS may dip'],
            ],
          },
          afterParagraphs: [
            'On Old 3DS hardware, skipping a visual presentation frame keeps input, touch, audio, and lifecycle ticks running so gameplay does not turn into slow motion. Still, actual frame rates on every 3DS model remain upstream goals and claims; we have not tested physical consoles ourselves.',
          ],
        },
        {
          id: 'troubleshooting',
          heading: '5. Silent audio, diagnostic dumps, and built-in updates',
          paragraphs: [
            'If the game boots silently, check your 3DS DSP firmware setup first. Homebrew audio requires an active DSP dump on the console; on Luma3DS, the README points to the Rosalina Menu under Miscellaneous options > Dump DSP firmware.',
            'To file a useful bug report when graphics glitch or a crash hits, press L + R + A right when the problem is visible. The app pauses, shows DUMP SAVED, and writes a numbered folder (000-dump-YYYYMMDD-HHMMSS) inside sdmc:/3ds/The Minish Cap 3DS/dumps/ with screenshots, memory dumps, performance stats, and a load-state.bin checkpoint. Settings > Developer > Load State lets you reproduce the newest dump (rejecting corrupt files or wrong-region checkpoints). Review capture files before uploading them to a public GitHub issue.',
            'Updates live inside Settings > Update over Wi-Fi. Pick Stable or Pre-release, tap a tag to read the changelog on the top screen (Prev / Next flips pages), then confirm Download Update. Save first because the app closes once installation finishes. CIA updates verify title ID and SHA-256 before overwriting; 3DSX updates keep rollback protection if a write fails.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/minish-cap-3ds/', label: 'The Minish Cap 3DS catalog record' },
        { href: '/guides/zelda-wwhd-recomp-guide/', label: 'Wind Waker HD Recomp v0.6.2 guide' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
      ],
    },
    'zh-CN': {
      link: '《缩小帽》3DS 双屏移植指南',
      title: '《缩小帽》3DS 指南：v2.2、双屏模式与欧版/美版 ROM 区别',
      description: '依据 zelda-tmc-3ds v2.2（2026-10-18）整理：Project Picori 关系、欧版与美版 SHA-1 要求、新老 3DS 性能档、没声音排查与在线更新。',
      eyebrow: '项目指南',
      h1: '《缩小帽》3DS 双屏版指南：v2.2、新老机型档位与欧版/美版 ROM',
      lead: '搜 “minish cap 3ds” 或 “project picori dual screen” 时，很容易被三四个名字相近的仓库绕晕。EstebanPdN/zelda-tmc-3ds v2.2 是站在 zeldaret/tmc 反编译底座上的原生 3DS 双屏移植版。安装包里没有任何任天堂资产，必须自备合法获取的洁净 GBA ROM；上游强烈建议直接用欧版，而且不用自己打 IPS 补丁。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备合法洁净 GBA ROM，未做实机测试。',
      scopeText: '下文版本号、SHA-1 校验值、许可证说明与按键组合均来自 EstebanPdN/zelda-tmc-3ds 的 v2.2 发行说明与 commit 3ef0209 文档（2026-12-24 核对）。本站不提供任何 ROM 下载或提取教程。',
      figures: {
        overview: {
          src: '/guides/minish-cap-3ds-overview-zh.svg',
          width: 920,
          height: 448,
          alt: '《缩小帽》3DS v2.2 四模块速查图，涵盖从 zeldaret/tmc 到 zelda-tmc-3ds 的四仓关系、上下屏分工与新老 3DS 性能差异、欧版与美版 ROM 规则和三项原生欧版修复，以及 SD 卡路径与 L+R+A 排障提示。',
          caption: '2026-12-24 核对自 EstebanPdN/zelda-tmc-3ds（v2.2，commit 3ef0209）；忽略 platform/3ds/README.md 中遗留的旧版 v1.3-E3 文件名。',
        },
      },
      sections: [
        {
          id: 'lineage',
          heading: '1. Project Picori、tmc-android 和 zelda-tmc-3ds 是什么关系？',
          paragraphs: [
            '不少玩家以为它们是互不兼容的三套移植，其实这是一条直线上下游：',
            '最底层是 zeldaret/tmc 匹配反编译仓库（GitHub 上没有 OSI 开源协议，因此本站未单列）。往上走是 Project Picori（999sian/tmc），把反编译源码改成跨平台原生引擎，直到 2026-12-22 仍有提交。再往上是 samyost1/tmc-android，做出了双屏安卓界面。而 EstebanPdN/zelda-tmc-3ds 接过双屏代码，用 devkitARM、Citro2D 和软件 GBA PPU 落到了原生 Nintendo 3DS 上。',
            '仓库本身采用 GPL-3.0-or-later，在 docs/legal/THIRD-PARTY-LICENSES.md 里把第三方依赖摊开写明：音频用 agbplay（LGPL-3.0），软件 PPU 源自 VirtuaPPU 5cf5e99（GPL-3.0-or-later），可选便捷功能移植自 Admentus64/The-Minish-Cap-Reborn（GPL-3.0）。作者还在 AI_DEVELOPMENT.md 里主动说明自己会用 Codex 和 Claude Code 辅助查代码、调试和测试，最终决策、Bug 核验及像素美术由本人完成。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'minish-cap-3ds',
              note: '站内收录卡已对应 v2.2（2026-10-18，GPL-3.0-or-later）；上游 main 分支最近推送为 2026-11-25（更新 Discord 链接）。',
            },
          ],
        },
        {
          id: 'rom-and-backports',
          heading: '2. 为什么作者力推欧版 ROM（不用自己打补丁）',
          paragraphs: [
            '下载到的 .cia 或 .3dsx 不含 ROM、素材、存档或固件。玩家要把自己合法持有的洁净 .gba ROM 放进 SD 卡目录 sdmc:/3ds/The Minish Cap 3DS/。文件名随便起，后缀必须是 .gba，启动时会自动识别区域。',
            '美版和欧版都能读，但 README 明确劝大家优先用欧版：作者从头到尾拿欧版做开发和测试，欧版自带多语言（包含英文），兼容性验证最全；美版在部分游戏内容上略有差异，遇到小众 Bug 的概率更高。',
          ],
          table: {
            headers: ['版本', '洁净 ROM SHA-1（上游 README）', '测试与修复说明'],
            rows: [
              ['欧版（推荐）', 'cff199b36ff173fb6faf152653d1bccf87c26fb7', '主测试目标，含英文，自动启用 3 项原生欧版修复'],
              ['美版', 'b4bd50e4131b027c334547b4524e2dbbd4227130', '自动识别可用，上游测试覆盖较少'],
            ],
          },
          afterParagraphs: [
            '老玩家可能记得欧版《缩小帽》以前要打 Prof9 的 EU Backport IPS 补丁。翻开 docs/eu-backport.md 就知道，这里直接丢洁净原版 ROM 就行：移植版已参考 Prof9 的 Unlicense 说明用原生 C 重写了三项修复（不含任何 ROM 字节）：取消 Eenie 首次幸福碎片（Kinstone）融合后机会不会丢（仅对窄范围旧原版存档在备份后恢复），Stockwell 商店补上满足前置条件后的 600 卢比炸弹袋升级，以及风之一族高塔屋顶可以吹陶笛。程序还会先按区域选好 Goron 墙事件表再校验边界，避免拿美版偏移读欧版数据。',
          ],
        },
        {
          id: 'v22-and-files',
          heading: '3. v2.2 改了什么，以及子文档里的旧文件名坑',
          paragraphs: [
            '最新正式版 v2.2 发布于 2026-10-18，包含四个文件：tmc-3ds-v2.2.cia（用 FBI 安装）、tmc-3ds-v2.2.3dsx（Homebrew Launcher 用）、QR-v2.2-github.png 和 SHA256SUMS.txt。它合入了测试版 v2.2-E1（2026-10-04）的存档修复，遇到空遗留元数据时不再误拒正常 .sav 存档（活动或未识别的档案仍受保护）；同时也移除了 Wide + Pixel Perfect 组合下实验性的 Full View 镜头。',
            '顺带提一个容易看错的细节：仓库子目录 platform/3ds/README.md 的安装示例还残留着旧文件名 tmc-3ds-v1.3-E3.cia，直接忽略它，去 GitHub Releases 拉 v2.2 就行。旧版升级时直接覆盖安装，保留原有的 .sav 和配套文件。',
          ],
        },
        {
          id: 'screens-and-hardware',
          heading: '4. 上下屏显示组合与 New / Old 3DS 性能差异',
          paragraphs: [
            '上屏（400×240）把画面比例和滤镜拆开了：比例可选 Wide、Original、Stretch，滤镜可选 Blur（线性）、Bilinear（2× 清晰）和 Pixel Perfect（居中点对点）。新安装默认是 Bilinear + Stretch；选 Wide + Pixel Perfect 时镜头保持常规 160 行宽屏视野。下屏（320×240）负责实时地图、迷宫信息、任务进度、触控道具栏和设置菜单。v2.1（2026-09-20）起，开场皮克尔传说动画期间下屏保持纯黑，林克拿到世界地图前也只显示石框。',
          ],
          table: {
            headers: ['机型', '硬件与渲染策略', '附加功能与边界'],
            rows: [
              ['New Nintendo 3DS', '804 MHz、L2 缓存、多核渲染', '支持 C-Stick 摇杆 2x–5x 加速（turbo），走完整渲染'],
              ['Old Nintendo 3DS', '优化 CPU 渲染器与低开销音频', '启用自适应跳帧呈现，尽量维持 60 Hz 逻辑节奏；画面帧率可能下降'],
            ],
          },
          afterParagraphs: [
            '老款 3DS 渲染跟不上 60 FPS 时，跳过的是画面显示帧，按键、触控、音频和系统事件依然照常采样，防止游戏整体变慢动作。不过实际跑在各型号掌机上的帧率表现均来自上游说明，本站没有做实机验证。',
          ],
        },
        {
          id: 'troubleshooting',
          heading: '5. 没声音排查、L+R+A 诊断转储与内置更新',
          paragraphs: [
            '进游戏没有声音，先检查主机的 DSP 固件环境：3DS 自制软件音频依赖主机 DSP 设置，按上游 README 说明，使用 Luma3DS 的玩家可在 Rosalina 菜单中执行 Miscellaneous options > Dump DSP firmware。',
            '碰到花屏、卡死或报错想给作者提 Issue，在问题画面按 L + R + A。程序会暂停并提示 DUMP SAVED，随后在 sdmc:/3ds/The Minish Cap 3DS/dumps/ 下生成 000-dump-YYYYMMDD-HHMMSS 目录，存下双屏截图、内存信息、帧率数据与 load-state.bin 检查点。之后进 Settings > Developer > Load State 可以重现最近一次转储（会拒绝对不上 ROM 区域或损坏的文件）。对外提交前记得先自查转储文件里包含的内容。',
            '升级走机内 Settings > Update（需连 Wi-Fi）：选 Stable 或 Pre-release 通道，点版本号能在上屏按 Prev / Next 翻页看更新日志。点击 Download Update 之前务必先存档，安装完毕程序会自动关闭。CIA 版会校验 Title ID 和 SHA-256 后覆盖安装；3DSX 版带回滚保护。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/minish-cap-3ds/', label: '查看《缩小帽》3DS 收录条目' },
        { href: '/zh/guides/zelda-wwhd-recomp-guide/', label: '《风之杖 HD》重编译 v0.6.2 指南' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '静态重编译、反编译与引擎重写区别' },
      ],
    },
  },
};
