// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const vetRecompGuide = {
  slug: 'guides/how-to-vet-a-recomp-repo/',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['forza-horizon1-reimagined', 'xc2-recomp', 'ff7recomp-android'],
  searchTerms: 'how to vet check safe game recompilation github repo prebuilt exe license playable 重编译 仓库 靠谱 判断 安全 许可证 避坑',
  locales: {
    en: {
      link: 'How to vet a recomp repo',
      title: 'How to Vet a Game Recomp Repo on GitHub (5-Min Check)',
      description: 'Five quick checks from 174 real repo reviews: inspect source, release ZIPs, tag licenses, dated bug lists, and OS security prompts before downloading.',
      eyebrow: 'Field Guide',
      h1: 'How to vet a game recomp repo on GitHub in five minutes',
      lead: 'Between December 1 and December 21, 2026, we reviewed 174 candidate entries for this directory. We listed 128 and skipped or closed 46. Most rejections happened in under five minutes, usually because the release ZIP or the tagged commit disagreed with the README.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own copy required. No runtime audit.',
      scopeText: 'Every game project mentioned below expects you to supply legally obtained original files. We inspect public source, tags, and release file lists; we do not compile or run submitted binaries.',
      figures: {
        flow: {
          src: '/guides/vet-recomp-flow-en.svg',
          width: 920,
          height: 430,
          alt: 'Five-step screening workflow covering source history, release contents, tag-level license, dated evidence, and data or OS safety checks.',
          caption: 'The exact order we walk through a repo. Failing steps 02, 03, or 05 ends the check early, even when the README sounds convincing.',
        },
        signals: {
          src: '/guides/vet-recomp-signals-en.svg',
          width: 920,
          height: 456,
          alt: 'Side-by-side table comparing five trustworthy signals against five warning signs seen in real GitHub recompilation reviews.',
          caption: 'Patterns pulled from our December 2026 review queue. Notice how good repos spend more words on what is broken than on hype.',
        },
      },
      sections: [
        {
          id: 'source',
          heading: '1. Open the code tree before reading the pitch',
          paragraphs: [
            'Game recompilation clips travel fast on YouTube and X. By the time a link lands in our queue, people are already asking for download buttons. Slow down and click the Code tab first.',
            'A serious repo has build files, C/C++/Rust source or translation tooling, and commits spread over time. A teaser repo has a glossy banner, a Discord invite, maybe a screenshot, and almost no code. If a repository only mirrors someone else’s fork without explaining what changed or who maintains it, close the tab.',
          ],
          figure: 'flow',
        },
        {
          id: 'releases',
          heading: '2. Check what actually ships in Releases',
          paragraphs: [
            'This is the single most common reason we skip a listing. A README can promise “no copyrighted files included, bring your own disc,” and still upload a ready-to-run ZIP containing a compiled commercial game executable or DLL built from translated game code.',
            'Do not take the bullet list at face value. Read the release notes, open the asset list, and glance at packaging scripts in the repo (things like release.py or GitHub Actions workflows). Across our 46 skipped or closed candidates in December 2026, 21 shipped prebuilt executables compiled from commercial game code, while two more either streamed game archives online or auto-loaded a bundled shareware package without asking for an owned copy.',
            'A cleaner pattern is a source-only repository or a launcher that compiles against your own disc locally on your machine. Even then, check the license and build instructions before running anything.',
          ],
        },
        {
          id: 'license',
          heading: '3. Read the LICENSE on the exact release tag',
          paragraphs: [
            'The green license badge on a GitHub home page only describes the default branch today. It says nothing about the ZIP published three weeks ago.',
            'In December 2026 we checked a console recomp where the V3 release script looked careful: it left generated game code out of the package. Checking the V3 tag itself told a different story. There was no LICENSE file on that tag. The MIT license only appeared on the default branch after V3 shipped. We held off on listing it.',
            'Before building from a tag or redistributing a fork, switch the GitHub branch dropdown to that exact tag and read the license file there. Also remember a basic rule: an MIT or GPL file only covers the author’s own code, never the original game, trademarks, artwork, or audio.',
          ],
        },
        {
          id: 'evidence',
          heading: '4. Separate “it boots” from “you can finish it”',
          paragraphs: [
            '“Playable” gets stretched into three completely different things online: reaching the title screen, surviving the intro level, and finishing the campaign. Treat any undated claim of “100% playable” as marketing until you see commit dates, version numbers, and an honest list of bugs.',
            'In practice, the repos we trust most sound slightly pessimistic. They name the exact game revision they tested, list the GPUs or headsets they did not test, and leave Issues open so players can report crashes. Three current listings in our catalog show what that looks like in real life:',
          ],
          cards: [
            {
              id: 'forza-horizon1-reimagined',
              note: 'Uses a local builder tied to your own 2012 copy. The maintainers flatly note low frame rates on Steam Deck, stutter on some NVIDIA setups, and occasional crashes.',
            },
            {
              id: 'xc2-recomp',
              note: 'Pins exact supported game updates (3.0.1 NA/EU, 3.0.0 JP) and calls out flickering distant clouds, extra GPU memory use, plus AVX2 and Vulkan 1.3 requirements.',
            },
            {
              id: 'ff7recomp-android',
              note: 'Explicitly rules out the Steam 2013 edition and flags GOG as untested. Even better, the author discloses that the AI-written app code has not had line-by-line review from an experienced human developer.',
            },
          ],
          afterParagraphs: [
            'GT3 Revisited does something similar for VR: it separates Meta Quest 3 (tested) from Quest 2, 3S, and Pro (untested), and admits some visual effects are approximations. That kind of specificity is hard to fake. A repo with zero known issues and a glowing promo video usually means nobody tested past minute ten.',
          ],
          figure: 'signals',
        },
        {
          id: 'safety',
          heading: '5. Walk away from risky setup steps',
          paragraphs: [
            'Unsigned hobby builds happen. Small indie maintainers often cannot pay for Windows or macOS code-signing certificates, and warning users about SmartScreen or Gatekeeper is normal.',
            'Asking users to turn off Windows Defender, add broad folder exclusions before compiling, or disable driver signature enforcement is a different line entirely. So are projects that tell you to extract protected console firmware, brute-force decryption keys, or unlock paid add-on content you did not buy. During December we passed on candidates for every one of those reasons.',
            'If a setup script demands administrator rights without explaining why, or tells you to lower OS protections to get a game running, wait until the maintainer fixes the build or skip the project altogether.',
          ],
        },
        {
          id: 'checklist',
          heading: 'A five-minute checklist you can reuse',
          paragraphs: [
            'Keep this short table open next to your browser the next time a hyped recomp link shows up in your feed:',
          ],
          table: {
            headers: ['Check', 'Where to look', 'Good sign', 'Stop sign'],
            rows: [
              ['Source code', 'Code tab & commit graph', 'Readable build scripts, active commits', 'README-only teaser or blank fork'],
              ['Release ZIP', 'Releases & packaging scripts', 'Source or local builder for your own copy', 'Compiled commercial game .exe or .dll'],
              ['License', 'Exact release tag dropdown', 'LICENSE file present at that tag', 'Badge only on main; missing on old tag'],
              ['Playability', 'README + open Issues', 'Exact patch level, test date, known crashes', '“100% playable” with no version or bug list'],
              ['Safety & data', 'Install guide', 'Bring your own legal files; OS stays intact', 'Disable antivirus, driver signing, or key tools'],
            ],
          },
        },
        {
          id: 'limits',
          heading: 'What this check does not prove',
          paragraphs: [
            'Reading public repos carefully catches lazy clones, bad licensing, and risky setup scripts. It is still not a security audit or legal advice. Even a clean GitHub repository with a clear MIT license can ship bugs, break save files, or have an unexpected dependency change in the next release.',
            'Whenever you see an entry in Awesome REA, treat the “Source checked” date as the day we read the linked commit and release list, nothing more. If an upstream repo shifts its license or starts bundling game binaries later, open a correction Issue or email us and we will re-check it.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/guides/recomp-status/', label: 'Recomp status by game' },
        { href: '/guides/xenoblade-chronicles-recomp/', label: 'Xenoblade Chronicles recomp by edition' },
        { href: '/method/', label: 'How Awesome REA checks sources' },
      ],
    },
    'zh-CN': {
      link: '5 分钟判断重编译仓库',
      title: '5 分钟判断一个 GitHub 重编译仓库靠不靠谱｜避坑清单',
      description: '归纳自 2026 年 12 月 174 条真实审核记录：从源码、Release 包体、版本标签许可、带日期的故障说明到系统安全提示，五步筛掉画饼与踩坑仓库。',
      eyebrow: '实战避坑',
      h1: '5 分钟判断一个 GitHub 重编译仓库靠不靠谱',
      lead: '2026 年 12 月 1 日到 21 日，我们按天审了 174 个候选项目：128 条收进目录，46 条跳过或关闭。大部分被刷掉的项目根本用不着五分钟——点开 Release 包或者切到对应 tag 看一眼，很快就能发现它和 README 写的不一样。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备正版拷贝，不做运行实测。',
      scopeText: '下文提到的游戏项目均要求用户自备合法获得的原版文件。我们只核对公开源码、版本标签和发布包文件列表，不编译也不运行投稿程序。',
      figures: {
        flow: {
          src: '/guides/vet-recomp-flow-zh.svg',
          width: 920,
          height: 430,
          alt: '按看源码、查发布包、对版本许可、看实证日期、查数据与安全五步筛查 GitHub 重编译仓库的流程图。',
          caption: '我们日常过筛仓库的固定顺序。第 2、3、5 步任一关没过就直接停手，首页介绍写得再动听也没用。',
        },
        signals: {
          src: '/guides/vet-recomp-signals-zh.svg',
          width: 920,
          height: 456,
          alt: '左右对照 5 组靠谱仓库特征与常见红旗信号的清单图。',
          caption: '从 2026 年 12 月审核队列里归纳出的常见差别。越靠谱的作者，往往把“哪里还会崩、哪些没测”写得越细。',
        },
      },
      sections: [
        {
          id: 'source',
          heading: '1. 先点开代码目录，别急着看宣传视频',
          paragraphs: [
            '一段老游戏原生 60 帧的视频在社交平台上很容易传疯，评论区一窝蜂都在问下载地址。冷静十秒，先看仓库的 Code 页面。',
            '正经干活的仓库里会有构建脚本、C/C++/Rust 源码或重编译工具，提交记录也是慢慢攒出来的。画饼仓库往往只有一张精修封面图、一个群链接，代码区空空荡荡。遇到那种匿名搬运别人仓库、又不交代改了什么的镜像，直接关掉省时间。',
          ],
          figure: 'flow',
        },
        {
          id: 'releases',
          heading: '2. 翻一下 Release 压缩包和打包脚本',
          paragraphs: [
            '这是我们跳过项目最多的一关。很多项目在 README 里写着“不包含任何版权文件，请自备光盘”，结果点开 Release 一看，压缩包里直接躺着用商业游戏代码编译好的 .exe 或 .dll。',
            '光看说明文字不够，顺手点开 Assets 文件清单，再搜一眼仓库里的打包脚本（比如 release.py 或 GitHub Actions 配置）。12 月我们跳过或关闭的 46 个候选里，有 21 个直接把商业游戏代码编译成的可执行文件打进了发布包；另有 2 个在网页端直接串流或自动加载打包好的游戏数据，压根不用玩家自备正版。',
            '相对干净的做法是只发源码，或者只发一个在本地读取你自己正版盘来构建的启动器。即便如此，跑之前还得接着看后面几步。',
          ],
        },
        {
          id: 'license',
          heading: '3. 核对“你下载那个 tag”里的 LICENSE',
          paragraphs: [
            'GitHub 首页右上角那个绿色许可证标签，只代表默认分支今天的状态，不代表三周前发布的那个压缩包。',
            '12 月我们碰过一个挺有意思的例子：它的 V3 打包脚本确实没把生成的游戏代码打进去，看着挺规矩。但把分支下拉框切到 V3 标签一看，当时压根没有 LICENSE 文件——MIT 授权是发完 V3 之后才补到默认分支上的。这种我们就暂时没收。',
            '如果你打算从某个具体 tag 拉源码编译或二次分发，切到那个 tag 确认里面真有授权文件。另外也别混淆概念：MIT 或 GPL 只管作者自己写的代码，永远不管原版游戏本体、商标、美术和音频。',
          ],
        },
        {
          id: 'evidence',
          heading: '4. 分清“能启动”“进菜单”和“能通关”',
          paragraphs: [
            '网上说“playable（可玩）”，其实至少有三种完全不同的意思：能亮标题画面、能打完新手关、能打到结局字幕。只要没写测试日期、没标游戏补丁号、也没有已知问题清单，那句“100% 完美可玩”先当口号听就行。',
            '有意思的是，我们在架项目里看着最让人放心的，往往都是“肯自己揭短”的仓库。它们会写清支持哪个区的更新补丁、哪些显卡或头显还没测，并且开着 Issues 让玩家报错。看三个现成例子：',
          ],
          cards: [
            {
              id: 'forza-horizon1-reimagined',
              note: '通过启动器在本地基于自备的 2012 年原版构建。团队直接写明 Steam Deck 帧率偏低、部分 NVIDIA 配置会卡顿，且偶有崩溃。',
            },
            {
              id: 'xc2-recomp',
              note: '精确写死支持的游戏更新号（美欧 3.0.1 / 日版 3.0.0），同时坦白远景云海闪烁、显存占用偏高，并标明需要 AVX2 和 Vulkan 1.3。',
            },
            {
              id: 'ff7recomp-android',
              note: '明确不支持 Steam 2013 版、GOG 版未测。更难得的是作者直接交代：应用里 AI 编写的代码还没经过资深开发者逐行审阅。',
            },
          ],
          afterParagraphs: [
            '《GT3 Revisited》的做法也类似：把 Quest 3（已测）和 Quest 2 / 3S / Pro（未测）拆开写，还承认部分画面特效只是近似模拟。这种细节很难靠编。如果一个仓库零已知问题、Issues 干干净净甚至关着，大概率还没人真正玩过头十分钟。',
          ],
          figure: 'signals',
        },
        {
          id: 'safety',
          heading: '5. 碰到让你关系统防护的，直接停手',
          paragraphs: [
            '个人开发者没钱买 Windows 或 macOS 代码签名证书很常见，安装时提醒一下系统弹窗（Gatekeeper 或 SmartScreen）本身算正常。',
            '但要是在教程里让你关掉 Windows 安全中心、编译前先把整个目录加进杀毒白名单、或者禁用驱动签名校验，性质就完全变了。同样需要直接绕开的，还有引导提取受保护固件、暴力算密钥，或者绕过付费解锁额外内容的项目——12 月我们因为这些原因跳过过好几个候选。',
            '只要脚本无缘无故索要管理员权限，或者非得让你降低系统安全级别才能启动，要么等作者修好构建方式，要么直接换别家。',
          ],
        },
        {
          id: 'checklist',
          heading: '一张可以照着打勾的 5 分钟速查表',
          paragraphs: [
            '下次刷到某个爆火的重编译链接，顺手按这张表过一遍：',
          ],
          table: {
            headers: ['核查项', '去哪看', '靠谱信号', '直接关页'],
            rows: [
              ['源码与提交', 'Code 页和提交记录', '构建脚本清晰、提交持续', '只有 README 画饼或匿名空壳'],
              ['发布包内容', 'Releases 和打包脚本', '纯源码或本地读正版盘构建', '直塞编好的商业游戏 .exe/.dll'],
              ['许可证', '切到具体 release tag', '该版本下就有完整 LICENSE', '只有首页徽章，旧 tag 没授权'],
              ['可玩程度', 'README + 开放 Issues', '有补丁号、日期和已知崩溃', '喊“100% 可玩”却无版本无 bug 表'],
              ['安全与数据', '安装说明', '自备合法拷贝，不动系统防护', '让你关杀毒、禁驱动签名或找密钥'],
            ],
          },
        },
        {
          id: 'limits',
          heading: '这套检查管不住什么',
          paragraphs: [
            '把这五步走完，能帮你挡掉大半偷懒搬运、授权含糊和乱改系统安全的坑，但它终归不是安全审计，也不是法律意见。哪怕一个 MIT 协议的干净仓库，下一版也可能引入新 bug、损坏存档，或者换进奇怪的第三方依赖。',
            '在本站看到任何条目的“来源复核日期”，都只代表我们那天读过对应的固定提交和发布文件清单。如果上游后来改了许可，或者在 Release 里塞进了游戏二进制，欢迎提交纠错 Issue 或直接发邮件告诉我们，我们会重新核对。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/guides/recomp-status/', label: '按游戏查看重编译进度' },
        { href: '/zh/guides/xenoblade-chronicles-recomp/', label: '异度神剑重编译版本对照' },
        { href: '/zh/method/', label: 'Awesome REA 的来源审核方法' },
      ],
    },
  },
};
