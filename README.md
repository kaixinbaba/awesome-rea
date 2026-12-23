# Awesome REA

**English** · [简体中文](README.zh-CN.md)

Open-source reverse-engineering projects, reimplementations and compatible alternatives, plus [REA](https://github.com/morluto/rea) tools and resources. **REA usage is not required.**

[Website](https://awesomerea.com) · [Suggest a project](https://github.com/kaixinbaba/awesome-rea/issues/new?template=1-project.yml) · [Contributing](CONTRIBUTING.md)

Jeff Xun maintains **Awesome REA (awesomerea.com)** in [kaixinbaba/awesome-rea](https://github.com/kaixinbaba/awesome-rea). This independent directory [reviews public sources](https://awesomerea.com/method/) and has not independently tested the software. Compare [game recompilation milestones](https://awesomerea.com/guides/recomp-status/) or [Xenoblade Chronicles editions](https://awesomerea.com/guides/xenoblade-chronicles-recomp/).

## Directory

<!-- catalog:start -->
<!-- Generated from src/projects.json and src/locales by npm run readme. -->

386 projects & resources · 6 categories

### Developer & security tools

- [OpenBSD netcat study](<https://github.com/NullLabTests/OpenBSD_netcat_REA>) — Static REA and Ghidra analysis of an OpenBSD netcat binary.
- [REA — Reverse Engineer Anything](<https://github.com/morluto/rea>) — Upstream CLI and MCP toolkit for agent-assisted software analysis.
- [AFL++](<https://github.com/AFLplusplus/AFLplusplus>) — State-of-the-art coverage-guided fuzzer grown from AFL, with custom mutators, power schedules and optional QEMU/Unicorn modes.
- [flashrom](<https://github.com/flashrom/flashrom>) — Utility to identify, read, write, verify and erase firmware flash chips, with many programmers and chipsets supported.
- [Impacket](<https://github.com/fortra/impacket>) — Python classes for working with network protocols (SMB, MSRPC, Kerberos and related stacks), plus example packet tools.
- [OpenOCD](<https://github.com/openocd-org/openocd>) — Open On-Chip Debugger: debug, in-system programming and boundary-scan for embedded targets via JTAG/SWD adapters.
- [pefile](<https://github.com/erocarrera/pefile>) — Pure-Python module to parse and work with PE files: headers, sections, imports/exports and related Windows binary structures.
- [REHex](<https://github.com/solemnwarning/rehex>) — Cross-platform hex editor for reverse engineers: inspect and annotate binary data, with comments, types and file comparison.
- [YARA-X](<https://github.com/VirusTotal/yara-x>) — VirusTotal’s Rust rewrite of YARA: compile and match YARA-style rules against files and memory, separate from the original C engine.
- [Volatility 3](<https://github.com/volatilityfoundation/volatility3>) — Framework for extracting digital artifacts from volatile memory (RAM) samples, independent of the system under investigation.
- [Keystone](<https://github.com/keystone-engine/keystone>) — Lightweight multi-architecture assembler framework: turn instruction text into machine code through a common API.
- [iaito](<https://github.com/radareorg/iaito>) — Official Qt GUI for the radare2 reverse-engineering framework, aiming for simplicity and command/feature/keybinding parity.
- [edb-debugger](<https://github.com/eteran/edb-debugger>) — Qt graphical debugger for AArch32, x86 and x86-64, inspired by OllyDbg; Linux is the only officially supported platform for now.
- [Project IceStorm](<https://github.com/YosysHQ/icestorm>) — Documents the Lattice iCE40 FPGA configuration bitstream format and supplies simple tools for analysing and creating bitstreams.
- [Remill](<https://github.com/lifting-bits/remill>) — Static binary-translation library that lifts AArch64, SPARC, x86 and amd64 machine code into LLVM bitcode.
- [Microsoft Detours](<https://github.com/microsoft/Detours>) — Library for monitoring and instrumenting Windows API calls by intercepting functions; distributed in source form; not for Store apps.
- [PS2Recomp](<https://github.com/ran-j/PS2Recomp>) — Toolkit that statically recompiles PlayStation 2 ELF binaries into C++ and runs them on a host runtime; no Sony material shipped.
- [pylingual](<https://github.com/syssec-utd/pylingual>) — CPython bytecode decompiler for Python 3.6+ from UT Dallas SysSec Lab, with a hosted web service and a local CLI.
- [Kuna](<https://github.com/Noelo-Lab/kuna>) — Agent-oriented Rust decompiler originally ported from Ghidra, with a CLI, browser build, Ghidra backend and an agent skill.
- [Binary Refinery](<https://github.com/binref/refinery>) — Composable Python command-line units that transform binary data for malware triage, designed to be piped together.
- [Hollows Hunter](<https://github.com/hasherezade/hollows_hunter>) — Windows CLI memory scanner that runs the PE-sieve engine across many processes, or the whole system, and dumps implants.
- [Vivisect](<https://github.com/vivisect/vivisect>) — Pure-Python reverse-engineering framework combining a disassembler, static analysis, optional symbolic execution and a debugger.
- [CAPE Sandbox (CAPEv2)](<https://github.com/kevoreilly/CAPEv2>) — Malware sandbox derived from Cuckoo v1 that unpacks payloads and extracts configs in isolated Windows guests.
- [angr-management](<https://github.com/angr/angr-management>) — Official cross-platform graphical UI for the angr binary analysis platform, with disassembly and decompilation views.
- [Krakatau](<https://github.com/Storyyeller/Krakatau>) — Java bytecode assembler, disassembler and decompiler; v2 (krak2) is a Rust rewrite, and the v2 decompiler is still in progress.
- [CFR](<https://github.com/leibnitz27/cfr>) — Java decompiler for modern class files and jars, written in Java 6 so it can run on older JVMs.
- [hermes-decomp](<https://github.com/SymbioticSec/hermes-decomp>) — Rust decompiler and toolkit for Hermes bytecode (HBC 40–99), used by React Native; can disassemble, decompile and patch .hbc files.
- [GB Recompiled](<https://github.com/arcanite24/gb-recompiled>) — Experimental static recompiler that turns Game Boy and Game Boy Color ROMs into portable C projects with an SDL2 runtime; no ROMs shipped.
- [BARF](<https://github.com/programa-stic/barf-project>) — Python binary-analysis framework: load ELF/PE, disassemble x86 and ARM, lift to REIL, recover CFGs, and check gadgets with SMT solvers.
- [decompyle3](<https://github.com/rocky/python-decompile3>) — Python decompiler, reworked from uncompyle6, that turns Python 3.7 and 3.8 bytecode back into equivalent source; older bytecode stays with uncompyle6.
- [dumpulator](<https://github.com/mrexodia/dumpulator>) — Python library that emulates user-mode code from 64- and 32-bit Windows minidumps with Unicorn, so analysts can call functions and recover decrypted strings.
- [Kam1n0](<https://github.com/McGill-DMaS/Kam1n0-Community>) — Server platform that indexes disassembled binaries and searches them for cloned assembly functions, with an optional IDA Pro plug-in.
- [PLASMA](<https://github.com/plasma-disassembler/plasma>) — Interactive terminal disassembler for x86/x86-64 with partial ARM and MIPS support, showing functions as indented colored pseudo-code.
- [readpe](<https://github.com/mentebinaria/readpe>) — Command-line toolkit, formerly named pev, for analyzing Windows PE files, with a bundled C parser called libpe.
- [XPEViewer](<https://github.com/horsicq/XPEViewer>) — PE file viewer and editor for Windows, Linux and macOS, with a Qt GUI for inspecting headers, sections, disassembly and related views.
- [flutterdec](<https://github.com/caverav/flutterdec>) — Static CLI decompiler for Flutter Android APKs or libapp.so; recovers Dart-like pseudocode, ARM64 disassembly, IR, diffs and reports, offline.
- [wakaru](<https://github.com/pionxzh/wakaru>) — JavaScript decompiler that unpacks modern frontend bundles and restores readable syntax from minified or transpiled code.
- [REDscript](<https://github.com/jac3km4/redscript>) — Compiler, decompiler, and toolchain for Cyberpunk 2077 REDscript, including an scc drop-in; game files not included.
- [LibreShockwave](<https://github.com/LibreShockwave/LibreShockwave>) — Open-source C++20 SDK, Lingo decompiler, desktop debugger, and browser player for Director/Shockwave files.
- [smali/baksmali (Google fork)](<https://github.com/google/smali>) — Google-maintained smali/baksmali fork: assemble and disassemble Android DEX with annotations and debug info.
- [FlowDroid](<https://github.com/secure-software-engineering/FlowDroid>) — Static data-flow / taint analysis for Android apps and Java programs (FlowDroid).
- [pyelftools](<https://github.com/eliben/pyelftools>) — Pure-Python library for parsing ELF executables and DWARF debugging information, with no external dependencies.
- [ReClass.NET](<https://github.com/ReClassNET/ReClass.NET>) — .NET port of ReClass for reconstructing classes and data structures of running x86/x64 processes.
- [r2ghidra](<https://github.com/radareorg/r2ghidra>) — Native Ghidra decompiler integration for radare2 (pdg/pdga); self-contained, no full Ghidra install required.
- [inspectrum](<https://github.com/miek/inspectrum>) — Tool for analysing captured signals from software-defined radio receivers (spectrogram, plots, cursors, export).
- [Scylla](<https://github.com/NtQuery/Scylla>) — x64/x86 imports reconstruction for dumped PE processes (IAT repair). Distinct from ScyllaHide.
- [UELib](<https://github.com/EliotVU/Unreal-Library>) — .NET library (Eliot.UELib) to read Unreal packages and decompile UnrealScript bytecode toward source.
- [Cuckoo3](<https://github.com/cert-ee/cuckoo3>) — Python 3 automated malware analysis sandbox (CERT-EE); runs samples in VMs and reports behavior.
- [Dwarf](<https://github.com/iGio90/Dwarf>) — Full-featured multi-arch/OS debugger built on PyQt5 and Frida, with attach UI and tracing helpers.
- [GDB dashboard](<https://github.com/cyrus-and/gdb-dashboard>) — Modular visual interface for GDB in the terminal, implemented as a standalone .gdbinit with the Python API.
- [House](<https://github.com/nccgroup/house>) — Frida-powered runtime mobile analysis toolkit with a Web GUI for dynamic hooking and tracing.
- [Soot](<https://github.com/soot-oss/soot>) — Java optimization and program-analysis framework with Baf, Jimple, Shimple, and Grimp intermediate representations.
- [udis86](<https://github.com/vmt/udis86>) — C disassembler library (libudis86) and udcli for x86/x86-64, with INTEL/AT&T output.
- [wasmdec](<https://github.com/wwwg/wasmdec>) — Decompiler that converts WebAssembly binaries to C, with a linked online demo.
- [decomp.anything](<https://github.com/giveen/decomp.anything>) — Independent MIT continuation of discontinued decomp.wtf: a local matching-decompilation workbench with an optional REA console.
- [Helios](<https://github.com/helios-decompiler/standalone-app>) — All-in-one Java reverse engineering GUI that opens class files in multiple decompilers and disassemblers, with hex and text views for other files.
- [Ouroboros](<https://github.com/Hexorg/Ouroboros>) — Research-friendly Rust decompiler that recovers high-level structure with symbolic execution and constraint tracking, plus an egui GUI for PE binaries.
- [Quark Engine](<https://github.com/ev-flow/quark-engine>) — Open-source Android malware scoring and analysis engine that runs rule-based APK analysis and writes a summary report.
- [box-js](<https://github.com/CapacitorSet/box-js>) — Sandbox that emulates a Windows JScript environment to study JavaScript malware and write out logs, contacted URLs, and other IOCs.
- [Brida](<https://github.com/federicodotta/Brida>) — Burp Suite extension that bridges Burp and Frida so an analyst can call an app's own methods while inspecting traffic to its back-end.
- [dnlib](<https://github.com/0xd4d/dnlib>) — C# library for reading and writing .NET assemblies and modules, including method bodies, published on NuGet.
- [JD-GUI](<https://github.com/java-decompiler/jd-gui>) — Standalone graphical utility that displays Java source reconstructed from class files, with tree navigation and search.
- [go-mitmproxy](<https://github.com/lqqyt2423/go-mitmproxy>) — Go reimplementation of mitmproxy: an explicit HTTP/HTTPS proxy with a web UI, Map Remote/Local rules and Go plugins for inspecting and modifying traffic.
- [JS Deobfuscator](<https://github.com/kuizuo/js-deobfuscator>) — Babel AST-based JavaScript deobfuscator that decodes string arrays, unflattens control flow and cleans up code, via CLI, TypeScript API or web playground.
- [Dobby](<https://github.com/jmpews/Dobby>) — Lightweight, modular function-hooking library for Windows, macOS, iOS, Android and Linux on x86, x86-64, ARM and ARM64.
- [Binlex](<https://github.com/c3rb3ru5d3d53c/binlex>) — Rust framework that extracts instructions, blocks and functions from PE, ELF and Mach-O binaries as searchable JSON traits for similarity and hunting.
- [Compiler Explorer](<https://github.com/compiler-explorer/compiler-explorer>) — Interactive website, also self-hostable, that shows the assembly many compilers produce next to your source; handy for learning how code looks once compiled.
- [Mono.Cecil](<https://github.com/jbevain/cecil>) — C# library for inspecting, modifying and generating .NET assemblies and their IL through an object model, without loading them via Reflection.
- [AppShark](<https://github.com/bytedance/appshark>) — AppShark follows potential data flows in Android APKs with static taint rules. It requires JDK 11 and findings need manual review.
- [Chisel](<https://github.com/meta/chisel>) — Chisel adds LLDB commands for inspecting view and view-controller hierarchies during iOS application debugging.
- [bingrep](<https://github.com/m4b/bingrep>) — Colorized binary inspection in a Rust CLI. View ELF and Mach-O structure; PE support is debug-only and string search is ELF-only.
- [Metasm](<https://github.com/jjyg/metasm>) — Metasm is a Ruby toolkit for inspecting executable structure and assembling or disassembling supported formats such as PE, ELF and Mach-O.
- [PyInstaller Extractor NG](<https://github.com/pyinstxtractor/pyinstxtractor-ng>) — Inspect PyInstaller archive metadata or extract bundled files from Windows PE and Linux ELF packages. Output is not recovered Python source.
- [libewf](<https://github.com/libyal/libewf>) — An open-source compatibility library for accessing EWF forensic images and reading logical evidence files.
- [Redress](<https://github.com/goretk/redress>) — A Go binary inspection tool that infers package, type and function information from metadata left in stripped executables.
- [Nyxstone](<https://github.com/emproof-com/nyxstone>) — An LLVM-based assembly and disassembly library with a C++ core and Rust and Python bindings.
- [dncil](<https://github.com/mandiant/dncil>) — A Python library for inspecting .NET method body headers, CIL instructions and exception handlers.
- [ProcDump for Linux](<https://github.com/microsoft/ProcDump-Linux>) — A Linux and macOS reimagining of Sysinternals ProcDump that creates process dumps for authorized diagnostics.
- [liblnk](<https://github.com/libyal/liblnk>) — liblnk reads the structures of Windows shortcut files so that other software can inspect stored link metadata without opening the shortcut target.
- [libvmdk](<https://github.com/libyal/libvmdk>) — libvmdk gives other software read access to VMware virtual disk images, including documented flat and sparse extent formats.
- [PyCdlib](<https://github.com/clalancette/pycdlib>) — PyCdlib is a pure-Python library for reading, modifying and creating ISO 9660 filesystem images, with support for common metadata and boot extensions.
- [fq](<https://github.com/wader/fq>) — fq combines binary format decoders, a structural hex viewer and a jq-style expression language so you can inspect fields rather than just bytes.
- [axmlprinter](<https://github.com/rednaga/axmlprinter>) — axmlprinter is a Java library and command-line tool for reading compiled Android XML, with format detection for classic binary AXML and App Bundle protobuf XML.
- [Voltron](<https://github.com/snare/voltron>) — Voltron extends a compatible debugger with separate views for registers, stacks, disassembly and other session data. It complements the existing debugger rather than replacing it.
- [XAPKDetector](<https://github.com/horsicq/XAPKDetector>) — XAPKDetector reports clues about the build tools and libraries associated with APK and DEX files. It is a detector for file inspection, not a full Android decompiler.
- [DexKit](<https://github.com/LuckyPray/DexKit>) — A DEX analysis library with criteria-based searches for classes, methods and fields, including identifiers that have been obfuscated.
- [Binder Trace](<https://github.com/foundryzero/binder-trace>) — A Python tool that parses Android Binder transactions for debugging interprocess communication on devices or emulators you are authorized to inspect.
- [Process Dump](<https://github.com/glmcdona/Process-Dump>) — A Windows memory-forensics utility that saves module images for offline inspection by incident responders and malware analysts.
- [Kaitai Struct Compiler](<https://github.com/kaitai-io/kaitai_struct_compiler>) — The reference compiler turns declarative Kaitai Struct format descriptions into parsers for binary files or streams in supported languages.
- [libchdr](<https://github.com/rtissera/libchdr>) — A standalone C library for reading MAME’s CHD container. It adapts MAME’s reader code without requiring the full emulator.
- [libesedb](<https://github.com/libyal/libesedb>) — A library for inspecting the Extensible Storage Engine database file format used by applications such as Windows Search and Windows Mail.
- [ApkToolPlus](<https://github.com/CYRUS-STUDIO/ApkToolPlus>) — A graphical APK inspection application for viewing manifest data, signing information, version details and multi-DEX code in authorized Android packages.
- [mal\_unpack](<https://github.com/hasherezade/mal_unpack>) — A defensive PE analysis utility based on PE-sieve. It observes a sample at runtime and saves unpacked material for offline examination.
- [pymobiledevice3](<https://github.com/doronz88/pymobiledevice3>) — A Python implementation of iOS device communication, with a CLI and API for tasks such as reading logs and crash reports from authorized devices.
- [libevtx](<https://github.com/libyal/libevtx>) — A format library for accessing Windows EVTX event-log files outside the native Windows Event Viewer.
- [libregf](<https://github.com/libyal/libregf>) — A format library for accessing Windows NT registry hive files independently of the running system’s registry.
- [libolecf](<https://github.com/libyal/libolecf>) — A library for accessing OLE 2 Compound File containers used by some versions of Microsoft Office documents and by thumbs.db.
- [libpff](<https://github.com/libyal/libpff>) — A library for accessing Outlook storage files that hold mail, contacts and related information.
- [FontTools](<https://github.com/fonttools/fonttools>) — A Python library and toolset for inspecting and manipulating font formats. Its TTX tool converts TrueType and OpenType data to and from XML.
- [libdwarf](<https://github.com/davea42/libdwarf-code>) — A portable library for reading DWARF debugging information from files, with tools such as dwarfdump distributed in the same source tree.
- [libvshadow](<https://github.com/libyal/libvshadow>) — A format library for reading Windows Volume Shadow Snapshot data, used to keep earlier views of a storage volume.
- [Unshield](<https://github.com/twogood/unshield>) — A library and command-line tool for listing and extracting files from InstallShield cabinet archives.
- [GNU libcdio](<https://github.com/libcdio/libcdio-C>) — A common C interface for accessing CDs and CD images, with utilities for inspecting discs and libraries for ISO 9660 and UDF.
- [libqcow](<https://github.com/libyal/libqcow>) — A read-only library for QEMU copy-on-write disk images, including documented support for zlib compression and backing files.
- [eCapture](<https://github.com/gojue/ecapture>) — An eBPF diagnostic tool for observing application-side TLS traffic on systems you operate or are authorized to inspect, without deploying an intermediary proxy.
- [Dislocker](<https://github.com/Aorimn/dislocker>) — An implementation for accessing authorized BitLocker volumes with valid credentials, using a FUSE-backed view or a separate flat output file.
- [asammdf](<https://github.com/danielhrisca/asammdf>) — A Python parser and editor for ASAM MDF measurement files. It can select channels, cut a measurement by time and convert between supported MDF versions.
- [Assimp](<https://github.com/assimp/assimp>) — The Open Asset Import Library reads 3D model formats such as 3DS and FBX into a shared, in-memory representation for other tools to use.
- [libmsiecf](<https://github.com/libyal/libmsiecf>) — An alpha library and tools for inspecting the legacy Internet Explorer index.dat cache file format in authorized offline files.
- [libfsntfs](<https://github.com/libyal/libfsntfs>) — An experimental library for inspecting NTFS 3.0 and 3.1 volumes with read-only access, including some compressed data.
- [libgsf](<https://github.com/GNOME/libgsf>) — GNOME's structured-file I/O library includes separate readers and writers for streams inside OLE2 compound containers.
- [libevt](<https://github.com/libyal/libevt>) — A library for reading legacy Windows EVT files offline. It exposes records and fields such as the event source name.
- [libvhdi](<https://github.com/libyal/libvhdi>) — A library for reading VHD and VHDX images, including fixed-size, dynamically sized and differencing virtual disks.
- [libscca](<https://github.com/libyal/libscca>) — A library for examining saved Windows Prefetch files offline. Its interface exposes fields such as executable names, recorded run times and run counts.
- [Unicorn Engine](<https://github.com/unicorn-engine/unicorn>) — Lightweight multi-architecture CPU emulator framework based on QEMU, with a C API, many language bindings and JIT.
- [Frida](<https://github.com/frida/frida>) — Dynamic instrumentation toolkit for developers and reverse engineers, with prebuilt binaries, CLI tools and language bindings.
- [LIEF](<https://github.com/lief-project/LIEF>) — Cross-platform library to parse, modify and abstract ELF, PE and MachO files, with C++, Python and Rust APIs.
- [ImHex](<https://github.com/WerWolv/ImHex>) — Hex editor for reverse engineers with a C++-like pattern language, data inspector, diffing, hashing and an integrated disassembler.
- [Capstone](<https://github.com/capstone-engine/capstone>) — Multi-platform, multi-architecture disassembly framework with instruction details, semantics and bindings for many languages.
- [WOFF2 reference code](<https://github.com/google/woff2>) — A C++ reference implementation with tools to compress a font into WOFF2 and decode WOFF2 back to a font file.
- [libzim](<https://github.com/openzim/libzim>) — The openZIM C++ reference library for reading and writing ZIM archives so other applications can open or create offline collections.
- [goblin](<https://github.com/m4b/goblin>) — A cross-platform Rust crate for parsing ELF32/64 and Mach-O 32/64 (zero-copy), PE32/64, TE and Unix/BSD archive formats, with optional no\_std and foreign-endian support.
- [QBDI](<https://github.com/QBDI/QBDI>) — QuarkslaB Dynamic Binary Instrumentation (QBDI) is a modular, LLVM-based DBI framework offering C/C++, Python (PyQBDI) and Frida/JS bindings across desktop and mobile platforms.
- [jadx](<https://github.com/skylot/jadx>) — CLI and GUI Dex/APK to Java decompiler with resource decoding, deobfuscation, smali debugging and plugins (Apache-2.0).
- [ILSpy](<https://github.com/icsharpcode/ILSpy>) — Cross-platform .NET assembly browser and C# decompiler with Avalonia GUI, ilspycmd CLI and NuGet libraries (MIT).
- [Zydis](<https://github.com/zyantific/zydis>) — No-malloc C11 x86/x86-64 disassembler, formatter and encoder library with no libc dependency (MIT).
- [DIE-engine](<https://github.com/horsicq/DIE-engine>) — GUI and console engine sources for Detect It Easy with staged signature database updates (MIT).
- [gimli](<https://github.com/gimli-rs/gimli>) — Zero-copy, lazy Rust library for reading and writing DWARF 2–5 debugging data with no\_std support (MIT/Apache-2.0).

### Games & game engines

- [DX-Ball](<https://github.com/N0zoM1z0/dx-ball>) — In-progress DX-Ball reconstruction using REA and Ghidra; original game files required.
- [TH04 bullet-ring reconstruction](<https://github.com/N0zoM1z0/th04>) — Focused REA study of TH04's bullet-ring behavior within a broader reconstruction.
- [OpenBattlefield2](<https://github.com/Moxnatiy/OpenBattlefield2>) — Incomplete Refractor 2 reimplementation with REA investigation tooling; original game required.
- [GunZRs](<https://github.com/OpenRsG/GunZRs>) — Rust game port with a separate REA investigation framework; original assets required.
- [OpenRCT2](<https://github.com/OpenRCT2/OpenRCT2>) — RollerCoaster Tycoon 2 engine reimplementation; original game files required.
- [OpenMW](<https://github.com/OpenMW/openmw>) — Morrowind engine and editor reimplementation; original game data required, mod compatibility varies.
- [OpenTTD](<https://github.com/OpenTTD/OpenTTD>) — Transport Tycoon Deluxe-style simulation with optional free graphics, sound and music.
- [ScummVM](<https://github.com/scummvm/scummvm>) — Replacement engines for supported classic adventures and RPGs; original game data usually required.
- [free-heroes4 (openh4)](<https://github.com/tallowmere/free-heroes4>) — Unfinished Heroes of Might and Magic IV engine and inspection tools; original GOG game data required.
- [Rook](<https://github.com/AsyncFinn/rook>) — Early Rust Roblox-engine reimplementation for local places and Luau scripts; not a Roblox server client.
- [rct3++](<https://github.com/tomast1337/RCT3PlusPlus>) — Early RollerCoaster Tycoon 3 format tools and viewer; original game required, not a complete playable engine.
- [OpenRealm](<https://github.com/corepunch/open-realm>) — Quake-style engine for Blizzard-era data with Warcraft III as the main playable target; original MPQ assets required.
- [Jazz² Resurrection](<https://github.com/deathkiller/jazz2-native>) — C++ reimplementation of Jazz Jackrabbit 2 with wide platform ports; original game files required.
- [Ruffle](<https://github.com/ruffle-rs/ruffle>) — Adobe Flash Player emulator in Rust for desktop and the web; ActionScript support still has gaps.
- [nv-rs](<https://github.com/slaterain/nv-rs>) — From-scratch Fallout: New Vegas reimplementation in Rust/Bevy; original Data folder required.
- [OpenRA](<https://github.com/OpenRA/OpenRA>) — Libre Westwood RTS engine with Red Alert, Tiberian Dawn and Dune 2000 mods; not an EA remaster.
- [OpenXcom](<https://github.com/OpenXcom/OpenXcom>) — Open-source clone of X-COM: UFO Defense and Terror From the Deep; vanilla original resources required.
- [OpenLoco](<https://github.com/OpenLoco/OpenLoco>) — C++ reimplementation of Chris Sawyer's Locomotion; original game assets required.
- [openblack](<https://github.com/openblack/openblack>) — Modern C++ reimplementation of Black & White (2001); original game assets required, not redistributed.
- [Daggerfall Unity](<https://github.com/Interkarma/daggerfall-unity>) — Unity recreation of The Elder Scrolls II: Daggerfall; free DOS Daggerfall assets required.
- [PvZ-Portable](<https://github.com/wszqkzqk/PvZ-Portable>) — Cross-platform Plants vs. Zombies GOTY reimplementation; original GOTY assets required.
- [dethrace](<https://github.com/dethrace-labs/dethrace>) — Carmageddon (1997) engine rebuild via symbol-driven RE; original game data required.
- [OpenLara](<https://github.com/XProger/OpenLara>) — Classic Tomb Raider open-source engine; original game data required.
- [OpenGOAL](<https://github.com/open-goal/jak-project>) — Jak & Daxter GOAL decompile and native x86-64 PC ports; PS2 retail disc required.
- [SiegeFX](<https://github.com/codingncaffeine/SiegeFX>) — Clean-room Dungeon Siege (2002) reimplementation in C#/.NET; original .dsres data required.
- [legend-of-legaia-re](<https://github.com/AndrewAltimit/legend-of-legaia-re>) — PSX Legend of Legaia reverse engineering and Rust port; BYO disc, no Sony assets.
- [CorsixTH](<https://github.com/CorsixTH/CorsixTH>) — Theme Hospital (1997) reimplementation with modern OS/HD support; original assets required.
- [Dusklight](<https://github.com/TwilitRealm/dusklight>) — Twilight Princess reverse-engineered reimplementation; original disc dump required.
- [OpenPrototype](<https://github.com/openprototype-game/openprototype>) — From-scratch Rust port of Prototype (1995) via RE; own disc image required.
- [OpenYAMM](<https://github.com/pjasicek/openyamm>) — Might and Magic VI–VIII C++/SDL3 reimplementation; original data + HD art.
- [OpenTS](<https://github.com/OpenTS-Developers/OpenTS>) — Command & Conquer: Tiberian Sun engine reconstruction; original assets required.
- [OpenTESArena](<https://github.com/afritz1/OpenTESArena>) — Clean-room Elder Scrolls: Arena engine; original DOS data required.
- [OpenRW](<https://github.com/rwengine/openrw>) — Open-source GTA III engine re-implementation; original PC game data required.
- [San Andreas Unity](<https://github.com/in0finite/SanAndreasUnity>) — GTA San Andreas engine reimplementation in Unity; own GTA SA install required.
- [xoreos](<https://github.com/xoreos/xoreos>) — BioWare Aurora engine reimplementation; foundation only, no normal gameplay yet.
- [OpenTS2](<https://github.com/LazyDuchess/OpenTS2>) — Early Unity reimplementation of The Sims 2; Ultimate Collection install required.
- [Open Scrantic](<https://github.com/glauberlima/open-scrantic>) — Rust reimplementation of the Johnny Castaway screensaver; original files required.
- [ReChan](<https://github.com/SilverwireGames/ReChan>) — Native C++ reimplementation of PS1 Jackie Chan Stuntmaster; own disc image required.
- [Marble Love](<https://github.com/magno73/marble-love>) — Function-by-function TypeScript port of arcade Marble Madness; MAME ROMs required.
- [OpenReliant](<https://github.com/OpenReliant/openreliant>) — StarLancer (2000) engine reimplementation with format tools; retail copy required.
- [OpenEnroth](<https://github.com/OpenEnroth/OpenEnroth>) — Might and Magic VI–VIII engine reimplementation; MM7 playable, game data required.
- [OpenAWE](<https://github.com/OpenAWE-Project/OpenAWE>) — Early Alan Wake (Northlight) engine reimplementation; viewer only, game data required.
- [sacengine](<https://github.com/tg-2/sacengine>) — Sacrifice (2000) engine reimplementation in D; original maps and data required.
- [ByroRedux](<https://github.com/matiaszanolli/ByroRedux>) — Rust/Vulkan engine reading Bethesda Gamebryo/Creation data; no gameplay parity claimed.
- [MeitouClient](<https://github.com/VlcekM/MeitouClient>) — C#/.NET Kenshi engine reimplementation with Vulkan renderer; early playable slice, legal copy required.
- [LEGO Island Decompilation (isle)](<https://github.com/isledecomp/isle>) — Matching decompilation of LEGO Island 1.1 that rebuilds all three retail binaries byte for byte; original game required.
- [SpaceCadetPinball](<https://github.com/k4zmu2a/SpaceCadetPinball>) — Reverse engineering of 3D Pinball for Windows – Space Cadet into portable C++/SDL2; original data files required.
- [fheroes2](<https://github.com/ihhub/fheroes2>) — Heroes of Might and Magic II engine recreation in C++; original or free demo data required.
- [GLSMAC](<https://github.com/afwbkbc/glsmac>) — OpenGL/SDL2 reimplementation of Sid Meier's Alpha Centauri (+ Alien Crossfire); original game required; pre-1.0.
- [Underworld Exhumed](<https://github.com/abedegno/underworld-exhumed>) — Byte-matching Ultima Underworld I & II decompilation with native and WebAssembly ports; original data required.
- [Halo 2 Decompilation](<https://github.com/kirklandsig/halo2-decompiled>) — Matching decompilation of original Xbox Halo 2 retail executable into C/C++; WIP; BYO disc.
- [Super Mario 64 DS Decompilation](<https://github.com/tangosdev/sm64ds-decomp>) — Byte-matching Super Mario 64 DS decompilation with a Windows PC port; cartridge dump required.
- [gt4-decomp](<https://github.com/gustavocanepa/gt4-decomp>) — Matching Gran Turismo 4 (PS2) engine decompilation; no game data; sister gt4-native not playable yet.
- [UnderworldGodot](<https://github.com/hankmorgan/UnderworldGodot>) — Pre-alpha Godot recreation of Ultima Underworld I & II; original game files required; interactive map viewer with substantial game logic.
- [1oom](<https://github.com/1oom-fork/1oom>) — Master of Orion (1993) engine recreation; original v1.3 LBX files required.
- [khdays-decomp](<https://github.com/Yokimitsuro/khdays-decomp>) — Matching Kingdom Hearts 358/2 Days (Nintendo DS) decompilation; nearly complete; BYO ROM.
- [Shiloh](<https://github.com/Asterber/shiloh>) — Rust/SDL2/WASM engine for The X-Files Game (1998); independent rewrite; player's own copy required.
- [Nanolathe](<https://github.com/nanolathe-gg/nanolathe>) — Clean-room Total Annihilation-focused 2.5D RTS engine in Go; original TA files required; multiplayer and browser demo.
- [Forza Horizon 1: ReImagined](<https://github.com/FH1-ReImagined/ForzaHorizon1-ReImagined>) — Static recompilation of the original Forza Horizon. The Windows and Linux launcher builds the game locally from your own copy.
- [impacto](<https://github.com/CommitteeOfZero/impacto>) — Open-source MAGES. visual novel engine reimplementation in C++/OpenGL; original game data required; cross-platform WIP.
- [Knuckles' Chaotix Recompiled](<https://github.com/YuutaTsubasa/ChaotixRecompiled>) — Sega 32X Knuckles' Chaotix statically recompiled to native C++/SDL3; BYO ROM; not an emulator.
- [Chupathingy](<https://github.com/ChupathingyCE/chupathingyce>) — Native multi-platform port of the Halo: Combat Evolved decompilation; BYO Xbox/PC/CE maps; OpenCE-compatible online.
- [khdays-port](<https://github.com/Yokimitsuro/khdays-port>) — Native PC runtime for Kingdom Hearts 358/2 Days built on khdays-decomp; BYO ROM; Windows x64 WIP.
- [Dune Dynasty](<https://github.com/gameflorist/dunedynasty>) — Dune II remaster on the OpenDUNE reverse-engineered engine; widescreen/HiDPI, C&C-style controls, skirmish/multiplayer; BYO data.
- [OpenSHC](<https://github.com/sourcehold/OpenSHC>) — Stepwise open reimplementation of Stronghold Crusader 1.41 as a hooking DLL aiming for functional identity; BYO Latin 1.41.
- [WoodyRE](<https://github.com/jjmhalew/WoodyRE>) — Engine reimplementation of Woody Woodpecker Escape (2001) by reverse engineering; BYO CD/ISO; Windows/Linux/Android/Switch.
- [Horizon](<https://github.com/horizon-rust/horizon>) — Unofficial Minecraft Java 26.3 rewrite in Rust with differential harnesses; BYO Minecraft via launcher; no Mojang code shipped.
- [Silent Hill PC Port](<https://github.com/SlickAmogus/silent-hill-decomp>) — Native Windows/Linux PC port of Silent Hill 1 on a PSX decompilation via PsyCross; fully playable campaign; BYO disc; not an emulator or static recomp.
- [sotn-decomp](<https://github.com/Xeeynamo/sotn-decomp>) — Matching decompilation of Symphony of the Night across PS1, PSP (DXC EU) and Saturn; byte-identical rebuilds; BYO dump.
- [GoldenEye 007 PC Port](<https://github.com/jkdansereau/goldeneye-pc-port>) — Native PC port of GoldenEye 007 from n64decomp/007; widescreen/~60 fps/split-screen; BYO NTSC-U ROM; not an emulator or binary recomp.
- [OpenSmash-Ultimate](<https://github.com/OpenSmash-Ultimate/ssbu-recomp>) — Static recompilation of SSBU to native Windows x64 with Vulkan runtime; tools/runtime only; BYO dump+keys; product name OpenSmash-Ultimate.
- [KartPad](<https://github.com/chrissotraidis/kartpad>) — Native static recompilation of Mario Kart Wii (and Retro Rewind) for Android Vulkan and Apple Metal; builds on WiiCompiled; BYO PAL RMCP01 rev0.
- [OpenCrystalCaves](<https://github.com/OpenCrystalCaves/OpenCrystalCaves>) — Unofficial Crystal Caves engine reimplementation; episode 1 playable with in-repo shareware; retail ep. 2–3 need owner data (Steam/GoG).
- [aoe](<https://github.com/FolkertVanVerseveld/aoe>) — Cross-platform free-software remake/port of classic Age of Empires and Rise of Rome; reconstructs Genie parts from disassembly; BYO data.
- [homm3-decomp](<https://github.com/sushi-shi/homm3-decomp>) — Matching C++ decomp of HoMM3 Complete (HEROES3.EXE); ~99% Windows match; BYO executables; research build, not a drop-in remake.
- [sotc-decomp](<https://github.com/TheRealestNwah/sotc-decomp>) — Matching decomp of Shadow of the Colossus PS2 NTSC-U toward a future native PC port; XFF ~75% matching C; native port not started.
- [Lost Odyssey Recomp](<https://github.com/freefrank/LostOdysseyRecomp>) — Experimental native PC/Android port of Lost Odyssey via Xbox 360 static recomp (XenonRecomp lineage); BYO discs/XEX; not an emulator.
- [Tenkaichi3Decomp](<https://github.com/z3xox/Tenkaichi3Decomp>) — Native PC port of Budokai Tenkaichi 3 on matching decomp BT3-Decompiled; Vulkan/OpenGL; BYO USA disc; not an emulator.
- [namco22-decompile](<https://github.com/spacestate1/namco22-decompile>) — Native PC rebuilds of 1990s Namco System 21/22/23 arcade games (Prop Cycle, Rave Racer, Time Crisis…); BYO MAME ROMs.
- [doaxvb-re](<https://github.com/NoRain211/doaxvb-re>) — Native PC port of DOA Xtreme Beach Volleyball via Xbox static recomp plus hand-written runtime; BYO USA Xbox copy; beta/RC.
- [cps2recomp](<https://github.com/tmcleroy/cps2recomp>) — Unofficial native PC ports of Capcom CPS-2 (and some CPS-1) via AOT static recomp into C++; one launcher; BYO ROM sets; Beta.
- [SCDA-XBERecomp](<https://github.com/TGP482/SCDA-XBERecomp>) — Unofficial native Windows PC port of Xbox Splinter Cell: Double Agent via XBE static recomp; BYO ISO/data; D3D12.
- [BattleShip](<https://github.com/JRickey/BattleShip>) — Native multi-platform port of Super Smash Bros. N64 on ssb-decomp-re + libultraship/Torch; BYO matching ROM.
- [doa2u-re](<https://github.com/NoRain211/doa2u-re>) — Native PC port of DOA2 Ultimate via Xbox static recomp plus hand-written runtime; BYO Ultimate ISO; Alpha bring-up.
- [rac1-decomp](<https://github.com/OpenRAC/rac1-decomp>) — WIP matching decompilation of Ratchet & Clank PS2 under OpenRAC; byte-identical rebuild goal; BYO disc.
- [Code Veronica Recomp](<https://github.com/kastieloficial/RE-Code-Veronica-PS3-HD-Recomp-PC>) — Unofficial native Windows port of Code Veronica X PS3 via ps3recomp; launcher + SRT tools; BYO PSN 01.00.
- [memory-of-alessa](<https://github.com/dreamingmoths/memory-of-alessa>) — Early WIP matching decomp of Silent Hill 3 PS2 (plus SH2 engine); byte-identical rebuild goal; BYO disc.
- [lain-psx-decompiled](<https://github.com/Y0oshi/lain-psx-decompiled>) — Matching decomp of Serial Experiments Lain PSX (321/321) plus native Win/macOS/Linux client; BYO two-disc dumps.
- [oracles-decomp](<https://github.com/kirby-letsgo/oracles-decomp>) — Native macOS/Windows/Linux/Android ports of Zelda Oracle Ages & Seasons from game C; no emulator; BYO ROM.
- [Downhill Revived](<https://github.com/skuza-oss/downhill-revived>) — Native 64-bit Windows PC port of Downhill Domination PS2 on matching decomp; Mac/Linux experimental; BYO USA disc.
- [saga](<https://github.com/opensagadev/saga>) — Matching decomp of LEGO Star Wars: The Complete Saga Android x86; foundation for planned saga64; BYO game files.
- [TotK Recomp](<https://github.com/valentderah/totk-pc-recomp>) — Early static recompilation of Tears of the Kingdom to native Windows/Linux x86-64; built locally from your own legally obtained copy.
- [LAS Recomp](<https://github.com/peiikai/LASRecomp>) — Beta static recompilation of Link's Awakening (Switch) to native Windows, Apple Silicon macOS and Linux, with randomizer; own copy required.
- [GTA VCS Recomp](<https://github.com/gothamor/gta-vcs-recomp>) — In-development native Windows/Linux port of GTA: Vice City Stories (PS2 USA) via static recompilation; built from your own ISO.
- [PS2 Web Recomp](<https://github.com/snuri00/ps2-web-recomp>) — Static recompilation of PS2 Emotion Engine code to WebAssembly with a WebGPU runtime; Gran Turismo 4 and God of War II run in the browser.
- [Wind Waker HD Recomp](<https://github.com/ZeldaWWHDRecomp/ZeldaWWHDRecomp>) — Static recompilation of Wind Waker HD (Wii U) to native macOS, Windows, Linux and Android, playable start to finish; own copy required.
- [B2recomp](<https://github.com/K0NL/B2recomp>) — Static recompilation of Bayonetta 2 (Switch) for Windows; the game is built on your PC from your own copy. Prologue played through, later chapters in testing.
- [SpeedBreaker](<https://github.com/SpeedBreakerProject/speedbreaker>) — Static recompilation of NFS: Most Wanted (Xbox 360) for Steam Deck, Linux and Mac, Windows in beta; up to 4K, ultrawide and split screen. Own disc.
- [Takedawn](<https://github.com/xenophobentx/takedawn>) — Static recompilation of Burnout 3: Takedown (Xbox) for Mac, Windows, Linux, Steam Deck and Android, with 4x resolution and ultrawide. Own NTSC-U disc.
- [Conker’s Bad Fur Day: Recompiled](<https://github.com/sciaschi/CBFD-Recompiled>) — N64Recomp port of Conker’s Bad Fur Day (US) for Windows, Linux and macOS, with widescreen, mouse aiming, mods and texture packs; own copy required.
- [ico-pc](<https://github.com/nathanialf/ico-pc>) — Native port of the ICO (PS2) decompilation for Windows, Linux, Steam Deck, Android, Mac and iPhone; optional widescreen and sharper picture. Own disc.
- [The Darkness Recomp](<https://github.com/portingpete/The-Darkness-Recomp>) — Static recompilation of The Darkness (Xbox 360) to native Windows with Direct3D 11, mouse and keyboard and graphics options; own extracted game files required.
- [ReStreet](<https://github.com/samuelit0davila/fifa-street-pc-port>) — FIFA Street (2012) recompiled from Xbox 360 for Windows, with a launcher, friends and online play on community servers. Own copy required.
- [God of War Recomp](<https://github.com/KIexster/god-of-war-recomp>) — Experimental PS2Recomp port of God of War (PS2) to native Windows and Linux; boots to gameplay, full playthrough pending. Own copy required.
- [Black 2006 Recomp](<https://github.com/portingpete/Black-2006-Recomp>) — Experimental XboxRecomp port of BLACK (2006, original Xbox) to Windows; the launcher builds the game locally from your own disc.
- [ff7-decomp](<https://github.com/Xeeynamo/ff7-decomp>) — Matching decomp of Final Fantasy VII PS1 (USA discs); rebuilds game code with original-era MIPS toolchain; BYO discs.
- [BFM-decomp](<https://github.com/Druthulu/BFM-decomp>) — Matching decomp of Brave Fencer Musashi PS1; project reports 218 binaries rebuild byte-identical from C; BYO redump.
- [god-hand-decomp](<https://github.com/LucasPicoli/god-hand-decomp>) — WIP matching decomp of God Hand PS2; sole aim decompilation, explicitly no port; BYO NTSC-U disc.
- [nsmb (NSMB-Decomp)](<https://github.com/NSMB-Decomp/nsmb>) — Early matching decomp of New Super Mario Bros. DS; cannot build a full ROM yet; BYO dump; distinct from NSMBU recomp.
- [Vandal Hearts PC Port](<https://github.com/HalmyLyseas/VandalHearts-PcPort>) — Native Windows/Linux PC port of PS1 Vandal Hearts on byte-exact matching decomp; auto-detects USA/Asia/Japan discs; BYO disc.
- [MarioKart64Recomp](<https://github.com/sonicdcer/MarioKart64Recomp>) — Static recomp of Mario Kart 64 into a native PC port via N64: Recompiled and RT64; high FPS and widescreen; BYO ROM.
- [sly1](<https://github.com/TheOnlyZac/sly1>) — WIP matching decomp of Sly Cooper PS2 (NTSC-U SCUS\_971.98); rebuilds engine as matching source; BYO disc.
- [gow-psp-recomp](<https://github.com/DrummingBird1/gow-psp-recomp>) — Unofficial native Windows ports of God of War PSP (CoO/GoS) via static recomp; launcher setup; BYO US discs.
- [redalert2-recomp](<https://github.com/sp00nznet/redalert2-recomp>) — Static recomp of RA2 / Yuri's Revenge Win32 binaries to native C with D3D11 presenter; not OpenRA; BYO install.
- [ac-decomp](<https://github.com/ACreTeam/ac-decomp>) — Matching decomp of Animal Crossing GameCube (USA Rev 0 GAFE01\_00); rebuilds from C + owner dump; BYO disc; distinct from N64 af.
- [MarathonRecomp](<https://github.com/sonicnext-dev/MarathonRecomp>) — Unofficial PC port of Sonic the Hedgehog (2006) Xbox 360 via XenonRecomp/XenosRecomp; WIP not for public use yet; BYO files.
- [af](<https://github.com/zeldaret/af>) — WIP matching decomp of N64 Animal Forest (Doubutsu no Mori); rebuilds identical ROM from C + owner ROM; explicitly not a PC port.
- [rood-reverse](<https://github.com/ser-pounce/rood-reverse>) — Byte-matching decomp / RE of Vagrant Story PS1 (SLUS\_010.40 + PRG/effects); aims modern interoperability; BYO disc.
- [brawl](<https://github.com/doldecomp/brawl>) — WIP matching decomp of Super Smash Bros. Brawl Wii (USA Rev 2 RSBE01\_02); rebuilds from C + owner dump; distinct from SSBU recomp.
- [Fable-2-Recomp](<https://github.com/himdo/Fable-2-Recomp>) — Static recomp of Fable 2 Xbox 360 GOTY via ReXGlue; Windows launcher extracts a supported disc image; BYO GOTY image.
- [XCX Recomp](<https://github.com/jmars125/xcx-recomp>) — Static recomp of Xenoblade Chronicles X DE (Switch) to native Windows x86-64 with Vulkan; early development; BYO dump.
- [XC2 Recomp](<https://github.com/AksharDP/xc2-recomp>) — Early static recompilation of Xenoblade Chronicles 2 for Windows and Linux. The author reports reaching Goldmouth. Requires your own copy.
- [Alien Resurrection: Recompiled](<https://github.com/DiegoDeDios/AlienReRecomp>) — Native macOS/Windows/Linux port of Alien Resurrection (PS1 USA) via static MIPS recomp; modern renderer; BYO USA disc.
- [srw64-recomp](<https://github.com/dyzz/srw64-recomp>) — Unofficial native recomp of Super Robot Wars 64 (N64 JP Rev 0) for desktop, Deck, Android and Switch; translations and widescreen; BYO ROM.
- [Recompia](<https://github.com/Dittobyte/Recompia>) — Static recompilation of Pokémon Pokopia for Windows, Linux, macOS and Android. Game update 3.0.0 is the main target. Bring your own copy.
- [mkw-recomp](<https://github.com/adriadam10/mkw-recomp>) — Static recomp of Mario Kart World (Switch 2, 1.0.0) to native Linux/Windows; AArch64 translated to C, NVN2 on Vulkan; early; BYO dump.
- [GT3 Revisited](<https://github.com/matt-pulsipher/GT3-revisited>) — An independent Gran Turismo 3 A-Spec engine for desktop, mobile and VR. Requires a disc image of your own copy.
- [smm2recomp](<https://github.com/smm2recomp/smm2recomp>) — Static recomp of Super Mario Maker 2 (v3.0.3) to a native port for Windows, Linux, macOS, iOS and Android; BYO legally obtained 3.0.3 dump.
- [BanjoRecomp](<https://github.com/BanjoRecomp/BanjoRecomp>) — Native Windows, Linux and macOS port of Banjo-Kazooie (N64, US 1.0) via N64: Recompiled and RT64; assets not shipped, US 1.0 ROM required.
- [Donkey Kong 64 Recompiled](<https://github.com/Rainchus/Donkey-Kong-64-Recompiled>) — Native Windows and Linux port of Donkey Kong 64 (N64, US) via N64: Recompiled and RT64; assets not shipped, US ROM required.
- [REDRIVER2](<https://github.com/OpenDriver2/REDRIVER2>) — Native Windows and Linux port of Driver 2, reverse-engineered from PlayStation MIPS to C; game data not shipped.
- [SDLPAL](<https://github.com/sdlpal/sdlpal>) — SDL reimplementation of the classic Chinese RPG Legend of Sword and Fairy (PAL); original game data is not shipped.
- [The Minish Cap 3DS](<https://github.com/EstebanPdN/zelda-tmc-3ds>) — Native Nintendo 3DS dual-screen port of The Minish Cap, based on the tmc decompilation; no ROM or Nintendo assets shipped.
- [DownpourRecomp](<https://github.com/LittleBitUA/DownpourRecomp>) — Unofficial native Windows port of Silent Hill: Downpour via Xbox 360 static recomp to x86-64; game data not shipped, USA or EUR copy required.
- [Dinosaur Planet Recompiled](<https://github.com/DinosaurPlanetRecomp/dino-recomp>) — Native Windows/Linux port of the December 2000 Dinosaur Planet N64 prototype via N64: Recompiled and RT64; assets not shipped, that prototype ROM required.
- [Goemon64Recomp](<https://github.com/klorfmorf/Goemon64Recomp>) — Unofficial native Windows, Linux and macOS port of Mystical Ninja Starring Goemon (N64, US) via N64: Recompiled and RT64; assets not shipped, US ROM required.
- [The Simpsons Game Recompiled](<https://github.com/YesterMester/TheSimpsonsGameRecomp>) — Native Linux, Steam Deck and Windows port of The Simpsons Game (Xbox 360, 2007) via static recomp, plus an Android preview; own copy required.
- [DKC1Recomp](<https://github.com/elliotttate/DKC1Recomp>) — Native Windows, macOS and optional iOS port of Donkey Kong Country (SNES USA v1.0) by static recompilation; not an emulator; ROM not included.
- [DPRecomp](<https://github.com/LittleBitUA/DPRecomp>) — Native Windows port of Deadly Premonition (Xbox 360) by static recompilation, with 60 FPS, mouse look and FSR 3; not an emulator; you supply the disc.
- [Mega Man X4 Recompiled](<https://github.com/mstan/MegaManX4Recomp>) — Native Windows/Linux port of Mega Man X4 (PS1, USA) via static recompilation, with optional co-op and netplay; not an emulator; you supply the disc.
- [Cricket 07 Browser](<https://github.com/Dhaiwat10/cricket07-browser>) — Static recompilation of EA Sports Cricket 07 (2006, PC) so it can run in a browser tab or as a native Mac app; not an emulator; you bring your own copy.
- [th06](<https://github.com/GensokyoClub/th06>) — Matching C++ decompilation of Touhou 6 Embodiment of Scarlet Devil 1.02h with reccmp; original executable required; not redistributed.
- [OpenShao](<https://github.com/OAleex/OpenShao>) — Native Windows/Linux port of Mortal Kombat: Shaolin Monks (Xbox) by static recompilation; game not included.
- [PGR4-ReGPU](<https://github.com/zer0ducksgiven/PGR4-ReGPU>) — Native Windows port of Project Gotham Racing 4 (Xbox 360) via XenonRecomp + ReGPU Direct3D 12; game not included.
- [WarioRecomp](<https://github.com/santiagovalencia109/Wario-Land-Shake-It-Native-PC>) — Unofficial native Windows/Linux port of Wario Land: Shake It! (Wii) by static recompilation with WiiCompiled; game not included.
- [ShadowRecomp](<https://github.com/FoxWorkshop/ShadowRecomp>) — Unofficial native Windows/Linux port of Shadow the Hedgehog (Xbox) by static recompilation; game not included.
- [Ace Combat 5 Static recompilation](<https://github.com/sal063/Ace-Combat-5-Static-recompilation>) — Native Windows port of Ace Combat 5 (PS2) by static recompilation with Vulkan rendering; distinct from AC6Recomp; game not included.
- [SkiesOfArcadiaLegends-Recomp](<https://github.com/ogdanimal/SkiesOfArcadiaLegends-Recomp>) — Unofficial native Windows, Linux, macOS and Android port of Skies of Arcadia Legends (GameCube) by static recompilation; does not include the game.
- [Snap64Recomp](<https://github.com/JackandBeans/Snap64Recomp>) — Unofficial native port of the US Nintendo 64 release of Pokémon Snap, statically recompiled with N64: Recompiled and drawn with RT64; does not include the game.
- [DQ8Recomp](<https://github.com/Sinan-Karakaya/DQ8-Recompiled>) — Experimental unofficial native port of Dragon Quest VIII (PS2) by statically recompiling MIPS code with PS2Recomp; does not include the game or a BIOS.
- [Midtown Madness 3 PC Native](<https://github.com/lakshya16157/midtown-madness-3-PC-Native>) — Unofficial native Windows and Linux port of Midtown Madness 3 (Xbox, 2003) by static recompilation, with Direct3D 11 and Vulkan; does not include the game.
- [split2-recomp](<https://github.com/phobos665/split2-recomp>) — Unofficial native Windows, macOS and Linux port of TimeSplitters 2 (Xbox) by static recompilation from your own PAL or USA copy; game not included.
- [wc2-re](<https://github.com/neuromancer/wc2-re>) — Byte-identical source reconstruction of Wing Commander II's Kilrathi Saga executable, plus a native SDL2 port that runs with your own game data (not included).
- [source-recomp](<https://github.com/kanapitsas/source-recomp>) — Unofficial native Apple silicon Mac and iPhone ports of Portal 2, Half-Life 2 and Portal, statically recompiled from your own Linux copies; no game files.
- [DefJamFFNY-recomp](<https://github.com/vyanhursky/DefJamFFNY-recomp>) — Unofficial native Windows, macOS and Linux port of Def Jam: Fight for NY (Xbox) by static recompilation; builds from your own USA copy, no game files included.
- [fci-recomp](<https://github.com/VinceIP/fci-recomp>) — Unofficial native Windows port of Far Cry Instincts and Evolution (Xbox) by static recompilation, with campaigns, map editors and multiplayer; no game files.
- [Rogue Galaxy Recompiled](<https://github.com/victor-takai/rogue-galaxy-recomp>) — Unofficial native Windows and Linux port of Rogue Galaxy (PS2, USA) built on PS2Recomp from your own disc image; early pre-release, does not include the game.
- [Wii Party Recomp](<https://github.com/arelkair/wiiparty-recomp>) — An alpha static recompilation of Wii Party for Windows and experimental Linux. Build locally from your own legally obtained disc.
- [F-Zero GX Decompilation](<https://github.com/karamzov123/fzero-gx-decomp>) — A matching-source project for F-Zero GX on GameCube, not a PC port. Local builds require a legally obtained original copy.
- [Julius](<https://github.com/bvschaik/julius>) — Julius reimplements Caesar III with widescreen and UI refinements. Requires a legally obtained copy of the original game.
- [VCMI](<https://github.com/vcmi/vcmi>) — VCMI recreates the Heroes III engine with modding tools and a map editor. Requires original game data from your own legally obtained copy.
- [OpenKeeper](<https://github.com/tonihele/OpenKeeper>) — A Java/jMonkeyEngine remake targeting Dungeon Keeper II 1.7. Development builds require original assets from your own legally obtained copy.
- [Rigel Engine](<https://github.com/lethal-guitar/RigelEngine>) — A native C++ engine reimplementation with widescreen and quick saves. Requires your own legally obtained Duke Nukem II data.
- [Freeserf](<https://github.com/freeserf/freeserf>) — An open-source Settlers 1 recreation using DOS or Amiga data from your own legally obtained copy. Original save support is best effort.
- [Exult](<https://github.com/exult/exult>) — An Ultima VII engine for modern systems. Requires data from your own legally obtained copy of The Black Gate or Serpent Isle.
- [GemRB](<https://github.com/gemrb/gemrb>) — A portable reimplementation of the Infinity Engine with a small demo. Playing the original titles requires your own legally obtained game data.
- [EasyRPG Player](<https://github.com/EasyRPG/Player>) — An open-source interpreter for RPG Maker 2000, 2003 and EasyRPG games that reads project data through liblcf.
- [FreeCol](<https://github.com/FreeCol/freecol>) — A standalone open-source recreation of Colonization-style turn-based strategy, with its own licensed code and content.
- [SO3 Decompilation](<https://github.com/celophi/so3-decomp>) — An in-progress matching decompilation of Star Ocean: Till the End of Time for PS2. Requires your own legally obtained copy.
- [pso-decomp](<https://github.com/zeroz41/pso-decomp>) — An in-progress matching decompilation of Phantasy Star Online Episode I & II Plus for GameCube. Requires your own legally obtained copy.
- [OpenGothic](<https://github.com/Try/OpenGothic>) — A Gothic II: Night of the Raven engine reimplementation for modern graphics APIs. Requires data from your own legally obtained copy of the game.
- [Breath of Fire IV recomp](<https://github.com/plaught-armor/bof4-recomp>) — A native port that statically translates the US PlayStation game’s MIPS code to Odin on the user’s machine. Requires a legally obtained copy of the original game.
- [AfroSamuraiRecomp](<https://github.com/LomoXSoft/AfroSamuraiRecomp>) — A work-in-progress Windows x64 port using ReXGlue to recompile the Xbox 360 game locally. Requires a legally obtained copy of the original game.
- [SSX 3 Rust port](<https://github.com/andersfischernielsen/ssx3-decomp>) — A native Rust port of the US PlayStation 2 game, with a wgpu renderer and a local reference recompiler. Requires a legally obtained copy of the original game.
- [Overbright](<https://github.com/j0braun/overbright>) — A Rust and wgpu engine reimplementation for Need for Speed: Underground 2. Requires a legally obtained copy of the original PC game for its data files.
- [SMT IV Recomp](<https://github.com/Invictus-potens/smt4-recomp>) — A native Windows recompilation that translates the 3DS game’s ARM code to C and builds on the user’s PC. Requires a legally obtained original copy.
- [Sonic Riders Recomp](<https://github.com/teclilla18/sonic-riders-recomp>) — An unofficial static recompilation of the GameCube release. The desktop installer builds the game on the user’s own computer from a legally obtained original copy.
- [The Suffering Recomp](<https://github.com/Anthonyp85/TheSuffering-Recomp>) — An unofficial Windows and Linux port that builds the game code locally on first launch using a legally obtained original Xbox copy.
- [inFAMOUS 2 PC Port](<https://github.com/SamiEnazi/infamous2-port>) — Unofficial native Windows/Linux port of inFAMOUS 2 built by static recompilation; Setup builds from your own PS3 copy on your PC.
- [Tenchu Z Recomp](<https://github.com/8bitninja64/TenchuZ-PC>) — Unofficial native Windows/Linux port of Tenchu Z via static recompilation; releases contain no game code, compiling it from your own disc.
- [openage](<https://github.com/SFTtech/openage>) — openage v0.6.0 is an independent open-source reimplementation of the Genie Engine, not a playable replacement. It ships no original assets; you need a legally obtained original game copy for them.
- [FF7Recomp for Android](<https://github.com/bhuiyah/ff7-recomp-android>) — Unofficial ARM64 Android port: the app builds from your own legally obtained copy of the current Steam PC edition, not the 2013 Edition or PS1 original.
- [liblcf](<https://github.com/EasyRPG/liblcf>) — A C++ library for reading and writing RPG Maker 2000/2003 project data. Its LCF2XML tool converts formats such as LMU maps and LDB databases to XML and back.

### Desktop & productivity apps

- [PhotoCraft](<https://github.com/storytold/photocraft>) — Early-alpha Photoshop-style image editor in Rust; not yet a professional drop-in replacement.
- [VectorCraft](<https://github.com/storytold/vectorcraft>) — Alpha-stage Illustrator-style vector illustration in Rust.
- [FilmCraft](<https://github.com/storytold/filmcraft>) — Alpha-stage Premiere-style video editing, color and sound in Rust.
- [LightCraft](<https://github.com/storytold/lightcraft>) — Alpha-stage Lightroom-style photo library and RAW development in Rust.
- [PdfCraft](<https://github.com/storytold/pdfcraft>) — Alpha-stage Acrobat-style PDF viewing, organization, annotation and forms.
- [EffectCraft](<https://github.com/storytold/effectcraft>) — Alpha-stage After Effects-style motion graphics and compositing in Rust.
- [DesignCraft](<https://github.com/storytold/designcraft>) — Pre-alpha InDesign-style page layout and publishing in Rust.
- [FigCraft](<https://github.com/storytold/figcraft>) — Early-alpha clean-room Figma-style interface design in Rust; not a drop-in Figma replacement.
- [WordCraft](<https://github.com/storytold/wordcraft>) — Alpha-stage Word-style word processing and document layout in Rust.
- [DeckCraft](<https://github.com/storytold/deckcraft>) — Alpha-stage PowerPoint-style slide editing and presentations in Rust.
- [CADCraft](<https://github.com/storytold/cadcraft>) — Pre-alpha AutoCAD-style drafting in Rust; unsupported entities can be lost on save.
- [GridCraft](<https://github.com/storytold/gridcraft>) — Alpha-stage Excel-style spreadsheets, formulas and charts in Rust.
- [Wine](<https://github.com/wine-mirror/wine>) — Windows API compatibility layer for Unix-like systems; application compatibility varies.
- [paper-rs](<https://github.com/michaelshimeles/sketch>) — Native Rust canvas modeled on Paper, with documented REA research; rendering and platform gaps remain.
- [open-claude-ui](<https://github.com/Caho1/open-claude-ui>) — High-fidelity Claude desktop UI reconstruction in React; author documents REA-assisted analysis.
- [ReaCut](<https://github.com/Xiangyu-CAS/rea-capcut>) — Independent Jianying/CapCut-informed video editor; author documents REA research into UI and project formats.
- [BIMCraft](<https://github.com/IPedrax/BIMCraft>) — Clean-room Revit-style BIM app in Rust with plans, sections, sheets, IFC and an agent-drivable command API; early development.
- [psd-tools](<https://github.com/psd-tools/psd-tools>) — A Python package for reading and writing low-level PSD and PSB structures and exporting layer images to Pillow or NumPy.
- [pyreadstat](<https://github.com/Roche/pyreadstat>) — Python bindings to ReadStat that bring SAS, SPSS and Stata datasets into dataframes and write a subset of those formats.
- [libxls](<https://github.com/libxls/libxls>) — A C library for reading legacy binary Excel workbooks and a companion xls2csv utility for exporting cell values as CSV.
- [libfreehand](<https://github.com/LibreOffice/libfreehand>) — A library for parsing FreeHand vector documents through a librevenge drawing interface, useful for importing legacy illustrations into other software.
- [libmspub](<https://github.com/LibreOffice/libmspub>) — A C++ library and tools for reading and converting Microsoft Publisher files. Its parser exposes document content through librevenge drawing callbacks.
- [MDB Tools](<https://github.com/mdbtools/mdbtools>) — A library and command-line tools for inspecting Microsoft Access databases and exporting tables to formats such as CSV without opening Access.
- [GPSBabel](<https://github.com/GPSBabel/gpsbabel>) — Converts waypoints, tracks and routes across GPS data formats. One compatibility example is reading and writing Garmin GDB files used by MapSource and BaseCamp.
- [libvisio](<https://github.com/LibreOffice/libvisio>) — A library and tools for reading Visio drawings. The parser supports importing binary VSD, XML VDX and packaged VSDX into other applications.
- [libcdr](<https://github.com/LibreOffice/libcdr>) — A library and tools for reading and converting binary CorelDRAW drawings through a librevenge drawing interface.
- [libetonyek](<https://github.com/LibreOffice/libetonyek>) — A library and tools for reading and converting Apple iWork documents, with separate coverage for presentations, text documents and spreadsheets.
- [libdxfrw](<https://github.com/LibreCAD/libdxfrw>) — LibreCAD's standalone C++ library for reading and writing ASCII and binary DXF. Its pinned source also documents experimental DWG paths.
- [libqxp](<https://git.libreoffice.org/libqxp/>) — A library and tools for reading legacy QuarkXPress layouts. The import API passes parsed content to a librevenge drawing interface.
- [libpagemaker](<https://git.libreoffice.org/libpagemaker/>) — A library and tools for reading and converting legacy PageMaker documents. Use it to extract layout content, not to edit or save native PageMaker files.
- [libzmf](<https://git.libreoffice.org/libzmf/>) — A library and tools for importing legacy drawing files. The release parser routes recognized Zoner Draw, Zebra and BMI bitmap inputs to separate handlers.
- [LibRaw](<https://github.com/LibRaw/LibRaw>) — LibRaw gives photo tools one interface for reading sensor data, processing metadata and embedded previews across supported camera RAW formats.
- [Exiv2](<https://github.com/Exiv2/exiv2>) — Exiv2 is an image-metadata library and command-line tool. Its MakerNote support interprets known camera-vendor fields alongside standard Exif tags.
- [Kepubify](<https://github.com/pgaskin/kepubify>) — Kepubify converts an EPUB into a Kobo EPUB for sideloading. Its converter adapts the book's content and package markup for Kobo's renderer.
- [Mutagen](<https://github.com/quodlibet/mutagen>) — Mutagen is a Python library for audio metadata. In ASF containers it can read stream information and read or write supported metadata attributes.
- [Deark](<https://github.com/jsummers/deark>) — Deark identifies and decodes many legacy files. Its Atari graphics modules can recover images from supported DEGAS and NEOchrome files.
- [libstaroffice](<https://github.com/fosnola/libstaroffice>) — A librevenge-based import filter for old StarOffice files. Its SDC parser targets cell values, text, formulas, comments and formatting.
- [libabw](<https://github.com/LibreOffice/libabw>) — A C++ library for importing AbiWord documents into applications that consume librevenge text callbacks.
- [matio](<https://github.com/tbeu/matio>) — A C library that reads and writes binary MATLAB MAT files without relying on MATLAB's shared libraries.
- [dbfread](<https://github.com/olemb/dbfread>) — A read-only Python library that streams DBF records by default and turns field values into Python types for data migration or batch processing.
- [libsidplayfp](<https://github.com/libsidplayfp/libsidplayfp>) — A music playback library that emulates the SID sound chip in a cycle-based Commodore 64 environment so audio applications can play SID tunes.
- [Game\_Music\_Emu](<https://github.com/libgme/game-music-emu>) — An audio library that emulates the sound hardware needed to play classic music formats through a shared C API. Supported formats include NSF/NSFE and SPC.
- [xlrd](<https://github.com/python-excel/xlrd>) — A Python library for reading data and formatting information from legacy Excel .xls workbooks without opening Excel.
- [ufbx](<https://github.com/ufbx/ufbx>) — A single-source-file C loader that turns FBX scenes into data an application can inspect. It covers binary and ASCII FBX and includes scene-evaluation utilities.
- [AdPlug](<https://github.com/adplug/adplug>) — A hardware-independent C++ library for playing AdLib (OPL2/OPL3) sound data on top of an emulator or real hardware. Tested on MS-DOS, Linux and macOS, with a Visual Studio 2015 solution for Windows.
- [olefile](<https://github.com/decalage2/olefile>) — A pure-Python package with no external dependencies for parsing, reading and writing Microsoft OLE2 (Compound File Binary Format) files, including legacy Office documents and Outlook messages.
- [tnef](<https://github.com/verdammelt/tnef>) — A command-line utility for unpacking attachments encapsulated in Microsoft's TNEF (winmail.dat) MIME format so mail recipients do not need Outlook to extract them.

### Audio, hardware & drivers

- [VSL-DSP](<https://github.com/grisuno/VSL-DSP>) — AudioBox VSL research and Linux tools, with REA contributing focused DSP findings.
- [SoundCraft](<https://github.com/storytold/soundcraft>) — Pre-alpha Pro Tools-style audio recording, editing and mixing in Rust.
- [OpenGHub](<https://github.com/Slyvan25/OpenGHub>) — Linux G HUB-style peripheral manager using HID++ research; device support and firmware paths need care.
- [Webamp](<https://github.com/captbaritone/webamp>) — HTML5/JavaScript Winamp 2 reimplementation with classic skin support; MIT code.
- [open-appleremote](<https://github.com/a-funk/open-appleremote>) — Reverse-engineered Linux support for 1st-gen Apple Siri Remote: unlocks BlueZ hidraw, decodes touch/buttons/gestures in pure-stdlib Python.
- [cantools](<https://github.com/cantools/cantools>) — A Python CAN format toolkit for parsing message databases, decoding known signals and plotting existing logs.
- [libopenmpt](<https://github.com/OpenMPT/openmpt>) — libopenmpt turns tracker music modules into PCM audio for playback in another program. It shares the playback engine used by OpenMPT.
- [can-utils](<https://github.com/linux-can/can-utils>) — can-utils provides Linux userspace utilities for inspecting CAN frames, recording traffic on authorized test buses and converting logs. The repository also includes ISO-TP and J1939 tools.
- [LogicAnalyzer](<https://github.com/gusmanb/logicanalyzer>) — LogicAnalyzer combines open hardware designs and companion software for digital signal capture. Its v6 software integrates Sigrok protocol decoders for inspecting captures.
- [SigDigger](<https://github.com/BatchDrake/SigDigger>) — SigDigger is a Qt application for viewing spectrum and waterfall displays and inspecting digital signals with compatible software-defined radios.
- [Facedancer](<https://github.com/greatscottgadgets/facedancer>) — A Python framework for emulating USB devices on supported boards, such as Cynthion, during authorized hardware and compatibility testing.
- [Ubertooth](<https://github.com/greatscottgadgets/ubertooth>) — An open wireless development platform for authorized Bluetooth lab measurement, with host software, firmware and hardware designs.
- [libxmp](<https://github.com/libxmp/libxmp>) — A C library that replays tracker music modules and renders them to PCM, including Protracker MOD, S3M, XM and IT files.
- [Dexed](<https://github.com/asb2m10/dexed>) — An open-source software FM instrument modeled on the Yamaha DX7. It can load DX7 SysEx voice banks for use in the software instrument.
- [FluidSynth](<https://github.com/FluidSynth/fluidsynth>) — A real-time software synthesizer that uses SoundFont banks to turn MIDI input into audio. It can also play existing MIDI files.

### REA plugins, integrations & packaging

- [dsh-mcp-rea](<https://github.com/Ersith/dsh-mcp-rea>) — Community MCP bridge exposing a smaller selection of REA tools.
- [REA Investigator](<https://github.com/Devaretanmay/fox>) — Agent skill for planning, tracing, verifying and reporting REA investigations.
- [rea-jev](<https://github.com/juan-viox/rea-jev>) — REA plugin with Jev-based evidence checks; external model calls and fail-open hooks.
- [rea-agents Homebrew formula](<https://github.com/moonfruit/homebrew-tap/blob/main/Formula/rea-agents.rb>) — Community Homebrew formula for the upstream rea-agents package.

### Tutorials, case studies & resources

- [Notion clipboard bridge](<https://rea.tools/showcase/notion/>) — REA case study of Notion's clipboard pipeline, not a replacement app.
- [Aegis authenticator study](<https://rea.tools/showcase/aegis/>) — REA case study tracing code generation in the existing Aegis Android app.
- [DownUnderCTF flag checker](<https://rea.tools/showcase/ctf/>) — REA walkthrough of a DownUnderCTF reverse-engineering challenge.
- [rea-playbook](<https://github.com/jinshi666888/rea-playbook>) — Hands-on Electron lab with REA exercises and a separate offline demo.
- [rea-lab](<https://github.com/pablodiazjorge/rea-lab>) — Windows/Ghidra setup, practice challenges and ongoing REA evaluation work.
- [REA French community guide](<https://github.com/valorisa/Reverse-Engineer-Anything>) — Unofficial French guide to REA concepts, setup and investigation workflows.
- [Awesome AI Reverse Engineering](<https://github.com/DiscoverBox/awesome-ai-reverse>) — AI reverse-engineering tool list featuring REA, in Chinese and English.
- [Awesome Reverse Engineering](<https://github.com/morluto/awesome-reverse-engineering>) — Broad reverse-engineering tool and learning list from REA's maintainer.
- [REA Guide (unofficial)](<https://reaguide.com/>) — Unofficial English REA install and troubleshooting guide with version-pinned setup notes.
<!-- catalog:end -->

## Contribute

Recommend a project via [Issue](https://github.com/kaixinbaba/awesome-rea/issues/new?template=1-project.yml) or send a PR. English and Chinese welcome. See the [contribution guide](CONTRIBUTING.md) for review criteria.

[Development](docs/development.md) · [Curation method](https://awesomerea.com/method/) · [MIT License](LICENSE)

Linked projects and assets retain their own licenses.
