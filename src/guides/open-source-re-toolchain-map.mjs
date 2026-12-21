// Bilingual long-form editorial guide. English and Chinese are written independently.
export const toolchainGuide = {
  slug: 'guides/open-source-re-toolchain-map/',
  category: 'dev-tools',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: 'Jeff Xun',
  featuredProjects: ['imhex', 'lief', 'capstone', 'frida'],
  searchTerms: 'open source reverse engineering tools map ImHex LIEF Capstone Unicorn Frida go-mitmproxy REA 开源逆向工具链 选型',
  locales: {
    en: {
      link: 'Open-source RE toolchain map',
      title: 'Open-Source Reverse-Engineering Toolchain Map',
      description: 'Choose the right open-source tool by job: binary and file format parsing, disassembly, CPU emulation, runtime hooks, web traffic, and MCP agent workflows.',
      eyebrow: 'Toolchain Map',
      h1: 'Picking the right open-source reverse-engineering tool for the job',
      lead: 'More than 120 entries in this directory sit under developer and security tools. Beginners often install a giant disassembler when a 20-line format parser or hex template would answer the question in two minutes. Pick the lightest layer that solves the file in front of you.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Authorized targets only.',
      scopeText: 'Everything listed below is for files, apps, and traffic you own or have permission to inspect. We checked upstream READMEs and licenses without installing or benchmarking these tools.',
      figures: {
        layers: {
          src: '/guides/toolchain-layers-en.svg',
          width: 920,
          height: 436,
          alt: 'Four-layer map of open-source reverse-engineering tools: files and formats, static disassembly and emulation, runtime and web observation, and agent MCP integration.',
          caption: 'Start from Layer 01 and move upward only when a lower layer cannot answer your question.',
        },
      },
      sections: [
        {
          id: 'layers',
          heading: 'Start from the bottom layer',
          paragraphs: [
            'Most interoperability and format tasks never need live debugging. If you just want to read a 1998 spreadsheet, inspect a 3D mesh, or list sections in an ELF binary, opening a heavy GUI debugger wastes half an afternoon. Work upward through four layers instead.',
          ],
          figure: 'layers',
        },
        {
          id: 'layer1',
          heading: 'Layer 1: Bytes, headers, and old file formats',
          paragraphs: [
            'For raw hex inspection with reusable templates, ImHex (GPL-2.0-only core, v1.38.1 checked 2026-12-18) runs on Windows, macOS, and Linux. If you want to script ELF, PE, or Mach-O parsing from Python, Rust, or C++, reach for LIEF (Apache-2.0, v1.0.0 checked 2026-12-18) — just keep in mind that parsing a format cleanly does not guarantee full write-back support.',
            'Sometimes you do not even need a generic binary tool because a focused library already speaks the format. On December 21, 2026 alone we added liblcf (MIT, RPG Maker 2000/2003 LCF/XML), ufbx (MIT OR Unlicense, binary and ASCII FBX loader — read-only, not an exporter), and xlrd (legacy XLS reader, not XLSX). Check for an existing parser first.',
          ],
        },
        {
          id: 'layer2',
          heading: 'Layer 2: Disassembly, decompilation, and isolated CPU runs',
          paragraphs: [
            'When you actually need to decode machine instructions inside your own script, Capstone (BSD-3-Clause, 5.0.9 and 6.0.0-Alpha11 checked 2026-12-18) gives you multi-architecture disassembly bindings across languages. Pair it with Unicorn Engine (GPL-2.0, v2.1.4 checked 2026-12-18) when you want to emulate an isolated snippet across ARM, x86, MIPS, PowerPC, or RISC-V without booting a whole OS.',
            'For interactive graph and decompiler work, iaito (GPL-3.0, Qt GUI for radare2) and r2ghidra (LGPL-3.0-only, native Ghidra decompiler plugin for radare2) bridge visual reading with CLI automation, while angr-management (BSD-2-Clause) wraps the angr analysis platform in Python.',
          ],
        },
        {
          id: 'layer3',
          heading: 'Layer 3: Runtime observation, traffic, and obfuscated JavaScript',
          paragraphs: [
            'Static reading stops short when data gets built at runtime. Frida (wxWindows Library Licence 3.1, v17.32.1 checked 2026-12-18) hooks live processes across Windows, macOS, Linux, Android, and iOS for authorized debugging and inspection. For network calls you are allowed to trace, go-mitmproxy (MIT, checked 2026-12-01) inspects HTTP/1.1, HTTP/2, WebSocket, and SSE traffic.',
            'On the web side, JS Deobfuscator (MIT, checked 2026-12-01) focuses on string arrays and flattened control flow in TypeScript, and Compiler Explorer (BSD-2-Clause, checked 2026-12-01) helps you compare how 30+ languages compile back down to assembly when checking your hypotheses.',
          ],
          cards: [
            {
              id: 'imhex',
              note: 'Hex editor + pattern language for binary formats across Windows, macOS, and Linux (v1.38.1).',
            },
            {
              id: 'lief',
              note: 'Library for parsing ELF, PE, and Mach-O from C++, Python, or Rust (v1.0.0). Read support exceeds write support.',
            },
            {
              id: 'capstone',
              note: 'Multi-architecture disassembly library with broad bindings (5.0.9 release; 6.0.0-Alpha11 separate).',
            },
            {
              id: 'frida',
              note: 'Dynamic instrumentation toolkit for authorized debugging across desktop and mobile (v17.32.1).',
            },
          ],
        },
        {
          id: 'layer4',
          heading: 'Layer 4: Wiring tools to coding agents (REA & MCP)',
          paragraphs: [
            'Once you know the target, tools like REA (morluto/rea, MIT) expose analysis engines over CLI and MCP so a coding agent can query findings with evidence instead of guessing. Kuna (Apache-2.0, checked 2026-11-13) explores an agent-oriented decompiler in Rust originally ported from Ghidra. Keep privacy in mind: running analysis locally does not stop your coding agent’s model provider from receiving the excerpts your agent reads.',
          ],
        },
        {
          id: 'cheat-sheet',
          heading: 'Task-to-tool cheat sheet',
          paragraphs: [
            'Match the job in front of you directly to one starting tool:',
          ],
          table: {
            headers: ['Your immediate task', 'Start with', 'License'],
            rows: [
              ['Map an unknown binary header visually', 'ImHex', 'GPL-2.0-only (core)'],
              ['Inspect PE / ELF / Mach-O from Python or Rust', 'LIEF', 'Apache-2.0'],
              ['Import legacy XLS or FBX without vendor SDKs', 'xlrd / ufbx', 'BSD / MIT OR Unlicense'],
              ['Disassemble or emulate a short CPU routine', 'Capstone / Unicorn', 'BSD-3-Clause / GPL-2.0'],
              ['Trace authorized runtime calls on Android/desktop', 'Frida', 'wxWindows Library 3.1'],
              ['Inspect authorized HTTP/2 or WebSocket traffic', 'go-mitmproxy', 'MIT'],
              ['Unpack obfuscated JS string arrays', 'JS Deobfuscator', 'MIT'],
              ['Connect an analysis engine to a coding agent', 'REA / Kuna', 'MIT / Apache-2.0'],
            ],
          },
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/categories/dev-tools/', label: 'Browse all 121 developer & security tools' },
        { href: '/guides/rea-desktop-app-alternatives/', label: 'Can REA app clones replace paid tools?' },
        { href: '/projects/rea/', label: 'Upstream REA toolkit listing' },
      ],
    },
    'zh-CN': {
      link: '开源逆向工具链选型',
      title: '开源逆向工程工具链选型地图（授权分析与格式兼容）',
      description: '按具体任务选对开源工具：文件与格式解析、反汇编与 CPU 模拟、动态观察与流量抓包、以及接入编程智能体的 MCP 工具链。',
      eyebrow: '工具选型',
      h1: '开源逆向工程工具链地图：手头是什么活，就开哪一层',
      lead: '本站“开发与安全工具”分类下已经攒了 120 多个条目。新手常犯的错，是只想看一眼文件头，却先装了一整套庞杂的反汇编器。其实从最轻的那一层动手，往往两分钟就能答完问题。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '仅限你有权分析的目标。',
      scopeText: '下文所有工具均面向自有或获授权的文件、程序与流量。本站只核对了上游 README 与许可证，未在本地安装或压测这些工具。',
      figures: {
        layers: {
          src: '/guides/toolchain-layers-zh.svg',
          width: 920,
          height: 436,
          alt: '按文件与格式、静态与模拟、运行时与网页、智能体与 MCP 四层划分的开源逆向工具地图。',
          caption: '建议从第 1 层往上查；下面能解决的事，没必要先搬重型工具。',
        },
      },
      sections: [
        {
          id: 'layers',
          heading: '先从最轻的那一层下手',
          paragraphs: [
            '大多数格式兼容和互操作活儿压根用不上动态调试。如果只是想读一份老式电子表格、解析个 3D 模型，或者列出 ELF 文件段表，开重型调试器只会白耗半天。照着下面四层顺序挑最顺手的就行。',
          ],
          figure: 'layers',
        },
        {
          id: 'layer1',
          heading: '第 1 层：直接看字节、文件头和旧格式',
          paragraphs: [
            '想直观拆二进制结构、还能套用模式模板，ImHex（GPL-2.0-only 核心，v1.38.1，核对日期 2026-12-18）覆盖 Windows、macOS 和 Linux。想用 Python、Rust 或 C++ 批量解析 ELF、PE、Mach-O，直接看 LIEF（Apache-2.0，v1.0.0，核对日期 2026-12-18）——不过记住，“能解析”不代表“能完整写回”。',
            '很多时候甚至连通用二进制工具都不用开，社区早有现成专库。光 2026-12-21 当天我们新收的条目里，就有 liblcf（MIT，RPG Maker 2000/2003 数据互转）、ufbx（MIT OR Unlicense，只读 FBX 导入器）和 xlrd（老式 XLS 只读，不含 XLSX）。先搜专库，能省不少力气。',
          ],
        },
        {
          id: 'layer2',
          heading: '第 2 层：静态反汇编、反编译与隔离模拟',
          paragraphs: [
            '需要在自己脚本里拆机器指令时，Capstone（BSD-3-Clause，5.0.9 与 6.0.0-Alpha11，核对日期 2026-12-18）提供了多架构与多语言绑定。如果还想在不启动整个系统的前提下单独跑一段 ARM、x86、MIPS、PowerPC 或 RISC-V 代码，搭上 Unicorn Engine（GPL-2.0，v2.1.4，核对日期 2026-12-18）就行。',
            '偏交互式阅读的话，iaito（GPL-3.0，radare2 官方 Qt 界面）配 r2ghidra（LGPL-3.0-only，radare2 的 Ghidra 反编译插件）比较顺手；想在 Python 侧做符号分析，可以看看 angr-management（BSD-2-Clause）。',
          ],
        },
        {
          id: 'layer3',
          heading: '第 3 层：运行时观察、抓流量和网页脚本',
          paragraphs: [
            '碰到数据在运行时才拼装出来的情况，光靠静态看就不够了。Frida（wxWindows Library Licence 3.1，v17.32.1，核对日期 2026-12-18）支持跨桌面与移动端的授权动态插桩观察；要看获授权的 HTTP/1.1、HTTP/2、WebSocket 或 SSE 通信，go-mitmproxy（MIT，核对日期 2026-12-01）拿来即用。',
            '处理网页脚本时，JS Deobfuscator（MIT，核对日期 2026-12-01）专门盯字符串数组和控制流平坦化；写完猜想还不确定编译器会怎么生成指令，开 Compiler Explorer（BSD-2-Clause，核对日期 2026-12-01）对照 30 多种语言的输出最省事。',
          ],
          cards: [
            {
              id: 'imhex',
              note: '跨平台十六进制编辑器与结构模式解析器（v1.38.1），适合先看清未知格式字节分布。',
            },
            {
              id: 'lief',
              note: 'ELF / PE / Mach-O 解析库（v1.0.0），支持 C++、Python 和 Rust；读取覆盖大于写回。',
            },
            {
              id: 'capstone',
              note: '多架构反汇编库与多语言绑定（5.0.9 稳定线与 6.0.0-Alpha11 并行发布）。',
            },
            {
              id: 'frida',
              note: '跨 Windows、macOS、Linux、Android、iOS 的授权动态插桩与调试观察套件（v17.32.1）。',
            },
          ],
        },
        {
          id: 'layer4',
          heading: '第 4 层：把分析引擎接给编程智能体',
          paragraphs: [
            '等目标清楚了，REA（morluto/rea，MIT）能通过 CLI 和 MCP 把分析引擎接给编程智能体，让模型直接查证据而不是瞎猜。Kuna（Apache-2.0，核对日期 2026-11-13）则是用 Rust 改写、面向智能体的反编译器探索。有一点别忘：分析虽然跑在本地，你智能体读到的摘要和结果仍可能发给对应的模型服务商。',
          ],
        },
        {
          id: 'cheat-sheet',
          heading: '任务速查表',
          paragraphs: [
            '对照手头要干的那件事，先挑一个起点：',
          ],
          table: {
            headers: ['你现在要做什么', '先试哪个', '许可证'],
            rows: [
              ['肉眼拆解未知二进制文件头', 'ImHex', 'GPL-2.0-only 核心'],
              ['用 Python/Rust 读 PE/ELF/Mach-O', 'LIEF', 'Apache-2.0'],
              ['无官方 SDK 导入旧 XLS 或 FBX', 'xlrd / ufbx', 'BSD / MIT OR Unlicense'],
              ['反汇编或单独模拟一小段指令', 'Capstone / Unicorn', 'BSD-3-Clause / GPL-2.0'],
              ['授权调试桌面或安卓进程行为', 'Frida', 'wxWindows Library 3.1'],
              ['排查获授权的 HTTP/2 与 WebSocket', 'go-mitmproxy', 'MIT'],
              ['还原混淆 JS 的字符串数组', 'JS Deobfuscator', 'MIT'],
              ['把分析引擎接给编程智能体', 'REA / Kuna', 'MIT / Apache-2.0'],
            ],
          },
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/categories/dev-tools/', label: '浏览全部 121 个开发与安全工具' },
        { href: '/zh/guides/rea-desktop-app-alternatives/', label: 'REA 桌面软件替代实况' },
        { href: '/zh/projects/rea/', label: 'REA 上游工具项目页' },
      ],
    },
  },
};
