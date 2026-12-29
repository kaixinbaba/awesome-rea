// Bilingual long-form editorial guide. English and Chinese are written independently (not literal translations).
export const sm64dsDecompGuide = {
  slug: 'guides/sm64ds-decomp-guide/',
  category: 'games',
  datePublished: '2026-12-29',
  dateModified: '2026-12-29',
  author: 'Jeff Xun',
  featuredProjects: ['sm64ds-decomp'],
  searchTerms: 'super mario 64 ds decomp recomp pc port sm64ds-decomp sm64ds-pc-port europe nds fakematch 马里奥64DS 反编译 重编译 PC移植',
  locales: {
    en: {
      link: 'SM64DS decomp vs PC port',
      title: 'Super Mario 64 DS Decomp vs PC Port (Not a Recomp)',
      description: 'tangosdev/sm64ds-decomp (Dec 25, 2026) & sm64ds-pc-port: why it is a decomp not a recomp, Europe .nds SHA-1, DATA 82.7%, and Issue #821 audit.',
      eyebrow: 'Progress & Source Check',
      h1: 'Super Mario 64 DS decomp vs PC port: what “100% matched” actually means',
      lead: 'People searching “Super Mario 64 DS recomp” land on tangosdev/sm64ds-decomp, which is actually a matching decompilation (not a static recompilation) split across two source-only MIT repositories. As of December 25, 2026 (commit 85970929f679), the README reports MATCHED 100.0% (11,389 / 11,389 functions, including 107 byte-exact assembly), LINKED 100.0% (11,388 / 11,388), and DATA 82.7% (16,461 / 19,902). Neither GitHub repo publishes release binaries. Reading open Issue #821 is still the fastest way to see how much cleanup work remains behind those green bars.',
      readTime: '6 min read',
      tocLabel: 'Jump to a section',
      authorLabel: 'Written by',
      updatedLabel: 'Updated',
      scopeStrong: 'Own legal Europe copy required. No binary or runtime audit here.',
      scopeText: 'Every figure below comes from tangosdev/sm64ds-decomp (85970929f679), tangosdev/sm64ds-pc-port (422fd9fa764c), Issue #821 (Dec 25, 2026 comment), Issue #5730, and tools/cartridge_resources.py checked December 29, 2026.',
      figures: {
        map: {
          src: '/guides/sm64ds-decomp-map-en.svg',
          width: 920,
          height: 460,
          alt: 'Three-column map comparing tangosdev/sm64ds-decomp (100% matched functions, 82.7% claimed data), sm64ds-pc-port (Nov 14 pin, Europe copy only), and Issue #821 cleanup metrics from Oct 31 to Dec 25, 2026.',
          caption: 'How the decompilation repo, the separate Windows PC port repo, and Issue #821 fit together. Checked December 29, 2026.',
        },
      },
      sections: [
        {
          id: 'two-repos',
          heading: '1. It is a matching decompilation in two repos, not a static recomp',
          paragraphs: [
            'Static recompilations translate compiled machine instructions straight into C automatically. tangosdev/sm64ds-decomp works the slower way: contributors write C and C++ source (with 107 functions still kept as byte-exact assembly) until the original DS compiler reproduces the retail cartridge bytes. That makes it a matching decompilation.',
            'The native PC build no longer lives in the same repository. It sits in tangosdev/sm64ds-pc-port (MIT, 16 stars, last pushed November 28, 2026), which pulls the decompilation in as a git submodule pinned to a November 14, 2026 commit (bddb9d36a60ef712d8805583c31c4d77381b5fbb). Neither repository publishes GitHub Releases (both have 0 releases); building from source requires your own legally obtained Europe copy of Super Mario 64 DS. The pc-port README calls tangos.dev/downloads the official place to get the port; we did not download, inspect, or test anything from that site.',
          ],
          figure: 'map',
          cards: [
            {
              id: 'sm64ds-decomp',
              note: 'Catalog entry still reads checked 2026-10-22. On main (2026-12-25), README reports MATCHED 100.0%, LINKED 100.0%, and DATA 82.7% across two MIT source-only repos.',
            },
          ],
        },
        {
          id: 'bars-explained',
          heading: '2. Reading the README progress bars without misreading DATA 82.7%',
          paragraphs: [
            'The README progress block looks finished at a glance, yet the numbers measure three different things. Also notice a minor upstream counting mismatch: the README reports 11,389 matched functions (11,388 linked), while the December 25 build summary in Issue #821 states “all 11,405 functions built from source.” We quote each as written upstream.',
          ],
          table: {
            headers: ['Bar / repo', 'Reported value (Dec 29, 2026)', 'What it actually counts'],
            rows: [
              ['MATCHED (decomp README)', '100.0% (11,389 / 11,389)', 'Source reproduces original bytes (107 are hand-written ASM)'],
              ['LINKED (decomp README)', '100.0% (11,388 / 11,388)', 'Functions linked in the ROM build'],
              ['DATA (decomp README)', '82.7% (16,461 / 19,902)', 'Configured addresses with a delinks claim (not byte-verified)'],
              ['ARM7 (open PR #3758)', '762 / 828 functions (PR open)', 'Separate ARM7 PR opened Oct 13, 2026; not merged yet'],
              ['sm64ds-pc-port', 'Submodule pinned 2026-11-14', 'Builds build\\port\\walk_window.exe on 32-bit Windows first'],
            ],
          },
          afterParagraphs: [
            'Open notes/data-tracking.md and the repo is blunt about that DATA line: it counts every configured .data, .rodata, and .bss address covered by one complete delinks claim. Only a full build report marks symbols VERIFIED or DIFFERS against the cartridge. Do not read “82.7% DATA” as “82.7% of assets extracted and rebuilt.”',
          ],
        },
        {
          id: 'pc-port',
          heading: '3. What sm64ds-pc-port needs (and why other regions fail)',
          paragraphs: [
            'If you plan to build the PC port from source, check your region and platform first. sm64ds-pc-port explicitly accepts only the Europe edition of Super Mario 64 DS (.nds, SHA-1 1367529f2cb23e76ef295cb1727333ae8f0a6cd7) from your own legally obtained copy. US and Japanese copies do not work with it. The port also targets a 32-bit Windows host first because the recovered ABI assumes 4-byte pointers; 64-bit native builds wait on struct layout cleanup.',
          ],
          table: {
            headers: ['Requirement / toggle', 'Detail in sm64ds-pc-port', 'Gotcha to watch'],
            rows: [
              ['Supported copy', 'Europe edition only (SHA-1 1367529f2cb...cd7)', 'Other regions are rejected; bring your own legal copy'],
              ['OS & compiler', 'Windows 10/11 + VS 2022 C++ (32-bit) + Python 3.12+', 'Needs dsd 0.11.0; SDL3 is already vendored'],
              ['Unmatched code rule', 'Logically-equivalent bodies live in port/unmatched/', 'Kept out of byte-matching src/ on purpose'],
              ['SM64DS_SKIP_MENU', 'Jumps straight to file select A/B/C', 'Presence turns it ON, so SM64DS_SKIP_MENU=0 is still ON'],
              ['SM64DS_SKIP_INTRO', 'Skips opening cutscene after file pick', 'Cutscene runs after StartFile, not before title'],
              ['Android / Vulkan', 'Open requests (#5901/#5902 in decomp, #3 in port)', 'No official Android or Vulkan port in either repo'],
            ],
          },
          afterParagraphs: [
            'One small flag quirk straight out of port/README.md: the code checks whether SM64DS_SKIP_MENU or SM64DS_SKIP_INTRO exists in the environment, never its value. Setting SM64DS_SKIP_MENU=0 actually enables it; unset the variable to turn it off. port/README.md also notes upfront that SM64DS_SKIP_MENU reaches two known ov007 unmatched-body traps already present on that path.',
          ],
        },
        {
          id: 'issue-821',
          heading: '4. Checking the “100% fakematch” debate on Issue #821',
          paragraphs: [
            'Anyone reading SM64DS decomp threads has probably seen Issue #821, titled “This is 100% fakematch” (opened July 29, 2026). The complaint had real teeth: Super Mario 64 DS is C++ (visible in mangled symbols like _ZN9ActorBasenwEj), yet large parts of the tree originally compiled as plain C with hand-spelled mangled names, invented signatures, and forced codegen tricks. It was closed in August, reopened October 13, and stays open today.',
            'Instead of taking either side on vibes, look at the December 25, 2026 audit comment run on the exact same commit we checked (85970929f6). After 228 merged PRs in five weeks, the regex trend table shows real progress alongside real holdouts:',
          ],
          table: {
            headers: ['Metric (Issue #821 regex count)', 'Oct 31, 2026', 'Nov 20, 2026', 'Dec 25, 2026'],
            rows: [
              ['Functions named by address (func_…)', '3,604', '2,056', '344'],
              ['Data symbols named by address (data_…)', '14,210', '13,170', '12,120 (61%)'],
              ['(void *) casts', '2,253', '1,385', '665'],
              ['volatile (every use)', '2,543', '455', '257'],
              ['Optimizer pragmas', '471', '56', '48'],
              ['extern "C" in src/', '4,313', '1,870', '1,867 (stalled)'],
              ['.c files in src/', '873', '2,155', '483'],
              ['Files using #pragma cplusplus off', '2', '0', '8 (went up)'],
              ['Files in src/unnamed/', '819', '575', '95'],
            ],
          },
          afterParagraphs: [
            'The collaborator who wrote that audit keeps score honestly. Vector3 now inherits from the SDK VecFx32, matrix types match MtxFx43/MtxFx33, and 206 call-site volatile declarations moved into three MI_CpuFill bodies in one header. Yet 1,867 extern "C" uses and 64-bit casts (433) barely budged since November, 61% of data symbols still carry address names, and eight C++ files added #pragma cplusplus off to define globals. Their closing line sums it up best: the issue title is a lot less true than in October, but not false yet.',
          ],
        },
        {
          id: 'assets-issue-5730',
          heading: '5. Embedded data cleanup (Issue #5730) is already underway on main',
          paragraphs: [
            'If you read open Issue #5730 (November 20, 2026), it warns that files like src/data/arm9/data_02075f14.c (49,684 bytes, the particle archive) and data_0208a178.c (8,192 bytes, the debug/title font) lived inside the repo as large initializer arrays instead of being read from your own copy at build time.',
            'Checking main directly shows that warning is now partly stale even though the issue remains open. On commit 85970929f679, src/data/ holds only 4 .c files total (down from about 1,400): data_02075f14.c is 244 bytes and data_0208a178.c is 141 bytes, both placeholders populated during the build by tools/cartridge_resources.py from your own cartridge image and restored before exit. The data_02083620.c file mentioned in #5730 is no longer at that path, and the former src/engine/fader folder has moved to src/runtime/graphics/fader/d_fader.cpp (matching 660 .cpp files vs 483 .c files in src/ today). The README still notes its documented chaos-data branch exception for unmatched disassembly text.',
            'Also note contributor tooling before starting work: the repo asks contributors (and AI assistants) to look at tangOS Console for claiming work, while manual PRs still run byte-verification checks.',
          ],
        },
      ],
      relatedHeading: 'Keep reading',
      relatedLinks: [
        { href: '/projects/sm64ds-decomp/', label: 'View SM64DS Decomp catalog entry' },
        { href: '/guides/recomp-vs-decomp-vs-reimplementation/', label: 'Recomp vs decomp vs reimplementation' },
        { href: '/guides/recomp-status/', label: 'Game recomp status overview' },
        { href: '/categories/games/', label: 'Browse all listed games' },
      ],
    },
    'zh-CN': {
      link: '马里奥 64 DS 反编译与 PC 移植',
      title: 'Super Mario 64 DS 反编译与 PC 移植：进度与非重编译说明',
      description: '依据 tangosdev/sm64ds-decomp（2026-12-25）与 sm64ds-pc-port 核对：区分反编译与重编译、欧版 SHA-1 要求、DATA 82.7% 含义与 #821 源码清理账。',
      eyebrow: '进度与源码核查',
      h1: '马里奥 64 DS 反编译与 PC 移植：“100% 匹配”到底意味着什么',
      lead: '不少搜“Super Mario 64 DS 重编译”的人会落到 tangosdev/sm64ds-decomp。它其实是匹配式反编译（不是静态重编译），而且和 Windows PC 移植拆成了两个独立的 MIT 纯源码仓库。截至 2026-12-25（commit 85970929f679），README 写着 MATCHED 100.0%（11,389 / 11,389，含 107 个字节精确汇编）、LINKED 100.0%（11,388 / 11,388）、DATA 82.7%（16,461 / 19,902）。两个 GitHub 仓库都零预编译发布包；想看清绿色进度条背后还剩多少历史包袱，直接翻开放的 Issue #821 最实在。',
      readTime: '约 6 分钟读完',
      tocLabel: '本篇目录',
      authorLabel: '作者',
      updatedLabel: '更新于',
      scopeStrong: '需自备合法获得的欧版拷贝，未做二进制或运行实测。',
      scopeText: '下文所有数据与引用均来自 tangosdev/sm64ds-decomp（85970929f679）、tangosdev/sm64ds-pc-port（422fd9fa764c）、Issue #821（2026-12-25 评论）、Issue #5730 及 tools/cartridge_resources.py，核查日期 2026-12-29。',
      figures: {
        map: {
          src: '/guides/sm64ds-decomp-map-zh.svg',
          width: 920,
          height: 460,
          alt: '三栏对照图：tangosdev/sm64ds-decomp 的函数匹配与 DATA 82.7% 进度、sm64ds-pc-port 的欧版与 32 位限制，以及 Issue #821 从 10 月底到 12 月 25 日的代码清理数字。',
          caption: '反编译主仓、独立 Windows PC 移植仓与 Issue #821 清理进度的关系。核对日期：2026-12-29。',
        },
      },
      sections: [
        {
          id: 'two-repos',
          heading: '1. 先分清：这是匹配式反编译，而且拆成了两个仓库',
          paragraphs: [
            '静态重编译是写工具直接把机器码批量翻成 C；tangosdev/sm64ds-decomp 走的是更慢的匹配式反编译路线，靠人手（以及工具辅助）写 C / C++ 源码，再拿原版 NDS 编译器编出和零售卡带逐字节一致的产物（其中 107 个函数保留手写汇编）。',
            '原生 PC 移植版现在也单独拆出去了，叫 tangosdev/sm64ds-pc-port（MIT，16 星，最近推送 2026-11-28），它以 git submodule 锁在反编译仓 2026-11-14 的提交（bddb9d36a60ef712d8805583c31c4d77381b5fbb）。两个 GitHub 仓都没有 Releases（均为 0 个发布包），从源码构建必须自备合法获得的欧版卡带拷贝。pc-port 的 README 将 tangos.dev/downloads 标为唯一官方下载入口，但我们没有下载、检查或测试那个站点上的任何文件。',
          ],
          figure: 'map',
          cards: [
            {
              id: 'sm64ds-decomp',
              note: '本站条目复核日期仍停在 2026-10-22；主分支 2026-12-25 的 README 已更新至 MATCHED 100.0%、LINKED 100.0%、DATA 82.7%。',
            },
          ],
        },
        {
          id: 'bars-explained',
          heading: '2. 怎么看那三条进度条：DATA 82.7% 不是“字节已核对”',
          paragraphs: [
            'README 顶部的三条进度看着快收工了，但统计口径各不相同。顺便记一处上游自己的口径差：README 写 11,389 个匹配函数（11,388 个已链接），而 Issue #821 在 12-25 的评论写“all 11,405 functions built from source”。两边数字我们按原文分开保留，不强行凑一致。',
          ],
          table: {
            headers: ['进度条 / 仓库', '上游报告值（2026-12-29）', '实际统计的是什么'],
            rows: [
              ['MATCHED（主仓 README）', '100.0%（11,389 / 11,389）', '源码编出原版字节（含 107 个原版手写汇编）'],
              ['LINKED（主仓 README）', '100.0%（11,388 / 11,388）', '在 ROM 构建中完成链接的函数'],
              ['DATA（主仓 README）', '82.7%（16,461 / 19,902）', '已被 delinks 声明认领的地址数，非字节验证率'],
              ['ARM7（开放 PR #3758）', '762 / 828 函数（PR 未合并）', '2026-10-13 提交的 ARM7 分支，尚未合入 main'],
              ['sm64ds-pc-port', '子模块锁在 2026-11-14', '先做 32 位 Windows，产物 walk_window.exe'],
            ],
          },
          afterParagraphs: [
            '仓库自己的 notes/data-tracking.md 说得很直白：DATA 进度条统计的是 .data、.rodata 和 .bss 里有完整 delinks 声明的地址。真正对着卡带逐字节核出 VERIFIED 或 DIFFERS，得看完整构建报告才算数。别把 DATA 82.7% 误当成资源已经 82.7% 提取重建完。',
          ],
        },
        {
          id: 'pc-port',
          heading: '3. sm64ds-pc-port 对系统、拷贝地区和开关有什么硬要求',
          paragraphs: [
            '打算自己拉源码编译的话，先核对区域和系统架构。sm64ds-pc-port 只认你自备的合法欧版（Europe）《马里奥 64 DS》拷贝（.nds，SHA-1 为 1367529f2cb23e76ef295cb1727333ae8f0a6cd7），美版和日版都过不了校验。架构上项目先做 32 位 Windows 宿主，因为恢复出来的 ABI 假设指针是 4 字节；原生 64 位得等结构体布局继续清理完再说。',
          ],
          table: {
            headers: ['要求或开关', 'sm64ds-pc-port 文档说明', '容易踩的坑'],
            rows: [
              ['支持版本', '仅限欧版（SHA-1 1367529f2cb...cd7）', '其他地区不兼容；需自备合法拷贝'],
              ['系统与工具链', 'Windows 10/11 + VS 2022 32 位 C++ + Python 3.12+', '需自备 dsd 0.11.0；SDL3 已内置'],
              ['未匹配函数规则', '逻辑等价实现单独放在 port/unmatched/', '绝不混进字节匹配的 src/ 目录'],
              ['SM64DS_SKIP_MENU', '跳过主菜单直达存档 A/B/C 选择', '只看变量在不在，写 =0 依然算开启'],
              ['SM64DS_SKIP_INTRO', '选完存档后跳过开场过场动画', '原作过场本来就在选档之后播放'],
              ['安卓与 Vulkan', '主仓 #5901/#5902 与移植仓 #3 仍在提需求', '两仓目前都无官方安卓版或 Vulkan 版'],
            ],
          },
          afterParagraphs: [
            'port/README.md 里还有个反直觉的小细节：SM64DS_SKIP_MENU 和 SM64DS_SKIP_INTRO 是“存在即开启”，代码不读取值，写成 SM64DS_SKIP_MENU=0 效果反而是开着的，得取消这个环境变量才会关闭。文档也坦白说明跳过菜单后会撞上两个已知的 ov007 未匹配分支陷阱。',
          ],
        },
        {
          id: 'issue-821',
          heading: '4. 拆解争议最大的 Issue #821：到底还算不算“fakematch”',
          paragraphs: [
            '逛反编译圈大概都听说过 2026-07-29 开的 Issue #821，标题很冲：“This is 100% fakematch”。批评确实戳中了要害：原作明明是 C++（比如带 _ZN9ActorBasenwEj 这种名字修饰），可早期树里大量文件用纯 C 手写修饰名、凑函数签名和强转寄存器去骗字节匹配。这个单子 8 月关过一次，10 月 13 日被重开，直到今天仍然挂着。',
            '与其听口水仗，不如直接看一位协作者在 2026-12-25 针对同一提交（85970929f6）跑出来的正则趋势表。五周合入 228 个 PR 后，账面有进步也有反弹：',
          ],
          table: {
            headers: ['Issue #821 正则统计项', '2026-10-31', '2026-11-20', '2026-12-25'],
            rows: [
              ['按地址命名的函数（func_…）', '3,604', '2,056', '344'],
              ['按地址命名的数据（data_…）', '14,210', '13,170', '12,120（61%）'],
              ['(void *) 强转', '2,253', '1,385', '665'],
              ['volatile 全部用法', '2,543', '455', '257'],
              ['优化器 pragma', '471', '56', '48'],
              ['src/ 里的 extern "C"', '4,313', '1,870', '1,867（停滞）'],
              ['src/ 里的 .c 文件数', '873', '2,155', '483'],
              ['#pragma cplusplus off 文件数', '2', '0', '8（反弹上升）'],
              ['src/unnamed/ 文件数', '819', '575', '95'],
            ],
          },
          afterParagraphs: [
            '这份审计写得挺实诚：Vector3 已经继承自 SDK 的 VecFx32，矩阵类型也对齐了 MtxFx43/MtxFx33，206 处调用点的 volatile 收敛进了头文件里的三个 MI_CpuFill 函数体。但另一面，1,867 处 extern "C" 和 433 处 64 位强转自 11 月起基本没动，61% 的数据符号还顶着地址名，反而多出 8 个用 #pragma cplusplus off 定义全局变量的 C++ 文件。作者自己总结得很到位：#821 那个标题比 10 月份收敛多了，但还不到彻底证伪的时候。',
          ],
        },
        {
          id: 'assets-issue-5730',
          heading: '5. 内嵌资源数组清理（Issue #5730）在 main 上其实已启动',
          paragraphs: [
            '如果你看到 2026-11-20 开的 Issue #5730，里面提到 src/data/arm9/data_02075f14.c（49,684 字节的粒子资源）和 data_0208a178.c（8,192 字节字体）直接把数据写成大数组嵌进了仓库里，不符合“只存源码和工具”的声明。',
            '直接查 85970929f679 当前的 main 会发现，虽然单子还没关，但目录已经大变样：src/data/ 下现在只剩 4 个 .c 文件（原本约 1,400 个），其中 data_02075f14.c 只剩 244 字节，data_0208a178.c 只剩 141 字节，都变成了注释占位符，构建时由 tools/cartridge_resources.py 从你自己备好的卡带镜像里现读现填，退出前再恢复占位符；#5730 点名的 data_02083620.c 也不在原路径了。另外以前被 #821 拿来举证的 src/engine/fader 也已迁到 src/runtime/graphics/fader/d_fader.cpp（当前 src/ 下有 660 个 .cpp、483 个 .c）。至于 README 说明的 chaos-data 分支例外（保留未匹配函数的注释反汇编文本），仍在文档记录中。',
            '打算参与贡献的话留意一句：仓库推荐先用 tangOS Console 领任务防撞车，手动提 PR 也要跑通字节校验门禁。',
          ],
        },
      ],
      relatedHeading: '继续阅读',
      relatedLinks: [
        { href: '/zh/projects/sm64ds-decomp/', label: '查看马里奥 64 DS 反编译条目' },
        { href: '/zh/guides/recomp-vs-decomp-vs-reimplementation/', label: '重编译、反编译与重实现有什么区别' },
        { href: '/zh/guides/recomp-status/', label: '游戏重编译进度总览' },
        { href: '/zh/categories/games/', label: '浏览全部已收录游戏' },
      ],
    },
  },
};
