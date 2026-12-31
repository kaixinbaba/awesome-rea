// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const ruffleGuide = {
  slug: 'guides/ruffle-guide/',
  category: 'games',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  author: 'Jeff Xun',
  featuredProjects: ['ruffle'],
  searchTerms: 'ruffle flash emulator swf wasm desktop extension avm2 actionscript 3 safe 兼容性 安全 浏览器 插件 桌面版 教程',
  locales: {
    en: {
      link: 'Ruffle Flash emulator guide',
      title: 'Ruffle Flash Emulator: Setup, AS3 Coverage & Safety',
      description: 'How to pick the right Ruffle build (v0.8.0 or nightly), live AVM2 stats (3,751 of 4,560 non-stubbed points), biggest gaps, and security policy.',
      eyebrow: 'Compatibility Guide',
      h1: 'Ruffle Flash emulator: which version to pick, what still breaks, and whether it is safe',
      lead: 'Ruffle (ruffle-rs/ruffle, 19,278 stars, Apache-2.0 OR MIT) is the go-to open-source replacement for Adobe Flash Player, written in Rust for both desktops and browsers via WebAssembly. Its nightly-2026-12-30 AVM2 report gives a sharper picture than vague “mostly works” claims: 4,187 of 4,560 tracked ActionScript 3 points are defined (91.8%), yet 436 of those are stubs, leaving 3,751 non-stubbed points (82.3%) and 337 of 463 classes fully clean.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Public repo and report check. No SWF corpus tested here.',
      scopeText: 'Every count, release tag, package name, and open issue below comes from ruffle-rs/ruffle master (33ebb4544136), v0.8.0 (2026-11-19), nightly-2026-12-30 avm2_report.json, SECURITY.md, and GitHub issues checked December 30, 2026.',
      figures: {
        overview: {
          src: '/guides/ruffle-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column overview of Ruffle covering four deployment forms, the live nightly-2026-12-30 avm2_report.json stacked bar showing 3,751 non-stubbed, 436 stubbed, and 373 missing points, plus clustered API gaps and SECURITY.md support policy.',
          caption: 'Deployment options and live ActionScript 3 implementation breakdown from Ruffle nightly-2026-12-30.',
        },
      },
      sections: [
        {
          id: 'pick-build',
          heading: '1. Four ways to run Ruffle, and v0.8.0 vs daily nightlies',
          paragraphs: [
            'People often search for “ruffle game engine” or “ruffle swf” without realizing Ruffle ships in four distinct forms from the same codebase. Pick the build that matches where your SWF lives before troubleshooting.',
            'Ruffle also maintains two release tracks in parallel: versioned releases such as v0.8.0 (November 19, 2026, commit cd4cb8f45f14) and automated daily nightlies (such as nightly-2026-12-30, commit 2a4da40b4560). Check SECURITY.md before running an older copy: security fixes land on master and only the latest versioned release plus the latest nightly are supported.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'ruffle',
              note: 'Catalog entry still shows checked 2026-10-14. Upstream is now at v0.8.0 (Nov 19, 2026) with daily nightly builds through 2026-12-30.',
            },
          ],
          table: {
            headers: ['Use case', 'Best build', 'Notes from upstream README & releases'],
            rows: [
              ['Try one local SWF fast', 'ruffle.rs/demo/', 'Click Select File; runs in browser Wasm with no install'],
              ['Older sites still embedding Flash', 'Chrome or Firefox extension', 'Web-extension zip / unsigned Firefox .xpi in releases'],
              ['Host Flash content on your own site', 'Self-hosted zip or @ruffle-rs/ruffle', 'WebAssembly drop-in; npm package tracks official builds'],
              ['Local desktop SWFs & animations', 'Desktop app (wgpu)', 'Win x86/x64, macOS universal, Linux tarballs, Flathub, Homebrew HEAD'],
              ['Bulk parsing or screenshots', 'ruffle_scanner / exporter CLIs', 'Build via Cargo for CSV scans or headless PNG captures'],
            ],
          },
          afterParagraphs: [
            'One small footnote if you build from source: Cargo.toml lists rust-version 1.100, and the README notes you need Java available as java on your PATH to compile the built-in ActionScript 3 class library. On Android, development lives in a separate repo (ruffle-rs/ruffle-android).',
          ],
        },
        {
          id: 'avm2-data',
          heading: '2. What avm2_report.json actually says about ActionScript 3',
          paragraphs: [
            'The README keeps status understated: “Ruffle supports ActionScript 1, 2 and 3 pretty well, but it’s still not finished by any means.” Instead of stopping there, every nightly release attaches avm2_report.json, a machine-generated score across 463 Flash Player classes and 4,560 tracked API points.',
            'Read the three top-level numbers together, not just impl_points. Out of 4,560 points, 4,187 are registered (91.8%) and 373 are missing (8.2%, spanning 354 missing member entries across non-complete classes). Subtract the 436 stub_penalty entries (methods or properties wired as stubs rather than full implementations) and 3,751 points (82.3%) are non-stubbed. Exactly 337 of the 463 classes have zero missing and zero stubbed entries.',
            'That gap explains why classic AS1/AS2 animations and simple web games often run fine while heavier streaming or rich-media AS3 apps hit walls. Here are the ten classes carrying the largest missing-or-stubbed backlogs in nightly-2026-12-30:',
          ],
          table: {
            headers: ['ActionScript 3 class', 'Max pts', 'Impl pts', 'Stubs', 'Missing pts'],
            rows: [
              ['flash.net.NetStream', '63', '59', '47', '4'],
              ['flash.media.AVSegmentedSource', '51', '11', '0', '40'],
              ['flash.media.AVStream', '33', '4', '0', '29'],
              ['flash.system.Capabilities', '37', '35', '26', '2'],
              ['flash.media.Camera', '28', '26', '25', '2'],
              ['flash.media.Microphone', '24', '24', '23', '0'],
              ['flash.net.GroupSpecifier', '23', '0', '0', '23'],
              ['flash.net.NetGroup', '22', '1', '0', '21'],
              ['flash.text.engine.TextLine', '41', '37', '16', '4'],
              ['flash.globalization.CurrencyFormatter', '22', '22', '20', '0'],
            ],
          },
          afterParagraphs: [
            'Even flash.display.Sprite shows how careful reading pays off: 11 of 11 points are implemented, yet 2 remain stubbed (startTouchDrag() and stopTouchDrag()). If a SWF relies on webcam input, adaptive HTTP video segments, P2P NetGroup rooms, or Flash Text Engine edge formatting, expect rough edges or silence. Also note that API presence never proves pixel-perfect behavior, as seen in open reports across 5,457 open issues and 355 open PRs.',
          ],
        },
        {
          id: 'known-issues',
          heading: '3. Frequent compatibility reports and OS regressions',
          paragraphs: [
            'A quick sweep of Ruffle’s busiest open bug issues shows what trips up everyday users right now:',
          ],
          table: {
            headers: ['Issue', 'Comments', 'What breaks'],
            rows: [
              ['#12078', '31', 'Errors in Vyond’s legacy animation creator'],
              ['#671', '27', 'Chrome issues reported on macOS 10.15+ setups'],
              ['#7196', '23', 'Floating-point exception crash on Arch32'],
              ['#19483', '19', '2025+ desktop executables failing to run on Windows 7 x64'],
              ['#10386', '17', 'loadMovie() / unloadMovie() divergence vs original Flash Player'],
              ['#6673', '17', 'Miscalculated Sound.duration() on non-standard sample rates'],
            ],
          },
          afterParagraphs: [
            'If a game or animation fails on v0.8.0, test the latest nightly before filing a bug: commits ship every day (for example, nightly-2026-12-30 landed fixes for Pixel Bender readback, TextField.antiAliasType, and mouse/touch stage coordinates, plus a BitmapData.threshold speedup). On the flip side, Windows 7 users hit a hard wall on newer builds (#19483).',
          ],
        },
        {
          id: 'safety-license',
          heading: '4. Is Ruffle safe? License, sandbox, and what to check',
          paragraphs: [
            '“Is Ruffle safe” shows up regularly in search. Three primary facts separate it from legacy Adobe Flash Player: First, the runtime is written in memory-safe Rust rather than legacy C++, which greatly reduces whole classes of memory-corruption bugs that plagued the old plugin. Second, the web demo, browser extension, and self-hosted player run inside the browser’s WebAssembly sandbox. Third, the code is fully public under a dual Apache-2.0 OR MIT license (see LICENSE.md; note GitHub’s API displays NOASSERTION likely because LICENSE.md combines both licenses in one file).',
            'Safety still depends on two common-sense boundaries. Download extensions and desktop binaries only from official links listed in the README (ruffle.rs, GitHub Releases, Flathub, Chrome Web Store, or Mozilla Add-ons), and stay on either the latest versioned release (v0.8.0) or the latest nightly because older builds stop getting security fixes per SECURITY.md. Also remember that a SWF loaded from an untrusted site can still mimic phishing forms or trick clicks even when it cannot escape the sandbox.',
          ],
        },
        {
          id: 'scope-limits',
          heading: '5. Quick reality check before migrating a Flash archive',
          paragraphs: [
            'Ruffle does not bundle copyrighted SWF games, and it is not a general-purpose game engine for authoring new projects (people sometimes confuse “ruffle game engine” with Godot or Unity; Ruffle plays existing SWFs). If you preserve an old website archive, test your specific SWFs with the web demo or the desktop ruffle_scanner CLI first, and keep an eye on the nightly AVM2 report if your files rely on video streaming or complex ActionScript 3 text layout.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/ruffle/', label: 'View Ruffle catalog entry' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/guides/classic-game-ports-pc-browser/', label: 'Classic game ports in PC browsers' },
        { href: '/method/', label: 'How Awesome REA checks sources' },
      ],
    },
    'zh-CN': {
      link: 'Ruffle Flash 播放器上手与兼容性',
      title: 'Ruffle 指南：版本选择、AS3 覆盖率与安全性',
      description: '拆解 Ruffle 四种用法、v0.8.0 与每日 nightly 区别、avm2_report.json 实装数据（4,560 项中非占位 3,751 项）、缺口集中类与安全支持策略。',
      eyebrow: '兼容层指南',
      h1: 'Ruffle Flash 播放器怎么选版本？用实装数据看清哪些 SWF 能跑、安不安全',
      lead: 'Ruffle（ruffle-rs/ruffle，19,278 星，Apache-2.0 OR MIT）是用 Rust 和 WebAssembly 写的 Adobe Flash Player 兼容替代方案。网上常见评价停在“大部分能跑”，但翻开它 nightly-2026-12-30 附带的 avm2_report.json 就能看到精确家底：4,560 项被追踪的 ActionScript 3 API 中，登记实现 4,187 项（91.8%），扣掉 436 项占位空壳后，真正的非占位实装是 3,751 项（82.3%）；463 个类里有 337 个已经零缺失、零占位。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '基于公开仓库与报告核对，未批测 SWF 样本库。',
      scopeText: '下文所有数据、发行标签与开放 Issue 均核自 ruffle-rs/ruffle 的 master（33ebb4544136）、v0.8.0（2026-11-19）、nightly-2026-12-30 的 avm2_report.json 及 SECURITY.md，核查日期 2026-12-30。',
      figures: {
        overview: {
          src: '/guides/ruffle-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏汇总 Ruffle 的四种安装形态、nightly-2026-12-30 avm2_report.json 堆叠条形图（3,751 非占位、436 占位、373 缺失），以及缺口最集中的类与安全政策。',
          caption: 'Ruffle 的运行形态与 nightly-2026-12-30 的 ActionScript 3 API 实装拆解。',
        },
      },
      sections: [
        {
          id: 'pick-build',
          heading: '1. 四种运行方式别选混，v0.8.0 和 nightly 怎么挑',
          paragraphs: [
            '不少人搜“ruffle swf”或者“ruffle game engine”时，其实没弄清同一个仓库同时产出了四种形态。动手前先看你的 SWF 文件放在哪，选对包最省事。',
            '版本线上，Ruffle 同时发两条轨道：正式版（最新为 2026-11-19 的 v0.8.0，提交 cd4cb8f45f14）和每日自动打包的 nightly（如 nightly-2026-12-30，提交 2a4da40b4560）。照着 SECURITY.md 的说法，安全补丁只合进 master，仅“最新正式版”和“最新 nightly”两个版本受支持，旧版不再打补丁。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'ruffle',
              note: '本站条目复核日期停在 2026-10-14；上游目前正式版已到 v0.8.0（2026-11-19），每日持续发布 nightly 至 2026-12-30。',
            },
          ],
          table: {
            headers: ['你的需求', '推荐形态', '出处与备注'],
            rows: [
              ['临时打开一个本地 SWF', 'ruffle.rs/demo/', '网页点 Select File 直接放，免安装'],
              ['浏览仍在用 Flash 的老网站', 'Chrome / Firefox 扩展', 'Release 页提供扩展 zip 与未签名 Firefox .xpi'],
              ['在你自己网站嵌入老 Flash', '自托管 zip 或 @ruffle-rs/ruffle', '直接挂进前端静态资源，npm 包同步官方构建'],
              ['本地桌面看动画/玩老游戏', '桌面端（wgpu）', 'Win x86/x64、macOS 通用包、Linux、Flathub、Homebrew HEAD'],
              ['批量扫描 SWF 或无头截图', 'ruffle_scanner / exporter', '通过 Cargo 编译命令行工具，可导出 CSV 与 PNG'],
            ],
          },
          afterParagraphs: [
            '如果打算自己从源码编译，注意两点：Cargo.toml 要求 Rust 最低 1.100；PATH 里还必须有 java，用来构建 ActionScript 3 的内置类库。安卓客户端在独立仓库 ruffle-rs/ruffle-android 维护。',
          ],
        },
        {
          id: 'avm2-data',
          heading: '2. 拆开 avm2_report.json，看清 AS3 真实进度',
          paragraphs: [
            'README 对进度写得相当克制：“AS1、AS2、AS3 支持都还不错，但远远算不上做完。”好在每个 nightly 构建都会随包放出机器生成的 avm2_report.json，把 463 个类的 4,560 项追踪 API 点数算得明明白白。',
            '别光看 impl_points 那一个数。4,560 项里登记了 4,187 项（91.8%），真正完全缺失的是 373 项（8.2%，分布在未完成类的 354 条缺失成员记录中）。更关键的是，那 4,187 项里含了 436 项 stub_penalty（占位空实现），真正有实装逻辑的是 3,751 项（82.3%）；463 个类中有 337 个已经零缺失、零占位。',
            '这也解释了为什么老式 AS1/AS2 动画和多数休闲小游戏能直接跑，而流媒体、摄像头或复杂排版类 AS3 应用容易卡死。nightly-2026-12-30 里缺口最大的 10 个类如下：',
          ],
          table: {
            headers: ['ActionScript 3 类', '总点数', '已登记', '占位项', '缺失点数'],
            rows: [
              ['flash.net.NetStream', '63', '59', '47', '4'],
              ['flash.media.AVSegmentedSource', '51', '11', '0', '40'],
              ['flash.media.AVStream', '33', '4', '0', '29'],
              ['flash.system.Capabilities', '37', '35', '26', '2'],
              ['flash.media.Camera', '28', '26', '25', '2'],
              ['flash.media.Microphone', '24', '24', '23', '0'],
              ['flash.net.GroupSpecifier', '23', '0', '0', '23'],
              ['flash.net.NetGroup', '22', '1', '0', '21'],
              ['flash.text.engine.TextLine', '41', '37', '16', '4'],
              ['flash.globalization.CurrencyFormatter', '22', '22', '20', '0'],
            ],
          },
          afterParagraphs: [
            '就连最常用的 flash.display.Sprite 也留了尾巴：11 项全登记了，但 startTouchDrag() 和 stopTouchDrag() 仍是占位。只要某个 SWF 用到了摄像头、自适应分段视频流、P2P NetGroup 或精细的 Flash Text Engine 排版，翻车概率都不低。而且 API 实装也不等于行为和原版一模一样，仓库目前挂着 5,457 个开放 Issue 和 355 个开放 PR。',
          ],
        },
        {
          id: 'known-issues',
          heading: '3. 社区讨论最多的老毛病和系统限制',
          paragraphs: [
            '扫一遍 Ruffle 目前评论数最多的开放 bug，常见踩坑点集中在下面这些：',
          ],
          table: {
            headers: ['Issue', '评论数', '主要问题'],
            rows: [
              ['#12078', '31', 'Vyond 老版动画编辑器报错'],
              ['#671', '27', 'macOS 10.15+ 上 Chrome 兼容性问题'],
              ['#7196', '23', 'Arch32 环境触发浮点异常崩溃'],
              ['#19483', '19', '2025 年起的桌面版 exe 无法在 Windows 7 x64 运行'],
              ['#10386', '17', 'loadMovie() / unloadMovie() 行为与原版 Flash Player 有差异'],
              ['#6673', '17', '非标准采样率下 Sound.duration() 计算不准'],
            ],
          },
          afterParagraphs: [
            '如果某个动画在 v0.8.0 上报错，先拿当天最新的 nightly 测一遍再提单。项目每天都在合修复（单看 nightly-2026-12-30 就合了 Pixel Bender 回读、TextField.antiAliasType 和鼠标/触控舞台坐标修复，以及 BitmapData.threshold 提速）。但如果你还在用 Windows 7，新版桌面端已经跑不起来了（#19483）。',
          ],
        },
        {
          id: 'safety-license',
          heading: '4. Ruffle 安不安全？看懂许可、沙箱与下载源',
          paragraphs: [
            '搜索里经常有人问“is ruffle safe”。它和当年漏洞百出的 Adobe Flash Player 至少有三点硬区别：第一，用内存安全的 Rust 重写，先天减少了一大批旧 C++ 插件的内存越界漏洞；第二，网页 demo、浏览器扩展和自托管版都跑在浏览器 WebAssembly 沙箱里；第三，全部源码以 Apache-2.0 OR MIT 双许可公开（详见 LICENSE.md；GitHub API 之所以显示 NOASSERTION，大概率是因为两个许可全文写在同一个文件里）。',
            '安全还是得守住两条底线：安装包和浏览器扩展只从 README 列出的官方渠道下（ruffle.rs、GitHub Releases、Flathub、Chrome 或 Firefox 官方商店），而且只用最新正式版 v0.8.0 或最新 nightly，因为旧版本按 SECURITY.md 不会再收安全修复。另外沙箱挡不住社工：来路不明的 SWF 哪怕突破不了浏览器，照样能画个假登录框骗你输入。',
          ],
        },
        {
          id: 'scope-limits',
          heading: '5. 迁移老 Flash 存档前的两个提醒',
          paragraphs: [
            'Ruffle 本身不打包任何受版权保护的 SWF 游戏，也不是用来开发新游戏的“引擎”（不少人会把 ruffle game engine 当成 Godot 那类创作工具，其实它只负责播放现成 SWF）。如果要批量抢救老网站档案，先用网页 demo 或命令行 ruffle_scanner 扫一遍你自己的样本，再对照 nightly 的 AVM2 报告看看是否撞上流媒体或高级排版缺口。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/ruffle/', label: '查看 Ruffle 收录条目' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与独立重实现区别' },
        { href: '/zh/guides/classic-game-ports-pc-browser/', label: '经典游戏在浏览器与 PC 上的移植路线' },
        { href: '/zh/method/', label: 'Awesome REA 的来源审核方法' },
      ],
    },
  },
};
