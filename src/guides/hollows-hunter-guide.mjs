// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const hollowsHunterGuide = {
  slug: 'guides/hollows-hunter-guide/',
  category: 'dev-tools',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  author: 'Jeff Xun',
  featuredProjects: ['hollows-hunter'],
  searchTerms: 'hollows hunter hollows_hunter pe-sieve comparison usage flags hooks shellc loop etw HH_ETWProfile.ini v0.4.1.1 0.4.1.3 windows 内存扫描 进程注入 检测',
  locales: {
    en: {
      link: 'Hollows Hunter vs PE-sieve guide',
      title: 'Hollows Hunter vs PE-sieve: Flags, ETW & Detection Limits',
      description: 'Checked against Hollows Hunter v0.4.1.1 and master (0.4.1.3): PE-sieve relation, default flags that miss hooks/shellcode, /etw setup, and known limits.',
      eyebrow: 'Tool Guide',
      h1: 'Hollows Hunter vs PE-sieve: which flags matter, /etw setup, and passive scan limits',
      lead: 'If you run hollows_hunter64.exe with no flags and see zero detections, you may have just left half the scanner turned off. Hollows Hunter (hasherezade/hollows_hunter, BSD-2-Clause, 2,461 stars) wraps PE-sieve to scan many Windows processes at once, yet its default profile keeps inline hook detection off (no_hooks = true) and leaves shellcode scanning disabled unless you opt in. Another surprise: the latest GitHub Release is still v0.4.1.1 from September 2025, while master sits 38 commits ahead at internal version 0.4.1.3.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Windows only. Authorized hosts and isolated labs only.',
      scopeText: 'Every flag, default value, commit count, and quote below comes from hasherezade/hollows_hunter v0.4.1.1 and master (cd694375bbc8), hasherezade/pe-sieve (79ef34e2a3b6), hh_params.cpp, params_info/params.h, etw_settings.cpp, and issues #3 and #24 checked December 28, 2026.',
      figures: {
        overview: {
          src: '/guides/hollows-hunter-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column diagram comparing Hollows Hunter vs PE-sieve: multi-process wrapper vs single-PID engine, 38 unreleased commits between v0.4.1.1 and master 0.4.1.3, and opt-in scan flags plus /loop and /etw limits.',
          caption: 'Hollows Hunter architecture, release lag, and default scan blind spots. Checked December 28, 2026.',
        },
      },
      sections: [
        {
          id: 'family',
          heading: '1. Hollows Hunter vs PE-sieve: wrapper and engine, not rivals',
          paragraphs: [
            'Both tools come from hasherezade under BSD-2-Clause and target Windows exclusively. PE-sieve (3,994 stars) is the lightweight passive scanner engine meant to inspect one process ID at a time, shipped as an EXE or a DLL with a C API (also packaged on Scoop and Chocolatey). Hollows Hunter (2,461 stars, also on Chocolatey) embeds PE-sieve as a git submodule to scan selected groups of processes or the entire system.',
            'Choose PE-sieve when another tool already gives you a target PID or you want to integrate its DLL API directly. Choose Hollows Hunter when you want to filter by process name (/pname), creation window (/ptimes), or architecture (/arch on master), scan repeatedly (/loop), watch ETW events (/etw), or dump everything across a lab VM. A third sibling in the same family, MalUnpack, focuses on quick unpacking of a single supplied sample.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'hollows-hunter',
              note: 'Catalog entry tracks v0.4.1.1 (2025-09-13, BSD-2-Clause). Master has moved 38 commits ahead to 0.4.1.3 (last push 2026-11-08).',
            },
          ],
        },
        {
          id: 'release-vs-master',
          heading: '2. Release v0.4.1.1 vs master (0.4.1.3): check which binary you have',
          paragraphs: [
            'Do not assume a tutorial flag exists in the downloaded zip. The latest prebuilt GitHub Release is v0.4.1.1 (September 13, 2025), whereas master carries 38 newer commits through November 8, 2026. Version header hh_ver_short.h already reads 0.4.1.3, and the PE-sieve submodule sits past PE-sieve 0.4.1.5.',
          ],
          table: {
            headers: ['Detail', 'GitHub Release v0.4.1.1', 'master tip (cd694375, Nov 2026)'],
            rows: [
              ['Internal version', 'v0.4.1.1 (Sep 13, 2025)', '0.4.1.3 (hh_ver_short.h)'],
              ['PE-sieve submodule', 'PE-sieve v0.4.1.1 (2025-09-13)', '79ef34e2 (Nov 8, 2026; past 0.4.1.5)'],
              ['Process arch filter', 'Not present', '/arch filters all / 32-bit / 64-bit (Jun 1, 2026)'],
              ['Symbol download flag', 'Not present', '/sym added May 29, 2026'],
              ['DLL hijack hardening', 'Added in v0.4.1.1', 'Kept (SetDefaultDllDirectories in main.cpp)'],
              ['Distribution', '32/64-bit exe, zip, and dll.zip + Chocolatey', 'Source build only (recursive clone)'],
            ],
          },
          afterParagraphs: [
            'If you compile from source, use git clone --recursive so pe-sieve, libpeconv, paramkit, and krabsetw come down cleanly. Prebuilt releases also bundle hollows_hunter32_dll.zip and hollows_hunter64_dll.zip alongside the standalone executables.',
          ],
        },
        {
          id: 'default-flags',
          heading: '3. Why plain runs miss detections: read the defaults in hh_params.cpp',
          paragraphs: [
            'Running Hollows Hunter with zero arguments prints “Default scan deployed.” That default runs fast and quiet on clean hosts, but hh_params.cpp explicitly initializes no_hooks = true, cache_mode = CACHE_AUTO, and results_filter = SHOW_SUSPICIOUS. Hook scanning, shellcode scanning, obfuscation checks, and thread call-stack scans all require explicit flags.',
          ],
          table: {
            headers: ['Flag', 'What it turns on (from params.h / pe_sieve_types.h)', 'Practical caveat'],
            rows: [
              ['/hooks', 'Inline hooks and in-memory patches (sets no_hooks = false)', 'Off by default; raises noise from legitimate detours'],
              ['/shellc A', 'Shellcode via patterns OR stats (P=patterns, S=stats, B=both)', 'Needed for headerless injected code chunks'],
              ['/obfusc', 'High/low-entropy encrypted areas (strong, weak, or any)', 'Useful for sleeping/packed regions; expect false positives'],
              ['/threads', 'Thread callstack scan (incl. sleeping beacons)', 'Best paired with /sym on master for symbol resolution'],
              ['/iat', 'Import Address Table hook check (0–3 filter levels)', 'Filter clean system modules to cut benign noise'],
              ['/data', 'Scan non-executable pages (0–5 modes)', 'Inaccessible modes force /refl (process reflection) on'],
              ['/dnet / /imp / /dmode', '.NET skip policy, import recovery, PE dump mode', 'Use realign dump mode for unpacked in-memory PEs'],
              ['/ptimes N', 'Skip processes started >= N seconds before scan', 'Handy in labs to focus on freshly spawned processes'],
            ],
          },
          afterParagraphs: [
            'Those missing flags explain recurring complaints in GitHub issue #24. In November 2025, hasherezade replied that most Atomic Red Team checks fall outside process injection entirely (like UAC bypass or credential theft), while advanced injection tests need explicit flags such as /hooks or /shellc. In April 2026, a user reported that an old Emotet V3 sample went undetected; adding /shellc A let Hollows Hunter detect and dump the headerless payload, and the user confirmed it worked in May 2026.',
          ],
        },
        {
          id: 'loop-vs-etw',
          heading: '4. Continuous monitoring: /loop vs 64-bit /etw',
          paragraphs: [
            'A one-shot scan can miss malware that injects briefly or exits before you hit Enter. Hollows Hunter offers two continuous modes, and both turn module caching on automatically when /cache stays at its default A (CACHE_AUTO):',
            '/loop repeats the scan continuously. Point it at a single process name (/pname) when testing in a sandbox, because looping over every process on the system eats noticeable CPU and memory once caching grows.',
            '/etw runs Hollows Hunter as an Event Tracing for Windows listener instead of blind polling. Per main.cpp, it requires a 64-bit MSVC build (compiled out on 32-bit or _MSC_VER < 1900) and Administrator privileges. On startup it reads HH_ETWProfile.ini from the working directory, toggling five booleans defined in etw_settings.cpp: WATCH_PROCESS_START, WATCH_IMG_LOAD, WATCH_ALLOCATION, WATCH_TCP_IP, and WATCH_OBJ_MGR. If the file is missing or has no recognized keys, initProfile() enables all five and saves the ini; /etw only exits with “profile is empty” when you explicitly turn all five off.',
          ],
        },
        {
          id: 'passive-limits',
          heading: '5. What passive memory scanning cannot do',
          paragraphs: [
            'As hasherezade noted in issue #3, PE-sieve is a passive scanner: it never hooks the target process’s Windows APIs. That means it cannot intercept the exact moment when CreateRemoteThread or NtUnmapViewOfSection executes. If you need call-time interception, you need a debugger or an ETW/kernel sensor built for that job.',
            'Handle active response flags carefully. Passing /suspend or /kill acts on whatever Hollows Hunter marks suspicious, which can freeze benign apps if /hooks or aggressive /shellc modes trigger false positives. During triage, combine /ofilter (to avoid dumping gigabytes), /uniqd (timestamped folders so runs do not overwrite each other), and /json with /jlvl first. Also match bitness: main.cpp warns if a 32-bit scanner runs on 64-bit Windows.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/hollows-hunter/', label: 'View Hollows Hunter catalog entry' },
        { href: '/guides/open-source-re-toolchain-map/', label: 'Open-source RE toolchain map' },
        { href: '/guides/hermes-decomp-guide/', label: 'hermes-decomp & HBC guide' },
        { href: '/categories/dev-tools/', label: 'Browse all developer & security tools' },
      ],
    },
    'zh-CN': {
      link: 'Hollows Hunter 与 PE-sieve 指南',
      title: 'Hollows Hunter vs PE-sieve：参数、ETW 与漏检原因',
      description: '依据 Hollows Hunter v0.4.1.1 与 master（0.4.1.3）核对：讲清与 PE-sieve 的分工、默认关闭 hooks/shellcode、/etw 配置及被动扫描边界。',
      eyebrow: '工具指南',
      h1: 'Hollows Hunter 与 PE-sieve 指南：默认漏检开关、/etw 配置与被动边界',
      lead: '直接双击或裸跑 hollows_hunter64.exe 没报异常，很多时候只是你没打开对应的检测开关。Hollows Hunter（hasherezade/hollows_hunter，BSD-2-Clause，2,461 星）在 PE-sieve 外面套了一层多进程调度壳，但源码默认把内联钩子检测关了（no_hooks = true），shellcode 和线程调用栈也要手动加参数。另外有个容易踩的坑：GitHub 最新正式包还停在 2025 年 9 月的 v0.4.1.1，而 master 分支已经往前跑了 38 个提交，内部版本到了 0.4.1.3。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '仅限 Windows，只用于自有实验机或获授权的应急取证环境。',
      scopeText: '下文所有参数、默认值、提交差和作者原意均核对自 hasherezade/hollows_hunter v0.4.1.1 与 master（cd694375bbc8）、hasherezade/pe-sieve（79ef34e2a3b6）、hh_params.cpp、params_info/params.h、etw_settings.cpp 及 Issue #3、#24，核查日期 2026-12-28。',
      figures: {
        overview: {
          src: '/guides/hollows-hunter-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏总览图：Hollows Hunter 与 PE-sieve 的封装关系、v0.4.1.1 发布包与 master 0.4.1.3 领先 38 个提交的差距，以及默认关闭 hooks/shellcode、/loop 与 /etw 监听边界。',
          caption: 'Hollows Hunter 的家族定位、发布滞后与默认开关盲区。快照核对日期：2026-12-28。',
        },
      },
      sections: [
        {
          id: 'family',
          heading: '1. Hollows Hunter 和 PE-sieve 是上下层关系，别二选一混淆',
          paragraphs: [
            '两个项目都由 hasherezade 维护，都是 BSD-2-Clause 许可，也都只支持 Windows。PE-sieve（3,994 星）是底层单进程被动扫描引擎，一次只按一个 PID 扫，既提供 EXE 也提供 DLL API（Scoop 和 Chocolatey 都能装）；Hollows Hunter（2,461 星，Chocolatey 有收录）把 PE-sieve 作为子模块嵌进来，负责按条件批量挑选进程或扫全机。',
            '如果你手里已经拿到目标 PID，或者打算在自己的程序里调 DLL 接口，直接用 PE-sieve。如果要按进程名（/pname）、创建时间（/ptimes）或位数（master 的 /arch）筛选，或者需要 /loop 循环监控、/etw 事件触发、在沙箱里全机转储，就用 Hollows Hunter。同家族还有一个 MalUnpack，专攻单个样本的快速脱壳。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'hollows-hunter',
              note: '本站条目快照记的是 v0.4.1.1（2025-09-13，BSD-2-Clause）；master 已领先 38 个提交至 0.4.1.3（最近推送 2026-11-08）。',
            },
          ],
        },
        {
          id: 'release-vs-master',
          heading: '2. 正式包 v0.4.1.1 和 master（0.4.1.3）差了 38 个提交',
          paragraphs: [
            '照着别人的命令敲参数却报不认识，多半是版本对不上。Release 页面最新的预编译包还是 2025 年 9 月 13 日的 v0.4.1.1，但 master 到 2026 年 11 月 8 日已经多了 38 个提交：hh_ver_short.h 升到 0.4.1.3，子模块 PE-sieve 也已经越过了 0.4.1.5。',
          ],
          table: {
            headers: ['对比项', 'GitHub Release v0.4.1.1', 'master 分支（cd694375，2026-11）'],
            rows: [
              ['内部版本号', 'v0.4.1.1（2025-09-13）', '0.4.1.3（hh_ver_short.h）'],
              ['内置 PE-sieve', 'PE-sieve v0.4.1.1（2025-09-13）', '79ef34e2（2026-11-08，晚于 0.4.1.5）'],
              ['按位数过滤', '没有', '新增 /arch（全选 / 仅 32 位 / 仅 64 位）'],
              ['符号自动下载', '没有', '2026-05-29 新增 /sym'],
              ['防 DLL 劫持', 'v0.4.1.1 起加入', '保留（main.cpp 设 SetDefaultDllDirectories）'],
              ['获取方式', '32/64 位 exe、zip、dll.zip 与 Chocolatey', '需 recursive clone 自行编译'],
            ],
          },
          afterParagraphs: [
            '打算自己编译记得带 --recursive，把 pe-sieve、libpeconv、paramkit 和 krabsetw 一起拉下来。现成 Release 里除了独立可执行文件，还额外打包了 hollows_hunter32_dll.zip 和 hollows_hunter64_dll.zip。',
          ],
        },
        {
          id: 'default-flags',
          heading: '3. 为什么裸跑容易“漏检”？看源码默认关了什么',
          paragraphs: [
            '不加参数直接跑时，控制台会打出 “Default scan deployed.”。这套默认配置胜在干净机器上跑得快、误报少，但翻开 hh_params.cpp 就能看到：no_hooks = true（默认不扫钩子）、cache_mode = CACHE_AUTO、results_filter = SHOW_SUSPICIOUS。想抓内联钩子、无头 shellcode、加密区或休眠线程调用栈，全部得自己加参数。',
          ],
          table: {
            headers: ['参数', '开启的能力（对照 params.h / pe_sieve_types.h）', '实战注意事项'],
            rows: [
              ['/hooks', '内联钩子与内存补丁（把 no_hooks 改成 false）', '默认关闭；开启后合法软件的 hook 也会报'],
              ['/shellc A', '特征或统计抓 shellcode（P 特征 / S 统计 / B 同时）', '对没有 PE 头的注入代码块很关键'],
              ['/obfusc', '高/低熵加密区域（强加密、弱加密或全部）', '配合排查可疑休眠区，注意误报'],
              ['/threads', '扫描线程调用栈（含休眠 beacon 类特征）', '在 master 上可搭配 /sym 补符号'],
              ['/iat', '检测导入表（IAT）钩子（0–3 过滤级）', '可过滤未篡改系统模块降噪'],
              ['/data', '扫描非可执行数据页（0–5 模式）', '选不可读页模式会自动强开 /refl 进程反射'],
              ['/dnet / /imp / /dmode', '.NET 跳过策略、导入表重建与转储模式', '内存解包出的 PE 常选 realign 模式'],
              ['/ptimes N', '跳过早于启动前 N 秒创建的进程', '沙箱复现时只盯新起进程很好用'],
            ],
          },
          afterParagraphs: [
            '这也直接回应了开放 Issue #24 里的反复追问：作者在 2025-11 回复说，原子红队里大半测例（比如 UAC 绕过、凭据窃取）根本不是进程注入，本身不在工具职责内，其余注入测例则要显式开 /hooks 或 /shellc；2026-04 有用户反馈抓不到老版 Emotet V3（无 PE 头注入），作者演示补上 /shellc A 后可以检测并转储，提问者次月也回复确认解决了。',
          ],
        },
        {
          id: 'loop-vs-etw',
          heading: '4. 持续监控：/loop 轮询和 64 位 /etw 怎么选',
          paragraphs: [
            '遇到闪现即退的进程，单次快照很容易扑空。Hollows Hunter 提供两种持续模式，而且在默认 /cache A（CACHE_AUTO）下，两种模式都会自动开启模块缓存提速：',
            '/loop 会不断重复扫描。沙箱分析时最好配合 /pname 锁住单个目标进程名；要是全机无差别 /loop，再加上缓存随时间涨大，CPU 和内存开销会很明显。',
            '/etw 则是把工具变成 ETW 事件监听器。看 main.cpp 的编译条件就知道：只支持 64 位 MSVC 构建（32 位或 _MSC_VER < 1900 直接禁用），而且必须管理员权限运行。启动时会读当前目录的 HH_ETWProfile.ini，里面对应 etw_settings.cpp 的 5 个布尔开关：WATCH_PROCESS_START、WATCH_IMG_LOAD、WATCH_ALLOCATION、WATCH_TCP_IP 和 WATCH_OBJ_MGR。文件不存在或没有可识别的键时，initProfile() 会默认全开 5 项并写回 ini；只有手动把 5 项全关，/etw 才会报“profile is empty”退出。',
          ],
        },
        {
          id: 'passive-limits',
          heading: '5. 被动扫描做不到的事，以及现场使用习惯',
          paragraphs: [
            '作者在开放 Issue #3 里讲得很明白：PE-sieve 属于被动内存扫描，不往目标进程里挂 API 钩子，因此没法在注入发生的那一刻拦下来。要抓精确调用时机，得上调试器或者内核/ETW 行为监控。',
            '还有两个现场习惯能少踩坑：一是别一上来就加 /suspend 或 /kill，开着 /hooks 或激进 /shellc 时误判可能直接冻结正常业务；初筛先用 /ofilter 控制转储体积、/uniqd 按时间戳建目录防覆盖、/json 配 /jlvl 留报告。二是记得匹配系统位数，main.cpp 在 64 位系统跑 32 位扫描器时会在控制台打印警告。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/hollows-hunter/', label: '查看 Hollows Hunter 收录条目' },
        { href: '/zh/guides/open-source-re-toolchain-map/', label: '开源逆向工程工具链地图' },
        { href: '/zh/guides/hermes-decomp-guide/', label: 'hermes-decomp 与 HBC 指南' },
        { href: '/zh/categories/dev-tools/', label: '浏览全部开发与安全工具' },
      ],
    },
  },
};
