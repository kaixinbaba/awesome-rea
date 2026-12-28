// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const kunaVsGhidraGuide = {
  slug: 'guides/kuna-vs-ghidra/',
  category: 'dev-tools',
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  author: 'Jeff Xun',
  featuredProjects: ['kuna'],
  searchTerms: 'kuna vs ghidra kuna rea decompiler rust wasm ghidra 12.1.2 12.2 cli mcp auto fast aggressive mpengine 反编译器 对比 扩展 插件',
  locales: {
    en: {
      link: 'Kuna vs Ghidra 12 comparison',
      title: 'Kuna vs Ghidra 12: CLI, Plugin Limits & v1.1025 Check',
      description: 'Checked against Kuna v1.1025 (2026-12-26) and Ghidra 12.2: CLI vs GUI plugin, why Kuna skips MCP, four speed modes, 19MB timing data, and real gaps.',
      eyebrow: 'Tool Comparison',
      h1: 'Kuna vs Ghidra 12: when the Rust decompiler helps, and where stock Ghidra wins',
      lead: 'You do not have to pick one and delete the other. Kuna (Noelo-Lab/kuna, Apache-2.0, 1,386 stars) started as a Rust port of Ghidra’s C++ decompiler core and now cuts scheduled nightly releases (skipping quiet days) as a single CLI binary, a browser WebAssembly build, and a drop-in Ghidra extension. Stock Ghidra (latest release 12.2, 104,193 stars, Apache-2.0) remains the full Java GUI, loader suite, and multi-user analysis platform. Below is what changed by v1.1025 (December 26, 2026), what the “19 MB in under 3 minutes” claim actually measured, and which features break or stay missing in the plugin.',
      readTime: '7 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Docs and GitHub evidence only. No local decompile benchmark run here.',
      scopeText: 'Every figure, flag, release asset, and open bug below comes from Noelo-Lab/kuna v1.1025 (commit 5e8f99d69ea1), docs/modes.md, docs/ghidra-integration.md, docs/cli.md, issue #510, and NationalSecurityAgency/ghidra releases checked December 28, 2026.',
      figures: {
        overview: {
          src: '/guides/kuna-vs-ghidra-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column comparison of Kuna v1.1025 vs Ghidra 12.2: standalone CLI/WASM and Ghidra 12.1.2 plugin lock, size-based auto/reliable/aggressive/fast mode thresholds, and issue #510 19MB timing alongside wire-mode gaps.',
          caption: 'Key tradeoffs between Kuna v1.1025 and stock Ghidra 12.2. Snapshot checked December 28, 2026.',
        },
      },
      sections: [
        {
          id: 'positioning',
          heading: '1. Treat Kuna as a fast backend or CLI, not a full Ghidra replacement',
          paragraphs: [
            'Ghidra is two different things stitched together: a large Java application (loaders, analyzers, listings, type archives, collaboration tools, scripting) and a separate native C++ child process named decompile. Kuna replaces that decompiler side in Rust and wraps its own loaders and analyzers inside kuna-analysis so it can also run without Java at all.',
            'That split explains why researchers run both. If you want an interactive GUI project database, type editing, BSim signature matching, and years of community scripts, open Ghidra. If you want a single binary that dumps C, headers, and assembly for a coding agent or CI pipeline, or private WASM decompilation at decompile.run, grab Kuna.',
            'Note the doc drift inside the Kuna repo before trusting old summaries: README still links v1.157 in its Ghidra install step and the top half of docs/missing-ghidra-analyses.md still flags DWARF and demangling as gaps, while the actual v1.1025 release is live and decompiler/crates/kuna-analysis/src/analyzers/ now holds 30 analysis modules including dwarf, demangle, entry, pdb, objc, swift, rtti, fid, flirt, pclntab, and android_jni.',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'kuna',
              note: 'Catalog entry still lists v1.997 (checked 2026-11-13). Upstream moved to v1.1025 on 2026-12-26 (nightly 06:00 UTC job; skips days with no merges).',
            },
          ],
        },
        {
          id: 'feature-table',
          heading: '2. Side-by-side: Kuna v1.1025 vs stock Ghidra 12.2',
          paragraphs: [
            'Every row below reflects upstream release notes and source files checked December 28, 2026. Notice that Kuna deliberately ships without an MCP server; its README argues that running an MCP server is slower and less efficient than dumping .c, .h, and .asm files once with kuna decompile-project for an agent to grep and read.',
          ],
          table: {
            headers: ['Area', 'Kuna v1.1025 (Dec 26, 2026)', 'Stock Ghidra (12.2, Oct 22, 2026)'],
            rows: [
              ['License & stars', 'Apache-2.0 · 1,386 stars · 24 open issues (+84 open PRs)', 'Apache-2.0 · 104,193 stars'],
              ['Release cadence', 'Scheduled 06:00 UTC nightly (skips quiet days; MAJOR.MINOR)', 'Milestone & patch releases (12.1.2–12.1.4 Jun–Sep, 12.2 Oct 2026)'],
              ['Runtime & packaging', 'Single Rust binary with embedded SLEIGH specs; airgapped', 'JVM desktop app + native C++ decompile process'],
              ['AI agent workflow', 'CLI export (decompile-project) + kuna install-skill; no MCP', 'Via PyGhidra, headless scripts, or third-party MCP bridges'],
              ['Browser option', 'Client-side WebAssembly at decompile.run', 'No official browser build'],
              ['Ghidra GUI pairing', 'Zip locked to Ghidra 12.1.2; 12.1.3/12.1.4/12.2 need Install Anyway (unverified)', 'Native built-in decompiler matches exact release'],
              ['Managed code', 'Separate JVM engine (class, jar, DEX, APK; Vineflower corpus)', 'Handles JVM/Dalvik via p-code (not Vineflower-style Java source)'],
              ['Linux portability', 'Ships glibc and static musl builds (~1/5 slower on musl)', 'Built against supported host libc environments'],
            ],
          },
          afterParagraphs: [
            'One neat packaging detail in the KunaDecompiler Ghidra zip: on Linux it bundles both kuna_ghidra (glibc) and kuna_ghidra_static (musl). At load time the plugin tests kuna_ghidra --version and falls back automatically on hosts with older or absent glibc (such as Ubuntu 20.04, Debian 11, RHEL 8, Alpine, or NixOS); docs note the static build is about a fifth slower for byte-identical output. Note also that integrations/ghidra/KunaDecompiler/README.md still calls 12.1.2 “currently” the latest stable Ghidra, even though 12.1.3, 12.1.4, and 12.2 have since shipped. For headless Ghidra (PyGhidra or similar), you can swap the native decompile binary directly and check for the /* Kuna v... */ header comment.',
          ],
        },
        {
          id: 'modes',
          heading: '3. The four CLI modes: why auto silently switches behavior by file size',
          paragraphs: [
            'If two binaries behave differently without you changing a flag, check their byte sizes. Unless you pass --mode explicitly, Kuna uses auto, which picks a preset from the raw input size and applies ctypes=on across every tier. By contrast, passing --mode reliable explicitly leaves catalog defaults untouched, so binaries print Ghidra-style int4 and float8 spellings rather than C types.',
          ],
          table: {
            headers: ['Mode / threshold', 'What changes', 'When to pick it'],
            rows: [
              ['auto (< 512,000 B)', 'Selects aggressive + ctypes=on', 'Default on small tools, CTF samples, or firmware snippets'],
              ['auto (512,000 to 2,097,151 B)', 'Selects reliable + ctypes=on', 'Default on mid-sized binaries with balanced speed'],
              ['auto (>= 2,097,152 B)', 'Selects fast + ctypes=on + 10s fn limit', 'Default on large apps and DLLs to bound latency'],
              ['reliable (explicit)', 'Empty override list (keeps int4/float8)', 'Stable baseline for comparisons and regression tests'],
              ['aggressive (explicit)', 'Turns on default-off passes (AIF, addrtable, ARM entry)', 'Readability ceiling; slower and can over-recover'],
              ['fast (explicit)', 'listing=off, funcstart_patterns=off, aif=off, fast_funcdisc=on', 'Fast bulk export; may miss indirect-only functions'],
            ],
          },
          afterParagraphs: [
            'Even aggressive deliberately keeps ten options off because they hurt readability, speed, or precision under 500 KiB: dwarf_lines, formatstring full (a second full decompile pass that cost +43.7% to +77.5% on measured binaries), msvcstrappend, bejoin, regsigned, regionedgeorder, libgccsigs, importtestedarg, jnicalls, and x86listingswitch. Turn any of them on per run with --option <name> on. On JVM, jar, DEX, and APK inputs, --mode is accepted but ignored because those presets only target native options; use --option jvm_* instead.',
          ],
        },
        {
          id: 'benchmark-check',
          heading: '4. Checking the “19 MB in under 3 minutes” number',
          paragraphs: [
            'Kuna’s README cites decompiling a 19 MB binary in under 3 minutes, pointing to issue #510 (September 12, 2026). Open that comment and the context matters immediately: the user who filed the issue (dobin) ran a locally built binary (not v1.1025) with kuna decompile-graph data/mpengine.dll --jobs 10 across 35,333 functions, and a handful of heavy functions tripped the per-function wall-clock watchdog.',
          ],
          table: {
            headers: ['Run on mpengine.dll (--jobs 10)', 'Functions & progress', 'Wall time (real)', 'Watchdog timeouts'],
            rows: [
              ['Default (10s cap)', '35,333 (done log: 1m59s)', '2m35.3s (18m25.9s CPU)', '7 functions skipped'],
              ['--max-fn-seconds 20', '35,333 (done log: 2m11s)', '2m45.4s (18m23.7s CPU)', '4 functions skipped'],
              ['--mode aggressive --max-fn-seconds 20', '36,046 (done log: 3m22s)', '4m16.8s (33m01.4s CPU)', '4 functions skipped'],
            ],
          },
          afterParagraphs: [
            'That is genuinely fast for a 35k-function DLL, and the CLI helpfully prints which addresses timed out so you can rerun those alone with --max-fn-seconds 0. Still, do not read “under 3 minutes” as a single-threaded run, a v1.1025 measurement, or zero skipped functions. Also note that auto selects fast for files 2 MiB and larger, using fast_funcdisc rather than exhaustive prologue scanning; on Kuna’s own private PE test case, fast exported 3,140 bodies in 445 seconds with 13 isolated failures, while the non-fast run remained unfinished after 936 seconds.',
          ],
        },
        {
          id: 'gaps-and-risks',
          heading: '5. Real gaps in the Ghidra plugin and daily-build risks',
          paragraphs: [
            'Because the Ghidra GUI owns the program database and speaks a pull-only wire protocol to kuna_ghidra, some features degrade cleanly instead of crashing. Per docs/ghidra-integration.md, expect these gaps when swapping Kuna inside Ghidra:',
            'Missing or deferred wire features: structureGraph (breaks FunctionGraph nested layout only), the four BSim signature commands (Kuna has the engine code, not the wire commands), overlay address spaces, Java-side getStringData charset decoding, and remote setCallFixup tags (remote_provider.rs decodes every remote function with func_inject_id: -1). Load-time formatstring static resolution also stays off on the wire because Kuna never opens the binary itself.',
            'Development pace brings its own caveat. Most commits on main carry the [AUTOMATED] prefix, written by LLM agents optimizing against DecBench and guarded by 675/675 datatest parity plus stage, JVM, and ghidra-sim suites. Even with those gates, bugs still land in daily builds: as of December 28, 2026, open issues include #2576 (a panic in p3_dataflow/subflow on v1.1025, filed December 27) and #2589 (incorrect disassembly, filed December 28). Keep stock Ghidra one checkbox away in File > Configure > Miscellaneous and double-check load-bearing branches against disassembly.',
            'Do not confuse Kuna with r2ghidra either: r2ghidra (LGPL-3.0-only) embeds Ghidra’s decompiler inside radare2, whereas Kuna is an independent Rust engine aimed at standalone CLI workflows and Ghidra replacement.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/kuna/', label: 'View Kuna catalog entry' },
        { href: '/projects/r2ghidra/', label: 'View r2ghidra (Ghidra inside radare2)' },
        { href: '/guides/open-source-re-toolchain-map/', label: 'Open-source RE toolchain map' },
        { href: '/categories/dev-tools/', label: 'Browse all developer & security tools' },
      ],
    },
    'zh-CN': {
      link: 'Kuna 与 Ghidra 12 对比',
      title: 'Kuna vs Ghidra 12：CLI、扩展缺口与 v1.1025 核查',
      description: '依据 Kuna v1.1025（2026-12-26）与 Ghidra 12.2 核对：对比定位差异、为何不做 MCP、四档文件大小模式、19MB 计时条件及扩展已知缺口。',
      eyebrow: '工具对比',
      h1: 'Kuna vs Ghidra 12：什么时候换 Rust 反编译器，什么时候留在原版',
      lead: '这两个工具不用二选一。Kuna（Noelo-Lab/kuna，Apache-2.0，1,386 星）最初是从 Ghidra 的 C++ 反编译核心移植到 Rust 的，目前按每晚 06:00 UTC 定时打包（无新合入则跳过），既能当单文件命令行和浏览器本地 WASM 用，也能打成扩展塞进 Ghidra 界面里。原版 Ghidra（最新正式版 12.2，104,193 星，Apache-2.0）依然是完整的 Java 分析器、类型库与协作桌面套件。下文按 v1.1025（2026-12-26）一手资料，拆开讲清三件事：功能差异、那组“19 MB 不到 3 分钟”到底怎么测出来的，以及替换后端后少了哪些功能。',
      readTime: '约 7 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '只依据公开文档与 GitHub 源码核对，未做本机反编译测速。',
      scopeText: '下文版本号、参数阈值、实测耗时和开放 Issue 均来自 Noelo-Lab/kuna v1.1025（commit 5e8f99d69ea1）、docs/modes.md、docs/ghidra-integration.md、docs/cli.md、Issue #510 以及 NationalSecurityAgency/ghidra 发布页，核查日期 2026-12-28。',
      figures: {
        overview: {
          src: '/guides/kuna-vs-ghidra-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏对照图：Kuna v1.1025 与原版 Ghidra 12.2 的定位与扩展锁定、按文件体积切档的 auto/reliable/aggressive/fast 策略、Issue #510 实测数据与扩展模式已知缺口。',
          caption: 'Kuna v1.1025 与原版 Ghidra 12.2 的核心取舍。快照核对日期：2026-12-28。',
        },
      },
      sections: [
        {
          id: 'positioning',
          heading: '1. 先看清分工：Kuna 替的是反编译核，不是整套 Ghidra',
          paragraphs: [
            'Ghidra 本身由两块拼成：外面是庞大的 Java 桌面程序（加载器、分析器、数据库、界面和协作），里面通过标准输入输出起了一个叫 decompile 的独立 C++ 子进程。Kuna 把里面这块引擎用 Rust 重写，又在外面套了一层 kuna-analysis 加载分析层，所以既能脱离 Java 单独跑，也能接回 Ghidra 界面里。',
            '需要图形界面交互、团队协作数据库、BSim 签名库和老插件时，留在原版 Ghidra 最省心。想把反编译结果直接塞进 CI、代码审查 Agent，或者想在浏览器本地离线看文件（decompile.run），Kuna 更轻快。',
            '顺手提醒一个仓库文档时间差：Kuna 首页 README 的 Ghidra 下载示例还指着 v1.157，docs/missing-ghidra-analyses.md 上半部分还把 DWARF 和符号反修饰标成缺口；但截至 v1.1025，decompiler/crates/kuna-analysis/src/analyzers/ 下已经落地了 dwarf、demangle、entry、pdb、objc、swift、rtti、fid、flirt、pclntab、android_jni 等 30 个分析模块，别被旧文字误导。',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'kuna',
              note: '本站条目快照仍停在 v1.997（2026-11-13 核查）；上游已于 2026-12-26 推进至 v1.1025，每晚 06:00 UTC 定时打包（无新合入则跳过）。',
            },
          ],
        },
        {
          id: 'feature-table',
          heading: '2. 逐项对比：Kuna v1.1025 与原版 Ghidra 12.2',
          paragraphs: [
            '有一点反直觉：Kuna 明确写着“故意不做 MCP”。README 的理由很直白，测下来 MCP 比 CLI 明显更慢、效率更低，不如跑一次 kuna decompile-project 把 .c、.h、.asm 全吐到本地目录，再让 Agent 直接检索文件（仓库还带了 kuna install-skill）。',
          ],
          table: {
            headers: ['对比维度', 'Kuna v1.1025（2026-12-26）', '原版 Ghidra 12.2（2026-10-22）'],
            rows: [
              ['许可与体量', 'Apache-2.0 · 1,386 星 · 24 开放 Issue（另有 84 PR）', 'Apache-2.0 · 104,193 星'],
              ['发版节奏', '每晚 06:00 UTC 定时打包，无新合入则跳过（MAJOR.MINOR）', '阶段性与补丁发版（12.1.2–12.1.4，12.2 于 10 月）'],
              ['运行形态', '单文件 Rust CLI，内嵌编译好的 SLEIGH 规格', 'Java 桌面应用 + 原生 C++ decompile 子进程'],
              ['AI 代理接入', '导出源码目录 + install-skill，故意不带 MCP', '靠 PyGhidra、无头脚本或第三方 MCP 桥接'],
              ['浏览器版', 'decompile.run（纯前端 WASM 本地执行）', '无官方网页版'],
              ['Ghidra 插件配对', '扩展包锁定 12.1.2；12.1.3/12.1.4/12.2 需强装（未官方验证）', '自带后端，和主程序版本天然一致'],
              ['托管字节码', '内置独立 JVM 引擎（class/jar/DEX/APK）', '通过 p-code 处理 JVM/Dalvik（非 Vineflower 源码级输出）'],
              ['Linux 兼容性', '附 glibc 与 musl 静态双包（musl 慢约五分之一）', '随官方发布环境编译'],
            ],
          },
          afterParagraphs: [
            '扩展包的 Linux 兼容处理挺细心：zip 里同时塞了 glibc 版 kuna_ghidra 和纯静态 musl 版 kuna_ghidra_static。插件启动时先跑 kuna_ghidra --version，遇到 Ubuntu 20.04、Debian 11、RHEL 8、Alpine、NixOS 这种老或无 glibc 环境会自动切到静态版，代价是反编译慢约五分之一但输出字节一致。另注：KunaDecompiler/README.md 仍把 12.1.2 写成“当前最新稳定版”，实际上 12.1.3、12.1.4 与 12.2 都已发布。无头模式（如 PyGhidra）直接替换 os/linux_x86_64/decompile 即可，看输出顶部有没有 /* Kuna v... */ 注释就知道换成功没。',
          ],
        },
        {
          id: 'modes',
          heading: '3. 四档模式怎么切：为什么不传参数有时风格会变',
          paragraphs: [
            '如果两个体积不同的样本输出结果风格不一样（比如一个打印 int，另一个打印 int4），多半是默认 auto 模式按文件字节数切档了。auto 在所有档位都会强开 ctypes=on，而显式传入 --mode reliable 时反而只保留目录默认值，也就是 Ghidra 原生的 int4 / float8 类型写法。',
          ],
          table: {
            headers: ['模式与阈值', '实际生效配置', '适用场景'],
            rows: [
              ['auto（< 512,000 字节）', '切 aggressive 并强开 ctypes=on', '小工具、小程序、小型固件切片'],
              ['auto（512,000–2,097,151 字节）', '切 reliable 并强开 ctypes=on', '中等体积样本，平衡速度与恢复率'],
              ['auto（>= 2,097,152 字节）', '切 fast + ctypes=on + 单函数 10 秒限额', '大程序与 DLL，优先压住总耗时'],
              ['reliable（显式）', '空覆盖表（保留 int4/float8 默认写法）', '做基准回归与稳定对比'],
              ['aggressive（显式）', '全开默认关闭项（AIF、addrtable、ARM 入口）', '追求可读性上限，可能多认假函数'],
              ['fast（显式）', '关 listing/特征扫/AIF，开 fast_funcdisc', '大体积快速导出，可能漏间接调用函数'],
            ],
          },
          afterParagraphs: [
            '就算开了 aggressive，仍有 10 个选项被刻意拦在外面：dwarf_lines、formatstring full（二次重反编译会让全包耗时暴涨 43.7%–77.5%）、msvcstrappend、bejoin、regsigned、regionedgeorder、libgccsigs、importtestedarg、jnicalls 和 x86listingswitch。真要用得显式加 --option <名> on。此外 JVM、jar、DEX 和 APK 输入不受 --mode 大小策略影响，需要改用 --option jvm_* 参数。',
          ],
        },
        {
          id: 'benchmark-check',
          heading: '4. 拆开看“19 MB 不到 3 分钟”的真实前提',
          paragraphs: [
            'README 引用的“19 MB 不到 3 分钟”来自 Issue #510（2026-09-12）。点开原评论就会发现，那并不是单核跑完且零失败的成绩：报问题的用户 dobin 当天用本地自编译版（并非 v1.1025）跑了 10 并发 kuna decompile-graph data/mpengine.dll --jobs 10（共 35,333 个函数），并且有几个复杂函数撞上了单函数看门狗超时。',
          ],
          table: {
            headers: ['mpengine.dll（--jobs 10）', '函数数与进度日志', '实际耗时（real / CPU）', '单函数超时数'],
            rows: [
              ['默认（10 秒看门狗）', '35,333（日志打印 1m59s）', '2m35.3s / 18m25.9s', '7 个未反编译出'],
              ['--max-fn-seconds 20', '35,333（日志打印 2m11s）', '2m45.4s / 18m23.7s', '4 个未反编译出'],
              ['aggressive + 20 秒限额', '36,046（日志打印 3m22s）', '4m16.8s / 33m01.4s', '4 个未反编译出'],
            ],
          },
          afterParagraphs: [
            '对于 3.5 万个函数的 DLL 来说，这个并发速度确实够快，而且日志会直接报出超时地址，方便你单独用 --max-fn-seconds 0 补跑。不过选型时心里要有数：这组数字不是 v1.1025 测的，而且大文件（>= 2 MiB）下 auto 选中的 fast 档靠 fast_funcdisc 抓直接调用加受限指针表；在官方另一个私有 PE 测例上，fast 445 秒导出 3,140 个函数体（13 个失败），对照的非 fast 组跑了 936 秒还没完。',
          ],
        },
        {
          id: 'gaps-and-risks',
          heading: '5. 接进 Ghidra 后少了什么，以及日更版风险',
          paragraphs: [
            '在 Ghidra 界面里，程序数据库全在 Java 侧，kuna_ghidra 只能靠拉取式走线协议按需问数据，所以有一批功能不会崩溃，只是少了对应能力。按 docs/ghidra-integration.md 盘点，目前还缺这几块：',
            'structureGraph（只影响 FunctionGraph 嵌套布局视图）、4 个 BSim 签名命令（引擎代码已移植，走线命令未接）、overlay 覆盖空间、Java 端字符集还原（getStringData），以及远端 setCallFixup 标签（remote_provider.rs 目前对远端函数硬编码 func_inject_id: -1）。另外加载期的 formatstring static 也不会在走线会话里跑，因为 Kuna 并不亲自打开二进制文件。',
            '日更节奏本身也有代价。主分支近期提交大量带 [AUTOMATED] 前缀，由 AI 代理对照 DecBench 推进；虽然有 675/675 datatest 基线、stage/JVM 语料与 ghidra-sim 回归门禁，新版本依然会带出 bug。截至 2026-12-28，开放问题里有前一天刚报的 #2576（v1.1025 在 p3_dataflow/subflow panic）和当天的 #2589（反汇编错误）。日常使用时别把插件写死，留在 Ghidra 的 File > Configure > Miscellaneous 里随时能切回原版，关键分支务必对着汇编复核。',
            '顺便区分一下 r2ghidra：r2ghidra（LGPL-3.0-only）是把 Ghidra 反编译器接进 radare2，和这里用 Rust 重写引擎的 Kuna 是两码事。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/kuna/', label: '查看 Kuna 收录条目' },
        { href: '/zh/projects/r2ghidra/', label: '查看 r2ghidra（在 radare2 中用 Ghidra）' },
        { href: '/zh/guides/open-source-re-toolchain-map/', label: '开源逆向工程工具链地图' },
        { href: '/zh/categories/dev-tools/', label: '浏览全部开发与安全工具' },
      ],
    },
  },
};
