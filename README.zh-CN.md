# Awesome REA

[English](README.md) · **简体中文**

开源逆向工程、独立重实现和兼容替代项目目录，同时收录 [REA](https://github.com/morluto/rea) 工具与资源。**不要求项目使用 REA。**

[中文网站](https://awesomerea.com/zh/) · [推荐项目](https://github.com/kaixinbaba/awesome-rea/issues/new?template=1-project.yml) · [贡献指南](CONTRIBUTING.zh-CN.md)

Jeff Xun 在 [kaixinbaba/awesome-rea](https://github.com/kaixinbaba/awesome-rea) 维护 **Awesome REA（awesomerea.com）**。这个独立目录[核对公开来源](https://awesomerea.com/zh/method/)，未独立测试所列软件。可查阅[游戏重编译进度](https://awesomerea.com/zh/guides/recomp-status/)和[异度神剑版本对照](https://awesomerea.com/zh/guides/xenoblade-chronicles-recomp/)。

## 项目目录

<!-- catalog:start -->
<!-- Generated from src/projects.json and src/locales by npm run readme. -->

386 个项目与资源 · 6 个分类

### 开发与安全工具

- [OpenBSD netcat 分析](<https://github.com/NullLabTests/OpenBSD_netcat_REA>) — 使用 REA 和 Ghidra 对 OpenBSD netcat 二进制文件进行静态分析。
- [REA — Reverse Engineer Anything](<https://github.com/morluto/rea>) — 用于智能体辅助软件分析的上游命令行与 MCP 工具集。
- [AFL++](<https://github.com/AFLplusplus/AFLplusplus>) — 从 AFL 发展而来的覆盖引导模糊测试器，具备自定义变异、功率调度及可选的 QEMU/Unicorn 模式。
- [flashrom](<https://github.com/flashrom/flashrom>) — 用于识别、读取、写入、校验和擦除固件闪存芯片的工具，支持多种编程器与芯片组。
- [Impacket](<https://github.com/fortra/impacket>) — 用于处理网络协议（SMB、MSRPC、Kerberos 及相关协议栈）的 Python 类库，并附带示例数据包工具。
- [OpenOCD](<https://github.com/openocd-org/openocd>) — 开源片上调试器：通过 JTAG/SWD 适配器为嵌入式目标提供调试、在系统编程和边界扫描。
- [pefile](<https://github.com/erocarrera/pefile>) — 纯 Python 的 PE 文件解析模块，可读取头、节区、导入/导出及相关 Windows 二进制结构。
- [REHex](<https://github.com/solemnwarning/rehex>) — 面向逆向工程师的跨平台十六进制编辑器：检查并标注二进制数据，支持注释、类型和文件比较。
- [YARA-X](<https://github.com/VirusTotal/yara-x>) — VirusTotal 用 Rust 重写的 YARA：编译并匹配 YARA 风格规则，独立于原来的 C 引擎。
- [Volatility 3](<https://github.com/volatilityfoundation/volatility3>) — 从易失性内存（RAM）样本中提取数字取证痕迹的框架，独立于被调查系统。
- [Keystone](<https://github.com/keystone-engine/keystone>) — 轻量级多架构汇编器框架：通过统一 API 将指令文本转为机器码。
- [iaito](<https://github.com/radareorg/iaito>) — radare2 逆向框架的官方 Qt 图形界面，追求简洁，并与命令、功能和快捷键保持一致。
- [edb-debugger](<https://github.com/eteran/edb-debugger>) — 受 OllyDbg 启发的 Qt 图形调试器，面向 AArch32、x86 与 x86-64；目前仅正式支持 Linux。
- [Project IceStorm](<https://github.com/YosysHQ/icestorm>) — 记录 Lattice iCE40 FPGA 配置比特流格式，并提供分析与生成比特流的简单工具。
- [Remill](<https://github.com/lifting-bits/remill>) — 将 AArch64、SPARC、x86 与 amd64 机器码提升为 LLVM 位代码的静态二进制翻译库。
- [Microsoft Detours](<https://github.com/microsoft/Detours>) — 通过拦截函数来监视和检测 Windows API 调用的库；以源码形式发布；不适用于 Store 应用。
- [PS2Recomp](<https://github.com/ran-j/PS2Recomp>) — 将 PlayStation 2 ELF 静态重编译为 C++ 并在宿主运行时执行的工具包；不含索尼材料。
- [pylingual](<https://github.com/syssec-utd/pylingual>) — UT Dallas SysSec 实验室的 CPython 字节码反编译器，支持 Python 3.6+，提供托管服务与本地命令行。
- [Kuna](<https://github.com/Noelo-Lab/kuna>) — 源自 Ghidra 的面向智能体的 Rust 反编译器，提供命令行、浏览器构建、Ghidra 后端和智能体技能。
- [Binary Refinery](<https://github.com/binref/refinery>) — 可组合的 Python 命令行单元，用于变换二进制数据以做恶意软件分诊，设计为可管道串联。
- [Hollows Hunter](<https://github.com/hasherezade/hollows_hunter>) — Windows 命令行内存扫描器，用 PE-sieve 引擎扫描多个进程或整个系统，并转储植入物。
- [Vivisect](<https://github.com/vivisect/vivisect>) — 纯 Python 逆向工程框架，结合反汇编器、静态分析、可选符号执行和调试器。
- [CAPE Sandbox (CAPEv2)](<https://github.com/kevoreilly/CAPEv2>) — 源自 Cuckoo v1 的恶意软件沙箱，在隔离的 Windows 客户机中脱壳载荷并提取配置。
- [angr-management](<https://github.com/angr/angr-management>) — angr 二进制分析平台的官方跨平台图形界面，提供反汇编和反编译视图。
- [Krakatau](<https://github.com/Storyyeller/Krakatau>) — Java 字节码汇编、反汇编与反编译工具；v2（krak2）为 Rust 重写，v2 反编译器仍在开发中。
- [CFR](<https://github.com/leibnitz27/cfr>) — 面向现代 class 文件和 jar 的 Java 反编译器，用 Java 6 写成，可在较旧的 JVM 上运行。
- [hermes-decomp](<https://github.com/SymbioticSec/hermes-decomp>) — 面向 React Native 的 Rust Hermes 字节码反编译工具包（HBC 40–99），可反汇编、反编译并修补 .hbc 文件。
- [GB Recompiled](<https://github.com/arcanite24/gb-recompiled>) — 实验性静态重编译器，将 Game Boy 和 Game Boy Color ROM 转为带 SDL2 运行时的可移植 C 工程；仓内不含 ROM。
- [BARF](<https://github.com/programa-stic/barf-project>) — Python 二进制分析框架：加载 ELF/PE，反汇编 x86 与 ARM，提升到 REIL，恢复控制流图，并用 SMT 求解器检查 gadgets。
- [decompyle3](<https://github.com/rocky/python-decompile3>) — 从 uncompyle6 重做的 Python 反编译器，可将 3.7 和 3.8 字节码还原为等价源码；更早字节码仍用 uncompyle6。
- [dumpulator](<https://github.com/mrexodia/dumpulator>) — 用 Unicorn 从 64 位和 32 位 Windows 小转储模拟用户态代码的 Python 库，可调用函数并恢复解密字符串。
- [Kam1n0](<https://github.com/McGill-DMaS/Kam1n0-Community>) — 用于为反汇编二进制建立索引并搜索克隆汇编函数的服务端平台，可选配合 IDA Pro 插件。
- [PLASMA](<https://github.com/plasma-disassembler/plasma>) — 面向 x86/x86-64 的交互式终端反汇编器，部分支持 ARM 与 MIPS，可将函数显示为带缩进的着色伪代码。
- [readpe](<https://github.com/mentebinaria/readpe>) — 用于分析 Windows PE 文件的命令行工具包，曾用名 pev，内置名为 libpe 的 C 解析器。
- [XPEViewer](<https://github.com/horsicq/XPEViewer>) — 用于 Windows、Linux 和 macOS 的 PE 文件查看器与编辑器，提供用于检查头、节区、反汇编及相关视图的 Qt 图形界面。
- [flutterdec](<https://github.com/caverav/flutterdec>) — 面向 Flutter Android 的静态命令行反编译器：对 APK 或 libapp.so 离线恢复类 Dart 伪代码、ARM64 反汇编、中间表示、差异和报告。
- [wakaru](<https://github.com/pionxzh/wakaru>) — JavaScript 反编译器：拆开现代前端打包，并把压缩/转译代码还原成更可读的语法。
- [REDscript](<https://github.com/jac3km4/redscript>) — 《赛博朋克 2077》REDscript 的编译/反编译工具链（含 scc 替代）；不含游戏文件。
- [LibreShockwave](<https://github.com/LibreShockwave/LibreShockwave>) — 开源 C++20 SDK、Lingo 反编译器、桌面调试器与浏览器播放器，用于 Director/Shockwave 文件。
- [smali/baksmali（Google 分支）](<https://github.com/google/smali>) — Google 维护的 smali/baksmali 分支：汇编/反汇编 Android DEX，支持注解与调试信息。
- [FlowDroid](<https://github.com/secure-software-engineering/FlowDroid>) — 面向 Android 应用与 Java 程序的静态数据流/污点分析（FlowDroid）。
- [pyelftools](<https://github.com/eliben/pyelftools>) — 纯 Python 的 ELF 与 DWARF 解析库，无外部依赖。
- [ReClass.NET](<https://github.com/ReClassNET/ReClass.NET>) — ReClass 的 .NET 移植：重建正在运行的 x86/x64 进程中的类与数据结构。
- [r2ghidra](<https://github.com/radareorg/r2ghidra>) — radare2 的原生 Ghidra 反编译集成（pdg/pdga）；自包含，无需完整安装 Ghidra。
- [inspectrum](<https://github.com/miek/inspectrum>) — 分析软件无线电接收机捕获信号的工具（频谱图、曲线、游标、导出）。
- [Scylla](<https://github.com/NtQuery/Scylla>) — 面向已转储 PE 进程的 x64/x86 导入表重建（IAT 修复）。与 ScyllaHide 不同。
- [UELib](<https://github.com/EliotVU/Unreal-Library>) — 用于读取 Unreal 包并将 UnrealScript 字节码反编译回源码的 .NET 库（Eliot.UELib）。
- [Cuckoo3](<https://github.com/cert-ee/cuckoo3>) — Python 3 自动化恶意软件分析沙箱（CERT-EE）；在虚拟机中运行样本并报告行为。
- [Dwarf](<https://github.com/iGio90/Dwarf>) — 基于 PyQt5 与 Frida 的全功能多架构/多系统调试器，含附加 UI 与跟踪辅助。
- [GDB dashboard](<https://github.com/cyrus-and/gdb-dashboard>) — 用独立 .gdbinit 与 Python API 实现的模块化终端 GDB 可视化界面。
- [House](<https://github.com/nccgroup/house>) — 基于 Frida 的运行时移动分析工具包，带 Web GUI，用于动态 hook 与跟踪。
- [Soot](<https://github.com/soot-oss/soot>) — 提供 Baf、Jimple、Shimple、Grimp 中间表示的 Java 优化与程序分析框架。
- [udis86](<https://github.com/vmt/udis86>) — 面向 x86/x86-64 的 C 反汇编库（libudis86）与 udcli，支持 INTEL/AT&T 输出。
- [wasmdec](<https://github.com/wwwg/wasmdec>) — 将 WebAssembly 二进制转换为 C 的反编译器，并附在线演示链接。
- [decomp.anything](<https://github.com/giveen/decomp.anything>) — 本地匹配式反编译工作台（已停更 decomp.wtf 的独立 MIT 续作）；若无原编译可匹配，也可选通过 REA 打开二进制。
- [Helios](<https://github.com/helios-decompiler/standalone-app>) — 一体化 Java 逆向图形界面，可用多种反编译器与反汇编器打开 class 文件，并对其它文件提供十六进制与文本视图。
- [Ouroboros](<https://github.com/Hexorg/Ouroboros>) — 面向研究的 Rust 反编译器，用符号执行与约束跟踪恢复高层结构，并提供用于 PE 二进制的 egui 界面。
- [Quark Engine](<https://github.com/ev-flow/quark-engine>) — 开源 Android 恶意软件评分与分析引擎，按规则分析 APK 并写出摘要报告。
- [box-js](<https://github.com/CapacitorSet/box-js>) — 通过模拟 Windows JScript 环境来研究 JavaScript 恶意代码的沙箱，并写出日志、访问过的 URL 与其它 IOC。
- [Brida](<https://github.com/federicodotta/Brida>) — Burp Suite 扩展，在 Burp 与 Frida 之间架桥，让分析人员在查看应用与后端流量时可调用应用自身方法。
- [dnlib](<https://github.com/0xd4d/dnlib>) — 用 C# 编写的 .NET 程序集/模块读写库，包含方法体支持，并发布在 NuGet 上。
- [JD-GUI](<https://github.com/java-decompiler/jd-gui>) — 独立图形工具，用于显示从 class 文件重建的 Java 源码，并提供树形导航与搜索。
- [go-mitmproxy](<https://github.com/lqqyt2423/go-mitmproxy>) — mitmproxy 的 Go 重实现：带 Web 界面、Map Remote/Local 规则与 Go 插件的显式 HTTP/HTTPS 代理，用于查看和修改流量。
- [JS Deobfuscator](<https://github.com/kuizuo/js-deobfuscator>) — 基于 Babel AST 的 JavaScript 反混淆工具，可解码字符串数组、还原平坦化控制流并清理代码，提供命令行、TypeScript API 与在线演示。
- [Dobby](<https://github.com/jmpews/Dobby>) — 轻量、模块化的函数 Hook 库，支持 Windows、macOS、iOS、Android 与 Linux，覆盖 x86、x86-64、ARM 和 ARM64。
- [Binlex](<https://github.com/c3rb3ru5d3d53c/binlex>) — Rust 框架，从 PE、ELF 与 Mach-O 二进制中提取指令、基本块和函数，输出可检索的 JSON 特征，用于相似度分析与威胁狩猎。
- [Compiler Explorer](<https://github.com/compiler-explorer/compiler-explorer>) — 可自建的交互式网站，把多种编译器生成的汇编与源码并排显示；便于了解代码编译后的样子。
- [Mono.Cecil](<https://github.com/jbevain/cecil>) — 通过对象模型检查、修改和生成 .NET 程序集及其 IL 的 C# 库，无需借助 Reflection 加载。
- [AppShark](<https://github.com/bytedance/appshark>) — 按静态污点规则追踪 Android APK 中可能的数据流；需使用 JDK 11，并人工核查结果。
- [Chisel](<https://github.com/meta/chisel>) — 在 LLDB 调试会话里检查 iOS 应用的视图及视图控制器层级。
- [bingrep](<https://github.com/m4b/bingrep>) — Rust 命令行彩色二进制检查工具，支持查看 ELF、Mach-O 等。PE 仅有调试输出，字符串搜索仅适用于 ELF。
- [Metasm](<https://github.com/jjyg/metasm>) — 通过 Ruby 检查可执行文件结构，或对受支持的 PE、ELF、Mach-O 等格式进行汇编与反汇编。
- [PyInstaller Extractor NG](<https://github.com/pyinstxtractor/pyinstxtractor-ng>) — 查看 Windows PE 与 Linux ELF 内的 PyInstaller 归档元数据或提取打包文件，输出不是恢复后的 Python 源码。
- [libewf](<https://github.com/libyal/libewf>) — 用于访问 EWF 取证镜像并读取逻辑证据文件的开源兼容库。
- [Redress](<https://github.com/goretk/redress>) — Go 二进制检查工具，从去除符号的程序所保留的元数据中推断包、类型与函数信息。
- [Nyxstone](<https://github.com/emproof-com/nyxstone>) — 基于 LLVM 的汇编与反汇编库，核心为 C++，提供 Rust 和 Python 绑定。
- [dncil](<https://github.com/mandiant/dncil>) — 用于检查 .NET 方法体头部、CIL 指令和异常处理程序的 Python 库。
- [ProcDump for Linux](<https://github.com/microsoft/ProcDump-Linux>) — Sysinternals ProcDump 的 Linux 与 macOS 重现，用于授权诊断时生成进程转储。
- [liblnk](<https://github.com/libyal/liblnk>) — liblnk 读取 Windows 快捷方式文件结构，让其他程序无需打开目标即可查看其中保存的链接元数据。
- [libvmdk](<https://github.com/libyal/libvmdk>) — libvmdk 为其他程序提供 VMware 虚拟磁盘镜像的读取能力，覆盖文档列出的平坦和稀疏区段格式。
- [PyCdlib](<https://github.com/clalancette/pycdlib>) — PyCdlib 是纯 Python 库，用于读取、修改和创建 ISO 9660 文件系统镜像，并支持常见的元数据和引导扩展。
- [fq](<https://github.com/wader/fq>) — fq 结合二进制格式解码器、结构化十六进制视图和 jq 风格表达式，可按字段而不只按字节查看文件。
- [axmlprinter](<https://github.com/rednaga/axmlprinter>) — axmlprinter 是读取 Android 编译后 XML 的 Java 库及命令行工具，可自动识别传统二进制 AXML 和 App Bundle 的 protobuf XML。
- [Voltron](<https://github.com/snare/voltron>) — Voltron 为兼容调试器增加独立视图，可查看寄存器、栈、反汇编和其他会话数据；它增强而非替代原有调试器。
- [XAPKDetector](<https://github.com/horsicq/XAPKDetector>) — XAPKDetector 报告 APK 和 DEX 文件中与构建工具及库有关的线索，用于文件识别，不是完整的 Android 反编译器。
- [DexKit](<https://github.com/LuckyPray/DexKit>) — DEX 分析库，可按条件查找类、方法和字段，包括名称已混淆的对象。
- [Binder Trace](<https://github.com/foundryzero/binder-trace>) — 用于解析 Android Binder 事务的 Python 工具，适合在有授权的设备或模拟器中调试进程间通信。
- [Process Dump](<https://github.com/glmcdona/Process-Dump>) — Windows 内存取证工具，将模块镜像保存下来，便于应急响应人员和恶意软件分析人员离线检查。
- [Kaitai Struct Compiler](<https://github.com/kaitai-io/kaitai_struct_compiler>) — 官方参考编译器，可将声明式 Kaitai Struct 格式描述编译为受支持语言的二进制文件或流解析器。
- [libchdr](<https://github.com/rtissera/libchdr>) — 用于读取 MAME CHD 容器的独立 C 库，改编自 MAME 的读取代码，无需依赖整个模拟器。
- [libesedb](<https://github.com/libyal/libesedb>) — 用于检查 ESE 数据库文件格式的库；Windows Search、Windows Mail 等应用使用此格式。
- [ApkToolPlus](<https://github.com/CYRUS-STUDIO/ApkToolPlus>) — 一款图形化 APK 检查工具，可查看获授权 Android 安装包的清单、签名信息、版本及多 DEX 代码。
- [mal\_unpack](<https://github.com/hasherezade/mal_unpack>) — 基于 PE-sieve 的防御性 PE 分析工具，在样本运行时观察解包情况，并保存产物供离线检查。
- [pymobiledevice3](<https://github.com/doronz88/pymobiledevice3>) — 以 Python 实现 iOS 设备通信，提供命令行和 API，可读取获授权设备的日志和崩溃报告等。
- [libevtx](<https://github.com/libyal/libevtx>) — 用于读取 Windows EVTX 事件日志的格式库，不依赖原生 Windows 事件查看器。
- [libregf](<https://github.com/libyal/libregf>) — 用于访问 Windows NT 注册表配置单元文件的格式库，不依赖运行中系统的注册表。
- [libolecf](<https://github.com/libyal/libolecf>) — 用于访问 OLE 2 复合文件容器的库；部分 Microsoft Office 旧版文件和 thumbs.db 使用该格式。
- [libpff](<https://github.com/libyal/libpff>) — 用于读取 Outlook 存储文件的库，可访问其中的邮件、联系人及相关信息。
- [FontTools](<https://github.com/fonttools/fonttools>) — 检查和处理字体格式的 Python 库及工具集；其中 TTX 支持 TrueType、OpenType 数据与 XML 双向转换。
- [libdwarf](<https://github.com/davea42/libdwarf-code>) — 可移植的 DWARF 调试信息读取库，同一源码仓还提供 dwarfdump 等工具。
- [libvshadow](<https://github.com/libyal/libvshadow>) — 用于读取 Windows 卷影快照数据的格式库；这类快照保留存储卷在较早时间的内容视图。
- [Unshield](<https://github.com/twogood/unshield>) — 提供库和命令行工具，列出或提取 InstallShield 安装归档内的文件。
- [GNU libcdio](<https://github.com/libcdio/libcdio-C>) — 统一访问 CD 与光盘镜像的 C 接口，附光盘检查工具以及处理 ISO 9660 和 UDF 的库。
- [libqcow](<https://github.com/libyal/libqcow>) — 只读访问 QEMU 写时复制磁盘镜像的库，文档列出 zlib 压缩及基底镜像支持。
- [eCapture](<https://github.com/gojue/ecapture>) — 用于自有或获授权系统的 eBPF 诊断工具，可从应用侧观察 TLS 流量，无需部署中间代理。
- [Dislocker](<https://github.com/Aorimn/dislocker>) — 使用有效凭据访问获授权的 BitLocker 卷，可使用 FUSE 视图或输出独立的平面文件。
- [asammdf](<https://github.com/danielhrisca/asammdf>) — 解析和编辑 ASAM MDF 测量文件的 Python 库，可筛选通道、按时间截取测量数据、在支持的 MDF 版本之间转换。
- [Assimp](<https://github.com/assimp/assimp>) — Open Asset Import Library 将 3DS、FBX 等格式的三维模型读入统一的内存数据结构，供其他工具使用。
- [libmsiecf](<https://github.com/libyal/libmsiecf>) — 用于查看旧版 Internet Explorer index.dat 缓存文件格式的 Alpha 版库及工具，仅用于有权读取的离线文件。
- [libfsntfs](<https://github.com/libyal/libfsntfs>) — 只读检查 NTFS 3.0 与 3.1 卷的实验性库，支持读取部分压缩数据。
- [libgsf](<https://github.com/GNOME/libgsf>) — GNOME 的结构化文件读写库，为 OLE2 复合容器中的数据流提供独立的读写接口。
- [libevt](<https://github.com/libyal/libevt>) — 用于离线读取旧版 Windows EVT 文件的库，可读取事件记录及事件来源名称等字段。
- [libvhdi](<https://github.com/libyal/libvhdi>) — 用于读取 VHD 和 VHDX 镜像的库，涵盖固定大小、动态大小和差分虚拟硬盘。
- [libscca](<https://github.com/libyal/libscca>) — 用于离线检查已保存的 Windows Prefetch 文件的库，可读取可执行文件名称、记录的运行时间和运行次数等字段。
- [Unicorn Engine](<https://github.com/unicorn-engine/unicorn>) — 基于 QEMU 的轻量级多架构 CPU 模拟框架，提供 C API、多种语言绑定与 JIT。
- [Frida](<https://github.com/frida/frida>) — 面向开发者与逆向工程师的动态插桩工具包，提供预编译二进制、命令行工具和语言绑定。
- [LIEF](<https://github.com/lief-project/LIEF>) — 跨平台解析、修改与抽象 ELF、PE 和 MachO 文件的库，提供 C++、Python 与 Rust API。
- [ImHex](<https://github.com/WerWolv/ImHex>) — 面向逆向工程师的十六进制编辑器，含类 C++ 模式语言、数据检查器、差异比较、哈希与集成反汇编器。
- [Capstone](<https://github.com/capstone-engine/capstone>) — 多平台、多架构反汇编框架，提供指令细节与语义，并带有多种语言的轻量绑定。
- [WOFF2 参考实现](<https://github.com/google/woff2>) — C++ 参考实现，提供把字体压缩成 WOFF2、以及把 WOFF2 解码为字体文件的工具。
- [libzim](<https://github.com/openzim/libzim>) — openZIM 的 C++ 参考库，可读写 ZIM 归档，让其他应用能打开或创建离线内容集合。
- [goblin](<https://github.com/m4b/goblin>) — 跨平台的 Rust 二进制解析库，支持解析 ELF32/64 与 Mach-O 32/64（零拷贝）、PE32/64、TE 与 Unix/BSD 归档，并提供可选的 no\_std 与非本机字节序模式。
- [QBDI](<https://github.com/QBDI/QBDI>) — QuarkslaB 动态二进制插桩框架（QBDI）基于 LLVM 构建，模块化提供 C/C++、Python（PyQBDI）与 Frida/JS 绑定，覆盖常见桌面与移动平台。
- [jadx](<https://github.com/skylot/jadx>) — 命令行与图形界面 Dex/APK 转 Java 反编译器，含资源解码、反混淆、smali 调试与插件支持（Apache-2.0）。
- [ILSpy](<https://github.com/icsharpcode/ILSpy>) — 跨平台 .NET 程序集浏览与 C# 反编译器，含 Avalonia 桌面端、ilspycmd 与 NuGet 库（MIT）。
- [Zydis](<https://github.com/zyantific/zydis>) — 零动态分配、无 libc 依赖的 C11 x86/x86-64 反汇编、格式化与指令编码库（MIT）。
- [DIE-engine](<https://github.com/horsicq/DIE-engine>) — Detect It Easy 的 GUI 与控制台引擎源码，支持校验式特征库更新（MIT）。
- [gimli](<https://github.com/gimli-rs/gimli>) — 支持 no\_std 的零拷贝惰性 Rust DWARF 2–5 调试信息读写库（MIT 或 Apache-2.0）。

### 游戏与游戏引擎

- [DX-Ball](<https://github.com/N0zoM1z0/dx-ball>) — 使用 REA 和 Ghidra 进行中的 DX-Ball 重实现，需要原游戏文件。
- [TH04 环形弹幕重实现](<https://github.com/N0zoM1z0/th04>) — 在更大范围的游戏重实现中，针对 TH04 环形弹幕行为开展的 REA 研究。
- [OpenBattlefield2](<https://github.com/Moxnatiy/OpenBattlefield2>) — 尚未完成的 Refractor 2 重实现，含 REA 调查工具，需要原游戏。
- [GunZRs](<https://github.com/OpenRsG/GunZRs>) — Rust 游戏移植，附独立 REA 调查框架，需要原游戏素材。
- [OpenRCT2](<https://github.com/OpenRCT2/OpenRCT2>) — RollerCoaster Tycoon 2 引擎重实现，需要原游戏文件。
- [OpenMW](<https://github.com/OpenMW/openmw>) — Morrowind 引擎与编辑器重实现，需要原游戏数据，模组兼容性各异。
- [OpenTTD](<https://github.com/OpenTTD/OpenTTD>) — Transport Tycoon Deluxe 式运输经营模拟，可选用免费图像、音效与音乐素材。
- [ScummVM](<https://github.com/scummvm/scummvm>) — 为受支持的经典冒险与角色扮演游戏提供替代引擎，通常需要原游戏数据。
- [free-heroes4 (openh4)](<https://github.com/tallowmere/free-heroes4>) — 未完成的英雄无敌 IV 引擎及检查工具，需要原版 GOG 游戏数据。
- [Rook](<https://github.com/AsyncFinn/rook>) — 早期 Rust Roblox 引擎重实现，支持本地场景与 Luau 脚本；不是 Roblox 服务器客户端。
- [rct3++](<https://github.com/tomast1337/RCT3PlusPlus>) — 早期过山车大亨 3 格式工具与查看器，需要原游戏，尚非完整可玩引擎。
- [OpenRealm](<https://github.com/corepunch/open-realm>) — 面向暴雪时代数据的类 Quake 引擎，以魔兽争霸 III 为主要可玩目标；需要原版 MPQ 资源。
- [Jazz² Resurrection](<https://github.com/deathkiller/jazz2-native>) — Jazz Jackrabbit 2 的 C++ 重实现，支持广泛平台移植；需要原游戏文件。
- [Ruffle](<https://github.com/ruffle-rs/ruffle>) — 用 Rust 编写的 Adobe Flash Player 模拟器，支持桌面与网页；ActionScript 支持仍有缺口。
- [nv-rs](<https://github.com/slaterain/nv-rs>) — 用 Rust/Bevy 从零重实现辐射：新维加斯；需要原版 Data 目录。
- [OpenRA](<https://github.com/OpenRA/OpenRA>) — 自由 Westwood RTS 引擎，含红色警戒、泰伯利亚黎明与沙丘 2000 模组；并非 EA 官方重制。
- [OpenXcom](<https://github.com/OpenXcom/OpenXcom>) — X-COM：UFO Defense 与深海恐怖的开源克隆；需要未改装的原版资源。
- [OpenLoco](<https://github.com/OpenLoco/OpenLoco>) — Chris Sawyer's Locomotion 的 C++ 重实现；需要原游戏素材。
- [openblack](<https://github.com/openblack/openblack>) — 《黑与白》（2001）的现代 C++ 重实现；需要原游戏素材，不重新分发。
- [Daggerfall Unity](<https://github.com/Interkarma/daggerfall-unity>) — 在 Unity 中重现《上古卷轴 II：匕首雨》；需要免费 DOS 版匕首雨素材。
- [PvZ-Portable](<https://github.com/wszqkzqk/PvZ-Portable>) — 跨平台《植物大战僵尸》GOTY 重实现；需要原版 GOTY 素材。
- [dethrace](<https://github.com/dethrace-labs/dethrace>) — 借助符号驱动逆向重建《Carmageddon》（1997）引擎；需要原游戏数据。
- [OpenLara](<https://github.com/XProger/OpenLara>) — 经典《古墓丽影》开源引擎；需要原游戏数据。
- [OpenGOAL](<https://github.com/open-goal/jak-project>) — 《杰克与达克斯特》GOAL 反编译与原生 x86-64 PC 移植；需要 PS2 零售盘。
- [SiegeFX](<https://github.com/codingncaffeine/SiegeFX>) — C#/.NET 洁净室重实现《地下城围攻》（2002）；需要原版 .dsres 数据。
- [legend-of-legaia-re](<https://github.com/AndrewAltimit/legend-of-legaia-re>) — PSX《乐克乐克传说》逆向与 Rust 移植；自备光盘，不含索尼素材。
- [CorsixTH](<https://github.com/CorsixTH/CorsixTH>) — 《主题医院》（1997）重实现，支持现代系统与高清；需要原版素材。
- [Dusklight](<https://github.com/TwilitRealm/dusklight>) — 《黄昏公主》逆向重实现；需自备光盘转储。
- [OpenPrototype](<https://github.com/openprototype-game/openprototype>) — Prototype（1995）Rust 逆向移植；需自备光盘镜像。
- [OpenYAMM](<https://github.com/pjasicek/openyamm>) — 《魔法门》VI–VIII 的 C++/SDL3 重实现；需原版数据。
- [OpenTS](<https://github.com/OpenTS-Developers/OpenTS>) — 《命令与征服：泰伯利亚之日》引擎重建；需原版素材。
- [OpenTESArena](<https://github.com/afritz1/OpenTESArena>) — 洁净室《上古卷轴：竞技场》引擎；需原版 DOS 数据。
- [OpenRW](<https://github.com/rwengine/openrw>) — 《GTA III》开源引擎重实现；需原版 PC 游戏数据。
- [San Andreas Unity](<https://github.com/in0finite/SanAndreasUnity>) — Unity 版《GTA 圣安地列斯》引擎重实现；需自备原版安装。
- [xoreos](<https://github.com/xoreos/xoreos>) — BioWare Aurora 引擎重实现；目前仅有基础，尚无正常玩法。
- [OpenTS2](<https://github.com/LazyDuchess/OpenTS2>) — 《模拟人生 2》早期 Unity 重实现；需终极收藏版安装。
- [Open Scrantic](<https://github.com/glauberlima/open-scrantic>) — Johnny Castaway 屏保 Rust 重实现；需原版文件。
- [ReChan](<https://github.com/SilverwireGames/ReChan>) — PS1《成龙特技王》原生 C++ 重实现；需自备光盘镜像。
- [Marble Love](<https://github.com/magno73/marble-love>) — 街机《Marble Madness》逐函数 TypeScript 移植；需 MAME ROM。
- [OpenReliant](<https://github.com/OpenReliant/openreliant>) — 《StarLancer》（2000）引擎重实现，附格式工具；需正版游戏。
- [OpenEnroth](<https://github.com/OpenEnroth/OpenEnroth>) — 《魔法门》VI–VIII 引擎重实现；MM7 可玩，需游戏数据。
- [OpenAWE](<https://github.com/OpenAWE-Project/OpenAWE>) — 《心灵杀手》Northlight 引擎早期重实现；仅查看器，需游戏数据。
- [sacengine](<https://github.com/tg-2/sacengine>) — 《Sacrifice》（2000）D 语言引擎重实现；需原版地图与数据。
- [ByroRedux](<https://github.com/matiaszanolli/ByroRedux>) — 读取 Bethesda Gamebryo/Creation 数据的 Rust/Vulkan 引擎；不宣称玩法对等。
- [MeitouClient](<https://github.com/VlcekM/MeitouClient>) — C#/.NET 版 Kenshi 引擎重实现，Vulkan 渲染；早期可玩切片，需正版游戏。
- [LEGO Island Decompilation (isle)](<https://github.com/isledecomp/isle>) — 《LEGO Island》1.1 匹配式反编译，三个零售二进制可逐字节重现；需原版游戏。
- [SpaceCadetPinball](<https://github.com/k4zmu2a/SpaceCadetPinball>) — 《太空军校生弹球》逆向为可移植 C++/SDL2；需原版数据文件。
- [fheroes2](<https://github.com/ihhub/fheroes2>) — 用 C++ 重现《英雄无敌 II》引擎；需要原版或免费试玩数据。
- [GLSMAC](<https://github.com/afwbkbc/glsmac>) — 用 OpenGL/SDL2 重实现《半人马座阿尔法》（含资料片）；需原版；尚属 pre-1.0。
- [Underworld Exhumed](<https://github.com/abedegno/underworld-exhumed>) — 字节匹配的地下世界 I/II 反编译，含原生与 WASM 移植；需原版数据。
- [Halo 2 Decompilation](<https://github.com/kirklandsig/halo2-decompiled>) — 初代 Xbox《光环 2》零售程序的匹配反编译（C/C++）；进行中；需自备光盘。
- [Super Mario 64 DS Decompilation](<https://github.com/tangosdev/sm64ds-decomp>) — 字节匹配的《超级马力欧 64 DS》反编译，含 Windows PC 移植；需卡带转储。
- [gt4-decomp](<https://github.com/gustavocanepa/gt4-decomp>) — 匹配的《跑车浪漫旅 4》（PS2）引擎反编译；无游戏数据；姊妹 gt4-native 尚不可玩。
- [UnderworldGodot](<https://github.com/hankmorgan/UnderworldGodot>) — 用 Godot 重做地下世界 I/II（pre-alpha）；需原版文件；交互地图查看器含大量逻辑。
- [1oom](<https://github.com/1oom-fork/1oom>) — 重现 1993《银河飞将》引擎；需要原版 v1.3 LBX 文件。
- [khdays-decomp](<https://github.com/Yokimitsuro/khdays-decomp>) — 匹配的《王国之心 358/2 Days》（DS）反编译；接近完成；需自备 ROM。
- [Shiloh](<https://github.com/Asterber/shiloh>) — 用 Rust/SDL2/WASM 运行 1998《X 档案》游戏；独立重写；需玩家自备副本。
- [Nanolathe](<https://github.com/nanolathe-gg/nanolathe>) — 净室重实现的《横扫千军》向 2.5D RTS 引擎（Go）；需原版 TA 文件；含多人与浏览器试玩。
- [Forza Horizon 1: ReImagined](<https://github.com/FH1-ReImagined/ForzaHorizon1-ReImagined>) — 初代《极限竞速：地平线》静态重编译，Windows 和 Linux 启动器基于玩家自备的合法原版在本机构建游戏。
- [impacto](<https://github.com/CommitteeOfZero/impacto>) — 开源 MAGES. 视觉小说引擎重实现（C++/OpenGL）；需原版游戏数据；跨平台进行中。
- [Knuckles' Chaotix Recompiled](<https://github.com/YuutaTsubasa/ChaotixRecompiled>) — 世嘉 32X《Chaotix》静态重编译为原生 C++/SDL3；自备 ROM；非模拟器。
- [Chupathingy](<https://github.com/ChupathingyCE/chupathingyce>) — 《光环：战斗进化》反编译的原生多端移植；自备 Xbox/PC/CE 地图；兼容 OpenCE 在线。
- [khdays-port](<https://github.com/Yokimitsuro/khdays-port>) — 基于 khdays-decomp 的《王国之心 358/2 Days》原生 PC 运行时；需自备 ROM；Windows x64 进行中。
- [Dune Dynasty](<https://github.com/gameflorist/dunedynasty>) — 基于 OpenDUNE 逆向引擎的《沙丘 II》重制；宽屏/HiDPI、类 C&C 操作、遭遇战/多人；需自备数据。
- [OpenSHC](<https://github.com/sourcehold/OpenSHC>) — 以钩子 DLL 逐步开源重实现《要塞：十字军》1.41，目标功能等价；需自备 Latin 1.41。
- [WoodyRE](<https://github.com/jjmhalew/WoodyRE>) — 逆向重实现 2001 年《啄木鸟伍迪大逃亡》引擎；需自备 CD/ISO；Windows/Linux/Android/Switch。
- [Horizon](<https://github.com/horizon-rust/horizon>) — 非官方《我的世界》Java 26.3 的 Rust 重写，含差分 harness；经启动器自备原版；不含 Mojang 代码。
- [Silent Hill PC Port](<https://github.com/SlickAmogus/silent-hill-decomp>) — 基于 PSX 反编译与 PsyCross 的《寂静岭》原生 Windows/Linux 移植；战役可通关；自备光盘；非模拟器/非静态重编译。
- [sotn-decomp](<https://github.com/Xeeynamo/sotn-decomp>) — 《月下夜想曲》PS1/PSP（DXC 欧版）/Saturn 匹配反编译；可字节级重建；自备 dump。非独立可玩 remake。
- [GoldenEye 007 PC Port](<https://github.com/jkdansereau/goldeneye-pc-port>) — 基于 n64decomp/007 的《黄金眼 007》原生 PC 移植；宽屏/约 60fps/分屏；自备 NTSC-U ROM；非模拟器/非二进制重编译。
- [OpenSmash-Ultimate](<https://github.com/OpenSmash-Ultimate/ssbu-recomp>) — SSBU 静态重编译至原生 Windows x64（Vulkan 运行时）；仅工具/运行时；自备 dump+密钥；产品名 OpenSmash-Ultimate。
- [KartPad](<https://github.com/chrissotraidis/kartpad>) — 《马里奥赛车 Wii》（及 Retro Rewind）原生静态重编译，面向 Android Vulkan 与 Apple Metal；基于 WiiCompiled；自备 PAL RMCP01 rev0。
- [OpenCrystalCaves](<https://github.com/OpenCrystalCaves/OpenCrystalCaves>) — 非官方《水晶洞穴》引擎重实现；第 1 集可玩（仓内共享版）；零售第 2–3 集需自备 Steam/GoG 数据。
- [aoe](<https://github.com/FolkertVanVerseveld/aoe>) — 跨平台自由软件重制/移植经典《帝国时代》与《罗马复兴》；从反汇编重建部分 Genie；自备数据。
- [homm3-decomp](<https://github.com/sushi-shi/homm3-decomp>) — 《英雄无敌 III Complete》（HEROES3.EXE）匹配 C++ 反编译；Windows 约 99% 匹配；自备可执行文件；研究构建，非即开即玩 remake。
- [sotc-decomp](<https://github.com/TheRealestNwah/sotc-decomp>) — 《旺达与巨像》PS2 NTSC-U 匹配反编译，面向未来原生 PC 移植；XFF 约 75% 匹配 C；原生移植未开工。
- [Lost Odyssey Recomp](<https://github.com/freefrank/LostOdysseyRecomp>) — Xbox 360《失落的奥德赛》实验性原生 PC/Android 静态重编译移植（XenonRecomp 系）；自备碟片/XEX；非模拟器。
- [Tenkaichi3Decomp](<https://github.com/z3xox/Tenkaichi3Decomp>) — 基于匹配反编译 BT3-Decompiled 的《武道会 3》原生 PC 移植；Vulkan/OpenGL；自备美版碟；非模拟器。
- [namco22-decompile](<https://github.com/spacestate1/namco22-decompile>) — 1990 年代 Namco System 21/22/23 街机（Prop Cycle、Rave Racer、Time Crisis 等）原生 PC 重建；自备 MAME ROM。
- [doaxvb-re](<https://github.com/NoRain211/doaxvb-re>) — Xbox《死或生 沙滩排球》原生 PC 静态重编译移植（手写运行时）；自备美版 Xbox；beta/RC。
- [cps2recomp](<https://github.com/tmcleroy/cps2recomp>) — Capcom CPS-2（及部分 CPS-1）非官方原生 PC 静态重编译移植；统一启动器；自备 ROM；Beta。
- [SCDA-XBERecomp](<https://github.com/TGP482/SCDA-XBERecomp>) — Xbox《细胞分裂：双重间谍》非官方原生 Windows 静态重编译移植；自备 ISO/数据；D3D12。
- [BattleShip](<https://github.com/JRickey/BattleShip>) — N64《任天堂明星大乱斗》原生多平台移植（ssb-decomp-re + libultraship/Torch）；自备匹配 ROM。
- [doa2u-re](<https://github.com/NoRain211/doa2u-re>) — Xbox《死或生 2 终极版》原生 PC 静态重编译移植（手写运行时）；自备 Ultimate ISO；Alpha 拉起中。
- [rac1-decomp](<https://github.com/OpenRAC/rac1-decomp>) — OpenRAC 旗下《瑞奇与叮当》PS2 匹配反编译（WIP）；目标字节级重建；自备光盘。
- [Code Veronica Recomp](<https://github.com/kastieloficial/RE-Code-Veronica-PS3-HD-Recomp-PC>) — PS3《代号：维罗妮卡 X》非官方原生 Windows 静态重编译移植；启动器+SRT；自备 PSN 01.00。
- [memory-of-alessa](<https://github.com/dreamingmoths/memory-of-alessa>) — 《寂静岭3》PS2 早期 WIP 匹配反编译（含 SH2 引擎）；目标字节级重建；自备光盘。
- [lain-psx-decompiled](<https://github.com/Y0oshi/lain-psx-decompiled>) — 《玲音》PSX 匹配反编译（321/321）加 Win/macOS/Linux 原生客户端；自备双碟转储。
- [oracles-decomp](<https://github.com/kirby-letsgo/oracles-decomp>) — 《塞尔达传说：不可思议的树果》原生多端移植（无模拟器）；自备美欧 ROM。
- [Downhill Revived](<https://github.com/skuza-oss/downhill-revived>) — 《Downhill Domination》PS2 匹配反编译原生 Win PC 移植；Mac/Linux 实验性；自备美版光盘。
- [saga](<https://github.com/opensagadev/saga>) — 《乐高星球大战：完整传奇》Android x86 匹配反编译；拟作 saga64 基础；自备游戏文件。
- [TotK Recomp](<https://github.com/valentderah/totk-pc-recomp>) — 《塞尔达传说 王国之泪》早期静态重编译，原生 Windows/Linux x86-64；用你自己合法获得的拷贝在本机构建。
- [LAS Recomp](<https://github.com/peiikai/LASRecomp>) — 《塞尔达传说 织梦岛》（Switch）Beta 版静态重编译，原生 Windows、Apple Silicon macOS 与 Linux，含随机化模式；需自备拷贝。
- [GTA VCS Recomp](<https://github.com/gothamor/gta-vcs-recomp>) — 《侠盗猎车手：罪恶都市传奇》（PS2 美版）开发中的原生 Windows/Linux 静态重编译移植；用你自己的 ISO 构建。
- [PS2 Web Recomp](<https://github.com/snuri00/ps2-web-recomp>) — 把 PS2 Emotion Engine 代码静态重编译为 WebAssembly，配合 WebGPU 运行时；《GT 赛车 4》与《战神 II》可在浏览器运行。
- [Wind Waker HD Recomp](<https://github.com/ZeldaWWHDRecomp/ZeldaWWHDRecomp>) — 《风之杖 HD》（Wii U）静态重编译，原生 macOS、Windows、Linux 与 Android，可完整通关；需自备拷贝。
- [B2recomp](<https://github.com/K0NL/B2recomp>) — 《猎天使魔女 2》（Switch）Windows 静态重编译；游戏在你的电脑上由你自己的拷贝构建。序章可通关，后续章节测试中。
- [SpeedBreaker](<https://github.com/SpeedBreakerProject/speedbreaker>) — 《极品飞车：最高通缉》（Xbox 360）静态重编译，支持 Steam Deck、Linux 和 Mac，Windows 测试中；最高 4K、超宽屏与分屏。需自备光盘。
- [Takedawn](<https://github.com/xenophobentx/takedawn>) — 《火爆狂飙 3》（Xbox）静态重编译，支持 Mac、Windows、Linux、Steam Deck 和 Android，4 倍分辨率与超宽屏。需自备美版光盘。
- [Conker’s Bad Fur Day: Recompiled](<https://github.com/sciaschi/CBFD-Recompiled>) — 《坏松鼠的倒霉日》（美版）N64Recomp 移植，支持 Windows、Linux 和 macOS，含宽屏、鼠标瞄准、模组和材质包；需自备拷贝。
- [ico-pc](<https://github.com/nathanialf/ico-pc>) — 《ICO》（PS2）反编译原生移植，支持 Windows、Linux、Steam Deck、Android、Mac 和 iPhone；可选宽屏与更清晰画面。需自备光盘。
- [The Darkness Recomp](<https://github.com/portingpete/The-Darkness-Recomp>) — 《黑暗领域》（Xbox 360）静态重编译为原生 Windows，Direct3D 11、键鼠操作和画面选项；需自备解出的游戏文件。
- [ReStreet](<https://github.com/samuelit0davila/fifa-street-pc-port>) — 由 Xbox 360 版重编译的《FIFA 街头足球》（2012）Windows 版，带启动器、好友和社区服务器在线对战。需自备拷贝。
- [God of War Recomp](<https://github.com/KIexster/god-of-war-recomp>) — 《战神》（PS2）实验性 PS2Recomp 移植，原生 Windows 和 Linux；可进入游戏，尚未完整通关。需自备拷贝。
- [Black 2006 Recomp](<https://github.com/portingpete/Black-2006-Recomp>) — 《黑色》（2006，初代 Xbox）实验性 XboxRecomp Windows 移植；启动器在本机用你自己的光盘构建游戏。
- [ff7-decomp](<https://github.com/Xeeynamo/ff7-decomp>) — 《最终幻想 VII》PS1 美版匹配反编译；用原世代 MIPS 工具链重建代码；自备光盘。
- [BFM-decomp](<https://github.com/Druthulu/BFM-decomp>) — 《武藏传》PS1 匹配反编译；项目称 218 个二进制可字节级重建；自备 redump。
- [god-hand-decomp](<https://github.com/LucasPicoli/god-hand-decomp>) — 《神之手》PS2 WIP 匹配反编译；仅反编译、明确不做移植；自备 NTSC-U 光盘。
- [nsmb（NSMB-Decomp）](<https://github.com/NSMB-Decomp/nsmb>) — 《新超级马里奥兄弟》DS 早期匹配反编译；尚不能编出完整 ROM；自备 dump；异于 NSMBU recomp。
- [Vandal Hearts PC Port](<https://github.com/HalmyLyseas/VandalHearts-PcPort>) — 《破坏神》PS1 字节级匹配反编译原生 Windows/Linux 移植；自动识别美/亚/日光盘；自备光盘。
- [MarioKart64Recomp](<https://github.com/sonicdcer/MarioKart64Recomp>) — 《马里奥卡丁车64》经 N64: Recompiled 与 RT64 静态重编译原生移植；高帧率与宽屏；自备 ROM。
- [sly1](<https://github.com/TheOnlyZac/sly1>) — 《狡狐大冒险》PS2（NTSC-U SCUS\_971.98）WIP 匹配反编译；目标匹配源码重建引擎；自备光盘。
- [gow-psp-recomp](<https://github.com/DrummingBird1/gow-psp-recomp>) — 《战神》PSP（奥林巴斯之链/斯巴达之魂）非官方静态重编译 Windows 移植；启动器；自备美版光盘。
- [redalert2-recomp](<https://github.com/sp00nznet/redalert2-recomp>) — RA2 / 《尤里的复仇》Win32 二进制静态重编译为原生 C + D3D11；非 OpenRA；自备安装。
- [ac-decomp](<https://github.com/ACreTeam/ac-decomp>) — GameCube《动物森友会》美版 Rev 0 匹配反编译；自备 dump；异于 N64 af。
- [MarathonRecomp](<https://github.com/sonicnext-dev/MarathonRecomp>) — Xbox 360《索尼克：刺猬》（2006）非官方 PC 移植（Xenon/Xenos 重编译）；WIP 暂不面向公众；自备文件。
- [af](<https://github.com/zeldaret/af>) — N64《どうぶつの森》匹配反编译 WIP；自备 ROM 重建相同 ROM；明确非 PC 移植。
- [rood-reverse](<https://github.com/ser-pounce/rood-reverse>) — PS1《流浪者传说》字节匹配反编译（SLUS\_010.40 + PRG/特效）；面向现代互通；自备碟片。
- [brawl](<https://github.com/doldecomp/brawl>) — Wii《大乱斗X》美版 Rev 2 匹配反编译 WIP；自备 dump；异于 SSBU 重编译。
- [Fable-2-Recomp](<https://github.com/himdo/Fable-2-Recomp>) — Xbox 360《神鬼寓言 2》GOTY 经 ReXGlue 静态重编译；Windows 启动器提取受支持光盘镜像；自备 GOTY 镜像。
- [XCX Recomp](<https://github.com/jmars125/xcx-recomp>) — 《异度神剑 X 终极版》（Switch）静态重编译为带 Vulkan 的原生 Windows x86-64；早期开发；自备 dump。
- [XC2 Recomp](<https://github.com/AksharDP/xc2-recomp>) — 《异度神剑 2》早期静态重编译，面向 Windows 和 Linux。作者报告可到达 Goldmouth，需自备合法原版。
- [Alien Resurrection: Recompiled](<https://github.com/DiegoDeDios/AlienReRecomp>) — 《异形：复活》（PS1 美版）经静态 MIPS 重编译的 macOS/Windows/Linux 原生移植；现代渲染；自备美版光盘。
- [srw64-recomp](<https://github.com/dyzz/srw64-recomp>) — 《超级机器人大战 64》（N64 日版 Rev 0）非官方原生重编译，支持桌面、Deck、Android 与 Switch；有翻译和宽屏；自备 ROM。
- [Recompia](<https://github.com/Dittobyte/Recompia>) — 《宝可梦 Pokopia》静态重编译，主要适配游戏更新 3.0.0，覆盖 Windows、Linux、macOS 和 Android，需自备合法原版。
- [mkw-recomp](<https://github.com/adriadam10/mkw-recomp>) — 将《马里奥赛车 世界》（Switch 2，1.0.0）静态重编译为 Linux/Windows 原生程序；AArch64 先译为 C，NVN2 建在 Vulkan 上；早期；需自备 dump。
- [GT3 Revisited](<https://github.com/matt-pulsipher/GT3-revisited>) — 独立重实现《GT 赛车 3 A-Spec》引擎，覆盖桌面、移动端和 VR，需自备合法原版光盘映像。
- [smm2recomp](<https://github.com/smm2recomp/smm2recomp>) — 将《超级马里奥制作大师 2》（v3.0.3）静态重编译为 Windows、Linux、macOS、iOS 与 Android 原生移植；需自备合法取得的 3.0.3 dump。
- [BanjoRecomp](<https://github.com/BanjoRecomp/BanjoRecomp>) — 《班卓熊大冒险》（N64 美版 1.0）经 N64: Recompiled 与 RT64 原生移植至 Windows/Linux/macOS；不含资源，需自备美版 1.0 ROM。
- [Donkey Kong 64 Recompiled](<https://github.com/Rainchus/Donkey-Kong-64-Recompiled>) — 《大金刚 64》（N64 美版）经 N64: Recompiled 与 RT64 原生移植至 Windows/Linux；不含资源，需自备美版 ROM。
- [REDRIVER2](<https://github.com/OpenDriver2/REDRIVER2>) — 将《Driver 2》从 PlayStation MIPS 逆向到 C 的 Windows/Linux 原生移植；不含游戏数据。
- [SDLPAL](<https://github.com/sdlpal/sdlpal>) — 以 SDL 重实现经典中文 RPG《仙剑奇侠传》（PAL）；不含原作游戏数据。
- [The Minish Cap 3DS](<https://github.com/EstebanPdN/zelda-tmc-3ds>) — 基于 tmc 反编译的《缩小帽》任天堂 3DS 双屏原生移植；不含 ROM 或任天堂资源。
- [DownpourRecomp](<https://github.com/LittleBitUA/DownpourRecomp>) — 经 Xbox 360 静态重编译到 x86-64 的《寂静岭：暴雨》非官方 Windows 原生移植；不含游戏数据，需自备美版或欧版拷贝。
- [Dinosaur Planet Recompiled](<https://github.com/DinosaurPlanetRecomp/dino-recomp>) — 经 N64: Recompiled 与 RT64 将 2000 年 12 月《恐龙星球》N64 原型原生移植至 Windows/Linux；不含资源，需自备该原型 ROM。
- [Goemon64Recomp](<https://github.com/klorfmorf/Goemon64Recomp>) — 经 N64: Recompiled 与 RT64 将《神秘忍者：五右卫门主演》（N64 美版）非官方原生移植至 Windows、Linux 和 macOS；不含资源，需自备美版 ROM。
- [The Simpsons Game Recompiled](<https://github.com/YesterMester/TheSimpsonsGameRecomp>) — 经静态重编译将《辛普森一家》游戏（Xbox 360，2007）原生移植至 Linux、Steam Deck 和 Windows，另有 Android 预览；不含游戏数据，需自备拷贝。
- [DKC1Recomp](<https://github.com/elliotttate/DKC1Recomp>) — 将《超级大金刚》（超任美版 v1.0）静态重编译为 Windows、macOS 与可选 iOS 原生移植；非模拟器；不含 ROM。
- [DPRecomp](<https://github.com/LittleBitUA/DPRecomp>) — 将《致命预感》（Xbox 360）静态重编译为 Windows 原生移植，含 60 FPS、鼠标视角与 FSR 3；非模拟器；需自备光盘。
- [Mega Man X4 Recompiled](<https://github.com/mstan/MegaManX4Recomp>) — 将《洛克人 X4》（PS1 美版）静态重编译为 Windows/Linux 原生移植，可选双人合作与联机；非模拟器；需自备光盘。
- [Cricket 07 Browser](<https://github.com/Dhaiwat10/cricket07-browser>) — 将《EA Sports Cricket 07》（2006，PC）静态重编译，可在浏览器标签页或原生 Mac 应用中运行；非模拟器；需自备游戏。
- [th06](<https://github.com/GensokyoClub/th06>) — 《东方红魔乡》1.02h 的匹配 C++ 反编译（reccmp）；需自备原版可执行文件，不重新分发。
- [OpenShao](<https://github.com/OAleex/OpenShao>) — 《真人快打：少林武僧》（Xbox）静态重编译的原生 Windows/Linux 移植；不含游戏本体。
- [PGR4-ReGPU](<https://github.com/zer0ducksgiven/PGR4-ReGPU>) — 经 XenonRecomp + ReGPU Direct3D 12 的《Project Gotham Racing 4》（Xbox 360）原生 Windows 移植；不附带游戏。
- [WarioRecomp](<https://github.com/santiagovalencia109/Wario-Land-Shake-It-Native-PC>) — 经 WiiCompiled 静态重编译的《Wario Land: Shake It!》（Wii）非官方原生 Windows/Linux 移植；不附带游戏。
- [ShadowRecomp](<https://github.com/FoxWorkshop/ShadowRecomp>) — 经静态重编译的《Shadow the Hedgehog》（Xbox）非官方原生 Windows/Linux 移植；不附带游戏。
- [Ace Combat 5 Static recompilation](<https://github.com/sal063/Ace-Combat-5-Static-recompilation>) — 经静态重编译并用 Vulkan 渲染的《Ace Combat 5》（PS2）原生 Windows 移植；与 AC6Recomp 不同；不附带游戏。
- [SkiesOfArcadiaLegends-Recomp](<https://github.com/ogdanimal/SkiesOfArcadiaLegends-Recomp>) — 《Skies of Arcadia Legends》（GameCube）的非官方 Windows、Linux、macOS 与 Android 原生移植，经静态重编译完成；不附带游戏。
- [Snap64Recomp](<https://github.com/JackandBeans/Snap64Recomp>) — 《Pokémon Snap》（N64 美版）的非官方原生移植，用 N64: Recompiled 静态重编译、RT64 绘制；不附带游戏。
- [DQ8Recomp](<https://github.com/Sinan-Karakaya/DQ8-Recompiled>) — 用 PS2Recomp 静态重编译《Dragon Quest VIII》（PS2）的实验性非官方原生移植；不附带游戏或 BIOS。
- [Midtown Madness 3 PC Native](<https://github.com/lakshya16157/midtown-madness-3-PC-Native>) — 经静态重编译的《Midtown Madness 3》（Xbox，2003）非官方 Windows/Linux 原生移植，带 Direct3D 11 与 Vulkan；不附带游戏。
- [split2-recomp](<https://github.com/phobos665/split2-recomp>) — 《TimeSplitters 2》（Xbox）的非官方 Windows、macOS 与 Linux 原生移植，经静态重编译，用自备的 PAL 或美版拷贝构建；不附带游戏。
- [wc2-re](<https://github.com/neuromancer/wc2-re>) — 《Wing Commander II》Kilrathi Saga 版可执行文件的逐字节一致源码重建，附原生 SDL2 移植；使用自备游戏数据，不附带游戏。
- [source-recomp](<https://github.com/kanapitsas/source-recomp>) — 《Portal 2》《Half-Life 2》《Portal》的非官方 Apple 芯片 Mac 与 iPhone 原生移植，由自备的 Linux 版静态重编译；不含游戏文件。
- [DefJamFFNY-recomp](<https://github.com/vyanhursky/DefJamFFNY-recomp>) — 《Def Jam: Fight for NY》（Xbox）的非官方 Windows、macOS 与 Linux 原生移植，经静态重编译，用自备美版拷贝构建；不含游戏文件。
- [fci-recomp](<https://github.com/VinceIP/fci-recomp>) — 《Far Cry Instincts》及《Evolution》（Xbox）的非官方 Windows 原生移植，经静态重编译，含战役、地图编辑器与联机；不含游戏文件。
- [Rogue Galaxy Recompiled](<https://github.com/victor-takai/rogue-galaxy-recomp>) — 《Rogue Galaxy》（PS2 美版）的非官方 Windows 与 Linux 原生移植，基于 PS2Recomp、用自备光盘镜像构建；早期预发布，不附带游戏。
- [Wii Party Recomp](<https://github.com/arelkair/wiiparty-recomp>) — 面向 Windows 与实验性 Linux 的 Wii Party 静态重编译测试版，需自备合法获得的原版光盘在本机生成。
- [F-Zero GX Decompilation](<https://github.com/karamzov123/fzero-gx-decomp>) — 面向 GameCube 游戏 F-Zero GX 的匹配源码项目，不是 PC 移植，需自备合法获得的原版用于本机构建。
- [Julius](<https://github.com/bvschaik/julius>) — 重实现 Caesar III 引擎，保留原版玩法，加入宽屏与界面改进；需自备合法获得的原版游戏文件。
- [VCMI](<https://github.com/vcmi/vcmi>) — 重实现 Heroes III 引擎，提供模组工具与地图编辑器；需自备合法获得的原版数据。
- [OpenKeeper](<https://github.com/tonihele/OpenKeeper>) — 基于 Java 和 jMonkeyEngine，目标为 Dungeon Keeper II 1.7；开发版需自备合法获得的原版素材。
- [Rigel Engine](<https://github.com/lethal-guitar/RigelEngine>) — 可原生运行的 C++ 引擎重实现，支持宽屏与快速存档；需自备合法获得的 Duke Nukem II 数据。
- [Freeserf](<https://github.com/freeserf/freeserf>) — 使用自备合法获得的 DOS 或 Amiga 版数据重现第一代 The Settlers；原版存档不保证全部可用。
- [Exult](<https://github.com/exult/exult>) — 面向现代系统的 Ultima VII 引擎，需自备合法获得的 The Black Gate 或 Serpent Isle 数据。
- [GemRB](<https://github.com/gemrb/gemrb>) — 可移植的 Infinity Engine 重实现，附小型演示；玩原作时需自备合法获得的游戏数据。
- [EasyRPG Player](<https://github.com/EasyRPG/Player>) — 适用于 RPG Maker 2000、2003 与 EasyRPG 游戏的开源解释器，使用 liblcf 读取项目数据。
- [FreeCol](<https://github.com/FreeCol/freecol>) — 独立运行的 Colonization 式开源回合制策略游戏，包含按各自许可证分发的代码和内容。
- [SO3 Decompilation](<https://github.com/celophi/so3-decomp>) — 仍在进行的 PS2 版 Star Ocean: Till the End of Time 匹配反编译；需自备合法获得的原版。
- [pso-decomp](<https://github.com/zeroz41/pso-decomp>) — 仍在进行的 GameCube 版 Phantasy Star Online Episode I & II Plus 匹配反编译；需自备合法获得的原版。
- [OpenGothic](<https://github.com/Try/OpenGothic>) — 面向现代图形 API 的 Gothic II: Night of the Raven 引擎重实现；需自备合法获得的原版游戏拷贝。
- [Breath of Fire IV recomp](<https://github.com/plaught-armor/bof4-recomp>) — 在用户本机将 PlayStation 美版游戏的 MIPS 代码静态转换为 Odin 的原生移植；需自备合法获得的原版游戏。
- [AfroSamuraiRecomp](<https://github.com/LomoXSoft/AfroSamuraiRecomp>) — 使用 ReXGlue 在本机重编译 Xbox 360 游戏的 Windows x64 移植，尚在开发中；需自备合法获得的原版游戏。
- [SSX 3 Rust port](<https://github.com/andersfischernielsen/ssx3-decomp>) — 美版 PlayStation 2 游戏的原生 Rust 移植，采用 wgpu 渲染器和本地参考重编译器；需自备合法获得的原版游戏。
- [Overbright](<https://github.com/j0braun/overbright>) — 以 Rust 与 wgpu 重实现《极品飞车：地下狂飙 2》引擎；需自备合法获得的 PC 原版游戏以提供数据文件。
- [SMT IV Recomp](<https://github.com/Invictus-potens/smt4-recomp>) — 原生 Windows 重编译项目，将 3DS 游戏的 ARM 代码转换成 C 并在用户电脑上构建；需自备合法获得的原版游戏。
- [Sonic Riders Recomp](<https://github.com/teclilla18/sonic-riders-recomp>) — GameCube 版的非官方静态重编译项目；桌面安装器在用户电脑上构建，需自备合法获得的原版游戏。
- [The Suffering Recomp](<https://github.com/Anthonyp85/TheSuffering-Recomp>) — 非官方 Windows 和 Linux 移植，首次运行时在本机编译游戏代码；需自备合法获得的 Xbox 原版游戏。
- [inFAMOUS 2 PC Port](<https://github.com/SamiEnazi/infamous2-port>) — 用静态重编译实现的《声名狼藉2》非官方 Windows/Linux 原生移植；Setup 在本机从自备 PS3 拷贝构建。
- [Tenchu Z Recomp](<https://github.com/8bitninja64/TenchuZ-PC>) — 用静态重编译实现的《天诛 千乱》非官方 Windows/Linux 原生移植；发行包不含游戏代码，需自备光盘编译。
- [openage](<https://github.com/SFTtech/openage>) — openage v0.6.0 是 Genie Engine 的独立开源重实现，并非可玩的替代品。项目不随附原游戏素材，需自备合法获得的原版游戏。
- [FF7Recomp 安卓版](<https://github.com/bhuiyah/ff7-recomp-android>) — 非官方 ARM64 安卓移植，从你合法获得的 Steam 当前 PC 版在设备上构建，不支持 2013 版或 PS1 原版。
- [liblcf](<https://github.com/EasyRPG/liblcf>) — 用于读写 RPG Maker 2000/2003 项目数据的 C++ 库；附带 LCF2XML，可在 LMU 地图、LDB 数据库等格式与 XML 之间双向转换。

### 桌面与效率应用

- [PhotoCraft](<https://github.com/storytold/photocraft>) — 早期测试版的 Rust 图像编辑器，面向 Photoshop 式工作流程，尚不能直接替代专业日常使用。
- [VectorCraft](<https://github.com/storytold/vectorcraft>) — 测试版 Rust 矢量绘图应用，面向 Illustrator 式工作流程。
- [FilmCraft](<https://github.com/storytold/filmcraft>) — 测试版 Rust 视频编辑器，面向 Premiere 式剪辑、调色和音频工作流程。
- [LightCraft](<https://github.com/storytold/lightcraft>) — 测试版 Rust 照片管理与 RAW 处理应用，面向 Lightroom 式工作流程。
- [PdfCraft](<https://github.com/storytold/pdfcraft>) — 测试版 PDF 工具，面向 Acrobat 式阅读、整理、批注和表单工作流程。
- [EffectCraft](<https://github.com/storytold/effectcraft>) — 测试版 Rust 动态图形与合成工具，面向 After Effects 式工作流程。
- [DesignCraft](<https://github.com/storytold/designcraft>) — 测试前期的 Rust 排版与出版应用，面向 InDesign 式工作流程。
- [FigCraft](<https://github.com/storytold/figcraft>) — 早期测试版的净室 Figma 式界面设计（Rust），尚不能直接替代 Figma。
- [WordCraft](<https://github.com/storytold/wordcraft>) — 测试版 Rust 文字处理与文档排版应用，面向 Word 式工作流程。
- [DeckCraft](<https://github.com/storytold/deckcraft>) — 测试版 Rust 幻灯片编辑与演示应用，面向 PowerPoint 式工作流程。
- [CADCraft](<https://github.com/storytold/cadcraft>) — 测试前期的 Rust CAD 绘图应用，面向 AutoCAD 式流程；保存可能丢失不支持的图元。
- [GridCraft](<https://github.com/storytold/gridcraft>) — 测试版 Rust 电子表格应用，面向 Excel 式表格、公式和图表工作流程。
- [Wine](<https://github.com/wine-mirror/wine>) — 面向类 Unix 系统的 Windows API 兼容层，应用兼容性各异。
- [paper-rs](<https://github.com/michaelshimeles/sketch>) — 原生 Rust 的 Paper 式画布应用，记录了 REA 研究过程；渲染和平台支持仍有缺口。
- [open-claude-ui](<https://github.com/Caho1/open-claude-ui>) — 高保真 Claude 桌面 UI 的 React 重实现；作者记录了 REA 辅助分析。
- [ReaCut（映刻）](<https://github.com/Xiangyu-CAS/rea-capcut>) — 面向剪映／CapCut 的独立视频编辑器；作者记录了用 REA 研究界面与项目格式。
- [BIMCraft](<https://github.com/IPedrax/BIMCraft>) — Rust 净室实现的 Revit 式 BIM 应用，含平面、剖面、图纸、IFC 和可供智能体调用的命令接口；早期开发中。
- [psd-tools](<https://github.com/psd-tools/psd-tools>) — 用于读写 PSD、PSB 底层文件结构的 Python 库，也能将图层图像导出到 Pillow 或 NumPy。
- [pyreadstat](<https://github.com/Roche/pyreadstat>) — ReadStat 的 Python 封装，可将 SAS、SPSS 和 Stata 数据读取到数据框，并写出其中部分格式。
- [libxls](<https://github.com/libxls/libxls>) — 用于读取旧版二进制 Excel 工作簿的 C 库，附带 xls2csv 工具，将单元格值导出为 CSV。
- [libfreehand](<https://github.com/LibreOffice/libfreehand>) — 通过 librevenge 绘图接口解析 FreeHand 矢量文档的库，可供其他软件导入旧版插画。
- [libmspub](<https://github.com/LibreOffice/libmspub>) — 读取和转换 Microsoft Publisher 文件的 C++ 库及工具，解析器通过 librevenge 绘图回调输出文档内容。
- [MDB Tools](<https://github.com/mdbtools/mdbtools>) — 一套用于查看 Microsoft Access 数据库并将表导出为 CSV 等格式的库和命令行工具，无需打开 Access。
- [GPSBabel](<https://github.com/GPSBabel/gpsbabel>) — 在不同 GPS 数据格式间转换航点、轨迹和路线；例如，可读写 MapSource 和 BaseCamp 使用的 Garmin GDB 文件。
- [libvisio](<https://github.com/LibreOffice/libvisio>) — 读取 Visio 绘图的库及工具，可解析并导入二进制 VSD、XML VDX 和封装的 VSDX 文件。
- [libcdr](<https://github.com/LibreOffice/libcdr>) — 读取与转换 CorelDRAW 二进制图稿的库及工具，通过 librevenge 绘图接口输出内容。
- [libetonyek](<https://github.com/LibreOffice/libetonyek>) — 读取和转换 Apple iWork 文档的库及工具，对演示文稿、文字文档和电子表格分别提供导入支持。
- [libdxfrw](<https://github.com/LibreCAD/libdxfrw>) — LibreCAD 的独立 C++ 库，可读写 ASCII 和二进制 DXF；固定提交亦说明了实验性的 DWG 处理路径。
- [libqxp](<https://git.libreoffice.org/libqxp/>) — 读取早期 QuarkXPress 版面文件的库及工具；导入 API 将解析后的内容交给 librevenge 绘图接口。
- [libpagemaker](<https://git.libreoffice.org/libpagemaker/>) — 读取和转换旧版 PageMaker 文档的库及工具，用于提取版面内容，不用于编辑或保存原生 PageMaker 文件。
- [libzmf](<https://git.libreoffice.org/libzmf/>) — 导入旧版图稿的库及工具。发行版解析器会将识别出的 Zoner Draw、Zebra 和 BMI 位图输入交给不同的处理器。
- [LibRaw](<https://github.com/LibRaw/LibRaw>) — LibRaw 为照片工具提供统一接口，用于读取受支持的相机 RAW 文件中的传感器数据、处理所需元数据和内嵌预览。
- [Exiv2](<https://github.com/Exiv2/exiv2>) — Exiv2 是图像元数据库及命令行工具；除了标准 Exif 标签，也能解读已识别的相机厂商 MakerNote 字段。
- [Kepubify](<https://github.com/pgaskin/kepubify>) — Kepubify 把 EPUB 转为可手动导入的 Kobo EPUB，并为 Kobo 渲染器调整正文和封装标记。
- [Mutagen](<https://github.com/quodlibet/mutagen>) — Mutagen 是 Python 音频元数据库，可在 ASF 容器里读取流信息，并读取或写入受支持的元数据属性。
- [Deark](<https://github.com/jsummers/deark>) — Deark 可识别和解码多种旧文件，其 Atari 图形模块能从受支持的 DEGAS 和 NEOchrome 文件中恢复图像。
- [libstaroffice](<https://github.com/fosnola/libstaroffice>) — 基于 librevenge 的旧版 StarOffice 导入过滤器；SDC 解析器尝试读取单元格值、文本、公式、批注和格式。
- [libabw](<https://github.com/LibreOffice/libabw>) — 用于导入 AbiWord 文档的 C++ 库，通过 librevenge 文本回调把文档内容交给调用方。
- [matio](<https://github.com/tbeu/matio>) — 用于读写 MATLAB 二进制 MAT 文件的 C 库，不依赖 MATLAB 的共享库。
- [dbfread](<https://github.com/olemb/dbfread>) — 面向数据迁移和批处理的只读 Python 库，默认逐条读取 DBF 记录，并把字段值转换为 Python 数据类型。
- [libsidplayfp](<https://github.com/libsidplayfp/libsidplayfp>) — 在按时钟周期工作的 Commodore 64 模拟环境中模拟 SID 声音芯片，让音频应用能播放 SID 音乐。
- [Game\_Music\_Emu](<https://github.com/libgme/game-music-emu>) — 通过模拟相应音频硬件，使用统一的 C API 播放经典音乐文件。支持的格式包括 NSF/NSFE 和 SPC。
- [xlrd](<https://github.com/python-excel/xlrd>) — 无需打开 Excel 即可读取旧版 .xls 工作簿数据与格式信息的 Python 库。
- [ufbx](<https://github.com/ufbx/ufbx>) — 用单个 C 实现文件把 FBX 场景解析成应用可访问的数据，支持二进制和 ASCII FBX，并提供场景求值工具。
- [AdPlug](<https://github.com/adplug/adplug>) — 跨平台且不依赖硬件的 C++ 音频库，可在模拟器或真实硬件上播放 AdLib（OPL2/OPL3）声音数据。已在 MS-DOS、Linux 与 macOS 上实测，并为 Windows 提供 Visual Studio 2015 工程。
- [olefile](<https://github.com/decalage2/olefile>) — 无外部依赖的纯 Python 包，用于解析、读取与写入 Microsoft OLE2（复合文件二进制格式）文件，包括早期 Office 文档与 Outlook 邮件。
- [tnef](<https://github.com/verdammelt/tnef>) — 用于解包 Microsoft TNEF（winmail.dat）MIME 邮件附件的命令行工具，无需打开 Outlook 即可提取其中封装的文件。

### 音频、硬件与驱动

- [VSL-DSP](<https://github.com/grisuno/VSL-DSP>) — AudioBox VSL 研究及 Linux 工具；REA 参与了特定 DSP 分析。
- [SoundCraft](<https://github.com/storytold/soundcraft>) — 测试前期的 Rust 音频录制、编辑和混音应用，面向 Pro Tools 式工作流程。
- [OpenGHub](<https://github.com/Slyvan25/OpenGHub>) — 基于 HID++ 研究的 Linux G HUB 式外设管理器；设备支持和固件更新路径需谨慎核对。
- [Webamp](<https://github.com/captbaritone/webamp>) — 带经典皮肤支持的 HTML5/JavaScript Winamp 2 重实现；代码 MIT。
- [open-appleremote](<https://github.com/a-funk/open-appleremote>) — 初代 Apple Siri Remote 的 Linux 逆向支持：解锁 BlueZ hidraw，用纯标准库 Python 解码触摸/按键/手势。
- [cantools](<https://github.com/cantools/cantools>) — Python CAN 格式工具，可解析消息数据库、解码已知信号并绘制已有日志。
- [libopenmpt](<https://github.com/OpenMPT/openmpt>) — libopenmpt 把 Tracker 音乐模块渲染为 PCM 音频，供其他程序播放；它与 OpenMPT 共用回放引擎。
- [can-utils](<https://github.com/linux-can/can-utils>) — can-utils 提供 Linux 用户态工具，用于查看 CAN 帧、在授权测试总线上记录流量以及转换日志；仓库也包含 ISO-TP 和 J1939 工具。
- [LogicAnalyzer](<https://github.com/gusmanb/logicanalyzer>) — LogicAnalyzer 提供数字信号采集的开放硬件设计及配套软件；第 6 版软件集成 Sigrok 协议解码器来查看采集数据。
- [SigDigger](<https://github.com/BatchDrake/SigDigger>) — SigDigger 是 Qt 应用，可配合兼容的软件定义无线电设备查看频谱和瀑布图，并分析数字信号。
- [Facedancer](<https://github.com/greatscottgadgets/facedancer>) — 一个 Python USB 设备模拟框架，可配合 Cynthion 等兼容开发板用于经授权的硬件与兼容性测试。
- [Ubertooth](<https://github.com/greatscottgadgets/ubertooth>) — 开放无线开发平台，用于获授权的蓝牙实验室测量，提供主机软件、固件和硬件设计。
- [libxmp](<https://github.com/libxmp/libxmp>) — 回放 Tracker 音乐模块并输出 PCM 的 C 库，支持 Protracker MOD、S3M、XM 和 IT 等文件。
- [Dexed](<https://github.com/asb2m10/dexed>) — 以 Yamaha DX7 为参考的开源软件 FM 乐器，可加载 DX7 SysEx 音色库供软件乐器使用。
- [FluidSynth](<https://github.com/FluidSynth/fluidsynth>) — 实时软件合成器，用 SoundFont 乐器库将 MIDI 输入变成音频，也可以播放已有 MIDI 文件。

### REA 插件、集成与安装分发

- [dsh-mcp-rea](<https://github.com/Ersith/dsh-mcp-rea>) — 社区 MCP 桥接工具，提供精简的 REA 工具集合。
- [REA Investigator](<https://github.com/Devaretanmay/fox>) — 用于规划、追踪、验证和报告 REA 调查的智能体技能。
- [rea-jev](<https://github.com/juan-viox/rea-jev>) — 带 Jev 证据检查的 REA 插件；会调用外部模型，钩子失败时放行。
- [rea-agents Homebrew 安装配方](<https://github.com/moonfruit/homebrew-tap/blob/main/Formula/rea-agents.rb>) — 上游 rea-agents 软件包的社区 Homebrew 安装配方。

### 教程、案例与资源

- [Notion 剪贴板桥接分析](<https://rea.tools/showcase/notion/>) — 研究 Notion 剪贴板流程的 REA 案例，不是替代应用。
- [Aegis 身份验证器分析](<https://rea.tools/showcase/aegis/>) — 通过 REA 跟踪现有 Aegis Android 应用中验证码生成逻辑的案例。
- [DownUnderCTF 答案校验器分析](<https://rea.tools/showcase/ctf/>) — 使用 REA 分析 DownUnderCTF 逆向赛题的示例。
- [rea-playbook](<https://github.com/jinshi666888/rea-playbook>) — 包含 REA 练习及独立离线演示的 Electron 实操项目。
- [rea-lab](<https://github.com/pablodiazjorge/rea-lab>) — Windows/Ghidra 配置、练习赛题及持续进行的 REA 评估。
- [REA 法语社区指南](<https://github.com/valorisa/Reverse-Engineer-Anything>) — 介绍 REA 概念、配置和调查流程的非官方法语指南。
- [Awesome AI Reverse Engineering](<https://github.com/DiscoverBox/awesome-ai-reverse>) — 收录 REA 的 AI 逆向工具目录，提供中文和英文。
- [Awesome Reverse Engineering](<https://github.com/morluto/awesome-reverse-engineering>) — 由 REA 维护者整理的综合逆向工程工具与学习目录。
- [REA Guide（非官方）](<https://reaguide.com/>) — 非官方英语 REA 安装与排错指南，含按版本核对的配置说明。
<!-- catalog:end -->

## 参与贡献

欢迎通过 [Issue](https://github.com/kaixinbaba/awesome-rea/issues/new?template=1-project.yml) 推荐项目，或直接提交 PR。支持中文和英文，收录要求见[贡献指南](CONTRIBUTING.zh-CN.md)。

[开发说明](docs/development.zh-CN.md) · [收录方法](https://awesomerea.com/zh/method/) · [MIT 许可证原文](LICENSE)

所链接的项目和素材保留各自许可。品牌名、命令、技术标识及原始来源链接不作翻译。
