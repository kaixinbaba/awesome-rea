// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const openGHubGuide = {
  slug: 'guides/openghub-guide/',
  category: 'hardware',
  datePublished: '2026-12-29',
  dateModified: '2026-12-29',
  author: 'Jeff Xun',
  featuredProjects: ['openghub'],
  searchTerms: 'openghub open g hub logitech linux hidpp udev g502 g923 g915x trueforce proton aur 0xff43 罗技 驱动 力反馈 方向盘 权限',
  locales: {
    en: {
      link: 'OpenGHub Linux setup & limits',
      title: 'OpenGHub Linux (Open G HUB): Devices, udev & Gaps',
      description: 'OpenGHub v0.1.4 & master (2443a7220c5f): tested Logitech gear, 70- udev order, missing AUR package, 0xFF43 bug, and G923 Proton flags.',
      eyebrow: 'Hardware Guide',
      h1: 'OpenGHub on Linux: what actually works, what breaks, and how to set up permissions',
      lead: 'OpenGHub (Slyvan25/OpenGHub, MIT, 72 stars) is a Linux-native Logitech G HUB replacement built with Tauri 2, Svelte 5, and Rust. It talks directly to Logitech peripherals over hidraw and HID++ 2.0 with no kernel module. Before installing it, know three things from the repository itself: only two devices were used to develop and test it (G502 LIGHTSPEED and the PS4/PC G923 wheel), the openghub-bin AUR package mentioned in the README does not exist yet, and device discovery still skips HID++ endpoints on usage page 0xFF43.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Source and docs check only. No Logitech hardware tested here.',
      scopeText: 'Every flag, device ID, protocol byte, and open issue below comes from Slyvan25/OpenGHub release v0.1.4 (2026-09-28), master commit 2443a7220c5f (2026-11-10), docs/*.md, and GitHub issues checked December 29, 2026.',
      figures: {
        overview: {
          src: '/guides/openghub-overview-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column summary of OpenGHub v0.1.4 and master commit 2443a7220c5f covering tested Logitech devices and packages, udev 70- rule order and 0xFF00 filter limit, and wheel force feedback plus open issues.',
          caption: 'Tested hardware scope, setup traps, and open queue for OpenGHub. Snapshot checked December 29, 2026.',
        },
      },
      sections: [
        {
          id: 'scope',
          heading: '1. Check your hardware before expecting plug-and-play',
          paragraphs: [
            'OpenGHub adapts to devices dynamically by querying the HID++ 2.0 Root feature (0x0000) instead of hardcoding every model. In theory that opens the door to most Logitech mice and keyboards behind wired USB, Bluetooth, LIGHTSPEED, Unifying, or Bolt receivers. In practice, hardware support is only as verified as the desk it was built on.',
            'The author developed against a G502 LIGHTSPEED mouse and a G923 Racing Wheel (PS4/PC edition, USB ID 046d:c267). One commit landed after v0.1.4 on November 10, 2026 (2443a7220c5f): it registers the wired G915 X keyboard (046d:c359) and renders G1 through Gn from the 0x8010 G-key count the keyboard reports, though its commit message notes the LED IDs are still assumed to match the older G915 until tested on real hardware.',
            'If you plug in a peripheral and it stays missing, stop guessing and look at open issues before tweaking udev. As of December 29, 2026, the repo shows 8 open issues and 8 open pull requests (16 combined on GitHub):',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openghub',
              note: 'Catalog entry still shows checked 2026-10-13. Latest release stays v0.1.4 (2026-09-28), with 1 additional commit on master (2026-11-10) wiring G915 X (046d:c359).',
            },
          ],
          table: {
            headers: ['Device / area', 'Current status (Dec 29, 2026)', 'Source / tracking'],
            rows: [
              ['G502 LIGHTSPEED (mouse)', 'Primary dev device; onboard flash, DPI, lighting, macros, Lua', 'README.md (DFU untested)'],
              ['G923 PS4/PC (046d:c267)', 'Primary wheel; userspace FFB, shifter, pedals, TrueForce pass-through', 'docs/wheels.md'],
              ['G915 X wired (046d:c359)', 'Wired on master after v0.1.4; LED IDs assumed matching G915', 'Commit 2443a7220c5f, Issue #5, PR #8'],
              ['G815, G733 (usage page 0xFF43)', 'Not discovered; enumerate() checks 0xFF00 (plus page 0 ifaces 1/2)', 'hidpp/mod.rs:612, Issue #9'],
              ['PRO LIGHTSPEED (046d:c54d)', 'Not detected on v0.1.4; fix sitting in open PR #13', 'Issue #6, PR #13'],
              ['G502 HERO / G502 X / 0x8071', 'Bug reports and fixes open (lighting cycle, DPI, buttons)', 'Issue #4, PRs #17–#20'],
              ['G920 / G923 Xbox editions', 'HID++ wheel features (0x8123–0x8139) recognized, not driven yet', 'docs/wheels.md'],
              ['G560 speakers', 'Requested, no implementation reported', 'Issue #15'],
            ],
          },
          afterParagraphs: [
            'One quick sanity check lives inside the repo: stop OpenGHub first, then run cargo run --example probe inside src-tauri. That read-only diagnostic prints every Logitech endpoint, whether your user can open it, and the HID++ feature table the device reports.',
          ],
        },
        {
          id: 'install',
          heading: '2. Install packages safely, and skip searching the AUR for openghub-bin',
          paragraphs: [
            'The v0.1.4 release (September 28, 2026) ships .deb, .rpm, AppImage, Flatpak, a PKGBUILD, and a flathub-manifest tarball. Note that both the README and v0.1.4 release notes mention “AUR: openghub-bin”, but open Issue #16 reports that the package does not exist on the AUR, and a commenter wrote on December 17, 2026 that they planned to claim the name if nobody else did. On Arch, Manjaro, or EndeavourOS, grab the PKGBUILD directly from the GitHub release and run makepkg -si instead of trusting an unverified AUR listing.',
            'Packaging quirks worth knowing up front:',
          ],
          table: {
            headers: ['Format', 'udev rule setup', 'Known caveat in docs / issues'],
            rows: [
              ['.deb (Debian/Ubuntu/Mint)', 'Installed automatically by package post-install', 'Safest default on Debian-family desktops'],
              ['.rpm (Fedora/openSUSE/RHEL)', 'Installed automatically by package post-install', 'NVIDIA + Wayland protocol error 71 reported (Issue #7)'],
              ['AppImage (other distros)', 'Offers polkit prompt (pkexec) on first launch', 'Bundles stripped of libwayland-*; sets WEBKIT_DISABLE_DMABUF_RENDERER=1 by default (overridable)'],
              ['Flatpak (bundle)', 'Installs rule via flatpak-spawn --host pkexec', 'Needs GNOME 50 runtime; uses --device=all (no hidraw/uinput portal)'],
              ['PKGBUILD (release asset)', 'Builds openghub-bin locally via makepkg -si', 'Do not install an unrelated AUR package by the same name (Issue #16)'],
            ],
          },
          afterParagraphs: [
            'Also check Issue #10 before enabling “Start minimised to tray” with autostart: one user reported the window would not open again until they edited ~/.config/openghub/config.json to turn that setting off. On the Flatpak side, docs/flathub.md describes how Flathub submission is prepared from the release .deb (app ID io.github.slyvan25.OpenGHub), with --device=all explained because Linux portals do not cover hidraw or uinput.',
          ],
        },
        {
          id: 'permissions',
          heading: '3. Why udev rule 70- works when 99- leaves your mouse in demo mode',
          paragraphs: [
            'On most Linux distributions /dev/hidraw* starts out root:root 0600, so an unprivileged desktop app cannot open Logitech devices. Until permissions are granted, OpenGHub falls back to demo devices and tells you whether hardware is present but unopenable, missing from the bus, asleep, or blocked because hidapi failed to start.',
            'OpenGHub installs /etc/udev/rules.d/70-openghub.rules, and that 70- prefix is intentional. Putting TAG+="uaccess" inside a 99- file looks right in udevadm info, yet does nothing: systemd applies the seat ACL in /usr/lib/udev/rules.d/73-seat-late.rules, which runs earlier in lexical order. Any number below 73 works; 70 matches systemd’s own 70-uaccess.rules. The same file also grants uaccess to /dev/uinput for racing wheels and virtual keyboard assignments.',
            'If you prefer doing it manually without polkit, copy packaging/70-openghub.rules to /etc/udev/rules.d/, run sudo udevadm control --reload-rules and sudo udevadm trigger --action=add --subsystem-match=hidraw, then unplug and reconnect your mouse or receiver. Also watch open PR #14, which proposes granting desktop users Logitech input event nodes via udev.',
          ],
        },
        {
          id: 'wheels-proton',
          heading: '4. G923 racing wheels, userspace force feedback, and Proton TrueForce',
          paragraphs: [
            'Older Logitech wheels and the G923 in PlayStation mode do not talk HID++ for steering forces. OpenGHub drives them through the classic 7-byte raw-HID commands documented by new-lg4ff, creates a virtual wheel on /dev/uinput with force-feedback capability, grabs the real evdev node so games see one device, and converts uploaded effects into the wheel’s four force slots on a 2 ms tick.',
            'The trickiest part is Proton. By default, Proton routes Logitech wheels over hidraw (which lets a game’s TrueForce SDK reach the wheel’s third HID interface, usage page 0xFFFD) and hides the duplicate SDL wheel. Without a PID descriptor on the PS-mode G923, Wine cannot deliver regular DirectInput force feedback over hidraw, leaving only TrueForce plus OpenGHub’s centering spring. Two launch flags fix that trade-off:',
          ],
          table: {
            headers: ['Steam / Proton launch option', 'Force feedback', 'TrueForce', 'Trade-off'],
            rows: [
              ['Default (no flag)', 'None from game', 'Yes', 'Only centering spring + TrueForce feel'],
              ['PROTON_DISABLE_HIDRAW=0x046d/0xc266 %command%', 'Yes (via SDL)', 'Yes (via hidraw)', 'Bind axes to OpenGHub G923 Racing Wheel'],
              ['PROTON_PREFER_SDL=1 %command%', 'Yes (via SDL)', 'No', 'All calibration and sensitivity apply'],
            ],
          },
          afterParagraphs: [
            'Three practical warnings from docs/wheels.md: first, plug the wheel into mains power (unpowered it enumerates and resets in a loop). Second, on certain AMD xHCI controllers writes fail with ENOENT; move to another USB port or add options usbhid quirks=0x046d:0xc267:0x00040000 in /etc/modprobe.d/. Third, TrueForce “Audio Effects” is only stored in the profile because Logitech’s trueforce_manager scales the 0xFFFD stream in software on Windows.',
          ],
        },
        {
          id: 'flash-and-limits',
          heading: '5. Onboard memory, firmware updates, and what not to expect yet',
          paragraphs: [
            'Every onboard flash write in OpenGHub targets 255-byte sectors (not 256) sealed with CRC-16/CCITT (poly 0x1021, init 0xFFFF), and saves a verbatim sector backup first under $XDG_DATA_HOME/openghub/backups/<pid>-<timestamp>.json. Macros written to device flash are flattened to plain keystrokes and delays; looping types, typed text via libxkbcommon, app launches, and system actions run only while OpenGHub is open in host mode.',
            'Two more boundaries help keep expectations realistic. First, firmware DFU updates follow fwupd’s HID++ sequence (0x00C2/0x00C1 bootloader switch, then 0x00D0 streaming), but the author explicitly states the path has not been exercised on every device family and the G502 LIGHTSPEED has no firmware package published to test on. A failed transfer leaves the peripheral in bootloader mode so you can retry. Second, G HUB profile import reads %LOCALAPPDATA%\\LGHUB\\settings.db, while OBS, Discord, and Overwolf integrations are skipped as Windows-only; community profiles live in the public Slyvan25/openghub-community repo (0 stars, last pushed September 21, 2026, no standard SPDX license detected by GitHub API though OpenGHub docs state CC0).',
            'If you already have a Logitech peripheral configured happily on Linux via Solaar or libratbag/Piper, test OpenGHub’s read-only probe first and remember that no independent hardware verification was run for this article.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/openghub/', label: 'View OpenGHub catalog entry' },
        { href: '/categories/hardware/', label: 'Browse audio, hardware & drivers' },
        { href: '/guides/rea-desktop-app-alternatives/', label: 'Open-source desktop app alternatives' },
        { href: '/method/', label: 'How Awesome REA checks sources' },
      ],
    },
    'zh-CN': {
      link: 'OpenGHub Linux 上手与硬件边界',
      title: 'OpenGHub（Linux 罗技 G HUB）：实测、udev 与缺口',
      description: '依据 OpenGHub v0.1.4 与 master（2443a7220c5f）核查：实测罗技外设、70- udev 顺序、AUR 未上架提醒、0xFF43 漏扫与 G923 Proton 参数。',
      eyebrow: '硬件指南',
      h1: 'OpenGHub 在 Linux 到底能管哪些罗技外设，以及装之前要先避开的坑',
      lead: 'OpenGHub（Slyvan25/OpenGHub，MIT，72 星）是用 Tauri 2、Svelte 5 和 Rust 写的 Linux 原生罗技 G HUB 替代品，不装内核模块，直接通过 hidraw 走 HID++ 2.0 协议。动手安装前先看清三条仓库一手事实：作者开发时真机只测过 G502 LIGHTSPEED 鼠标和 PS4/PC 版 G923 方向盘；README 里提到的 AUR 包 openghub-bin 目前压根不存在；设备枚举目前只扫 usage page 0xFF00，会直接漏掉 0xFF43 的 G815 键盘和 G733 耳机。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '只基于源码与公开文档核对，未做罗技真机测试。',
      scopeText: '下文所有设备 ID、协议字节、发行包和开放 Issue 均来自 Slyvan25/OpenGHub 的 v0.1.4（2026-09-28）、master 提交 2443a7220c5f（2026-11-10）、docs/*.md 与 GitHub Issue，核查日期 2026-12-29。',
      figures: {
        overview: {
          src: '/guides/openghub-overview-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏汇总 OpenGHub v0.1.4 与 master 提交 2443a7220c5f：实测外设与发行包、70- udev 规则与 0xFF00 过滤限制、G923 力反馈与开放队列。',
          caption: 'OpenGHub 的实测硬件边界、常见配置坑与当前待办队列。快照核对日期：2026-12-29。',
        },
      },
      sections: [
        {
          id: 'scope',
          heading: '1. 先对型号：别指望插上任意罗技外设就全能用',
          paragraphs: [
            'OpenGHub 的思路是连接后向 HID++ 2.0 根特征（0x0000）动态询问设备支持什么功能，理论上能覆盖有线、蓝牙以及 LIGHTSPEED、Unifying、Bolt 接收器后面的多数设备。但现实很骨感：不同型号的特征号和板载格式差别很大，没上机测过的机型随时会踩雷。',
            '作者手上真正用于开发和验证的外设只有两台：G502 LIGHTSPEED 鼠标，以及 PS4/PC 版 G923 方向盘（046d:c267）。在 v0.1.4 之后，master 只多了一个提交（2026-11-10，2443a7220c5f），接上了有线版 G915 X 键盘（046d:c359）并改为按设备上报的 0x8010 G 键数量渲染左侧快捷键，但提交信息也直说 LED ID 仍是照搬老款 G915 的，还没实机测。',
            '如果你的设备插上后找不到，别先折腾重装系统，对照仓库当前 8 个开放 Issue 和 8 个开放 PR（GitHub 合并显示 16）先看一眼：',
          ],
          figure: 'overview',
          cards: [
            {
              id: 'openghub',
              note: '本站条目复核日期停在 2026-10-13；上游最新正式版仍为 v0.1.4（2026-09-28），master 领先 1 个提交（2026-11-10 接入 G915 X 有线）。',
            },
          ],
          table: {
            headers: ['设备或功能', '当前状态（2026-12-29）', '出处与追踪'],
            rows: [
              ['G502 LIGHTSPEED 鼠标', '主力开发设备；板载存储、DPI、灯效、宏与 Lua 均可用', 'README.md（DFU 未实测）'],
              ['G923 方向盘（PS4/PC 版 c267）', '主力测试盘；用户态力反馈、排挡、踏板、TrueForce 透传', 'docs/wheels.md'],
              ['G915 X 有线（046d:c359）', 'v0.1.4 后合入 master；LED ID 暂假设同 G915', '提交 2443a7220c5f、Issue #5、PR #8'],
              ['G815、G733（usage page 0xFF43）', '扫不到设备；enumerate() 只放行 0xFF00（含页 0 接口 1/2）', 'hidpp/mod.rs:612、Issue #9'],
              ['PRO LIGHTSPEED（046d:c54d）', 'v0.1.4 识别不到；补丁挂在未合并的 PR #13', 'Issue #6、PR #13'],
              ['G502 HERO / G502 X / 0x8071 键盘', '存在按键、DPI 或灯效循环卡死报告，修补在 PR 中', 'Issue #4、PR #17–#20'],
              ['G920 / G923 Xbox 版', '已识别 0x8123–0x8139 特征号，尚未实现驱动', 'docs/wheels.md'],
              ['G560 音箱', '有人提需求，暂无实现', 'Issue #15'],
            ],
          },
          afterParagraphs: [
            '排障最省时间的办法是先关掉主程序，进 src-tauri 跑只读诊断 cargo run --example probe。它会把每个罗技接口能不能打开、上报了哪些 HID++ 特征全部打出来，不往硬件里写任何数据。',
          ],
        },
        {
          id: 'install',
          heading: '2. 安装包怎么选，顺手避开还没上架的 AUR 名字',
          paragraphs: [
            'v0.1.4（2026-09-28）官方附件给了 .deb、.rpm、AppImage、Flatpak、PKGBUILD 和 Flathub 清单包。这里有个安全提醒：README 和发行说明里写着“AUR: openghub-bin”，但开放 Issue #16 指出 AUR 上根本没有这个包，2026-12-17 还有网友留言说再没人管他就去占这个名字了。用 Arch、Manjaro 或 EndeavourOS 的人，老老实实下载 GitHub Release 里的 PKGBUILD 本地跑 makepkg -si，别去 AUR 里盲装同名包。',
            '五种常见分发方式的权限和已知小毛病整理如下：',
          ],
          table: {
            headers: ['安装包', 'udev 权限配置方式', '文档与 Issue 里写明的问题'],
            rows: [
              ['.deb（Debian/Ubuntu/Mint）', '安装后脚本自动部署并重载', 'Debian 系最省心的默认选择'],
              ['.rpm（Fedora/openSUSE/RHEL）', '安装后脚本自动部署并重载', 'NVIDIA + Wayland 有报 Protocol error 71（Issue #7）'],
              ['AppImage（通用发行版）', '首次启动弹窗走 pkexec 提权安装', '打包时删了内置 libwayland-* 并默认关 DMA-BUF 渲染'],
              ['Flatpak（本地包）', '经 flatpak-spawn --host pkexec 安装', '依赖 GNOME 50 运行时；沙箱开了 --device=all'],
              ['PKGBUILD（发行页附件）', '本地执行 makepkg -si 构建', 'AUR 上的 openghub-bin 不存在，注意抢注风险（#16）'],
            ],
          },
          afterParagraphs: [
            '开开机自启前顺带看一眼 Issue #10：有用户反馈勾了“启动时最小化到托盘”后界面再也唤不出来，得手改 ~/.config/openghub/config.json 才恢复。Flatpak 之所以需要 --device=all，是因为目前桌面沙箱门户既不托管 hidraw 也不托管 uinput。',
          ],
        },
        {
          id: 'permissions',
          heading: '3. 为什么规则文件必须叫 70-，写成 99- 就白装',
          paragraphs: [
            '多数 Linux 发行版默认把 /dev/hidraw* 设成 root:root 0600，普通桌面进程打不开。没权限时 OpenGHub 会退回演示设备，但界面会区分四种状态：硬件在但打不开、总线上没检测到罗技设备、无线设备睡着了，以及 hidapi 后端启动失败。',
            '新版本装的是 /etc/udev/rules.d/70-openghub.rules，前缀数字 70 不能乱改。以前用 99- 的时候，udevadm info 里确实能看到 CURRENT_TAGS=:uaccess:，可设备节点依旧是 root:root 0600。原因是 systemd 负责加 ACL 的 /usr/lib/udev/rules.d/73-seat-late.rules 按字典序先跑完了，99- 贴标签时已经错过了时机。这条规则同时也会给 /dev/uinput 加 uaccess 权限，供方向盘和虚拟键盘使用。',
            '不用 polkit 也能手动配：把 packaging/70-openghub.rules 拷到 /etc/udev/rules.d/，执行 sudo udevadm control --reload-rules 和 sudo udevadm trigger --action=add --subsystem-match=hidraw，再把接收器或鼠标重新插拔一次。另外开放 PR #14 正在申请通过 udev 给桌面用户放开罗技输入事件节点权限。',
          ],
        },
        {
          id: 'wheels-proton',
          heading: '4. G923 方向盘怎么在 Proton 里同时跑通力反馈和 TrueForce',
          paragraphs: [
            '老款罗技方向盘和 PS 模式下的 G923 不走 HID++ 控制力反馈。OpenGHub 照着 new-lg4ff 的 7 字节传统指令自己用 Rust 在用户态起了个 /dev/uinput 虚拟方向盘，把真实 evdev 节点抢过来避免游戏看到两个盘，再每 2 毫秒把游戏下发的效果刷进硬件的 4 个力槽里。',
            '麻烦出在 Proton 默认策略上：Proton 会默认把罗技方向盘走 hidraw 直通（这样 TrueForce SDK 才能直接连上方向盘第三个 HID 接口，usage page 0xFFFD），同时屏蔽 SDL 那一份重复设备。偏偏 PS 版 G923 没有标准 PID 描述符，Wine 走 hidraw 传不了常规 DirectInput 力反馈，结果就是只有 TrueForce 抖动和回中弹簧。加启动参数就能按需取舍：',
          ],
          table: {
            headers: ['Steam / Proton 启动参数', '常规力反馈', 'TrueForce', '使用代价'],
            rows: [
              ['不加参数（默认）', '无游戏力反馈', '有', '只剩回中弹簧 + TrueForce'],
              ['PROTON_DISABLE_HIDRAW=0x046d/0xc266 %command%', '有（走 SDL）', '有（走 hidraw）', '游戏内需把轴绑定到 OpenGHub G923 Racing Wheel'],
              ['PROTON_PREFER_SDL=1 %command%', '有（走 SDL）', '无', '所有校准、灵敏度曲线全部生效'],
            ],
          },
          afterParagraphs: [
            'docs/wheels.md 里还记了三个踩完才知的大坑：第一，方向盘必须插电源适配器，只插 USB 会不断枚举重启；第二，作者在某块 AMD xHCI 控制器上遇到输出端点写失败 ENOENT，换个 USB 口或者在 /etc/modprobe.d/ 加 options usbhid quirks=0x046d:0xc267:0x00040000 可解；第三，TrueForce 的“音效（Audio Effects）”滑块在 Windows 上是由罗技 trueforce_manager 服务在软件里缩放数据流的，Linux 下只存进配置、不会真缩放。',
          ],
        },
        {
          id: 'flash-and-limits',
          heading: '5. 板载写入备份、固件刷写风险与功能边界',
          paragraphs: [
            '写入板载存储时，OpenGHub 按真实 G502 测出来的 255 字节扇区（不是 256）组织数据，扇区尾部加 CRC-16/CCITT（多项式 0x1021，初值 0xFFFF），而且每次写之前都会自动把原扇区存进 $XDG_DATA_HOME/openghub/backups/<pid>-<timestamp>.json。注意板载宏格式只装得下扁平按键序列和延时；循环触发、用 libxkbcommon 打字、启动程序和系统操作只有在 OpenGHub 运行且处于宿主模式时才会生效。',
            '另外两道边界也得提前讲清：第一，固件更新走的是 fwupd 同款 HID++ DFU 流程（0x00C2/0x00C1 进引导模式，再走 0x00D0 推包），但作者明确交代没有在全部设备家族上验证过，连他自己的 G502 LIGHTSPEED 都没公开固件包可测；中途失败设备会停在引导模式，重跑即可。第二，从 Windows 导入 %LOCALAPPDATA%\\LGHUB\\settings.db 时，OBS、Discord、Overwolf 等联动项在 Linux 上没有等价能力会被跳过；社区配置仓库 Slyvan25/openghub-community 目前 0 星、最近推送 2026-09-21，虽然文档写着 CC0，但 GitHub API 暂未识别到标准 SPDX 许可文件。',
            '如果你已经在用 Solaar 或 libratbag/Piper 且运行稳定，建议先跑一遍只读 probe 看看自家设备的特征号再决定切不切换。本文只核对公开代码和文档，未做任何真机实测。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/openghub/', label: '查看 OpenGHub 收录条目' },
        { href: '/zh/categories/hardware/', label: '浏览音频、硬件与驱动分类' },
        { href: '/zh/guides/rea-desktop-app-alternatives/', label: '桌面应用开源替代指南' },
        { href: '/zh/method/', label: 'Awesome REA 的来源审核方法' },
      ],
    },
  },
};
