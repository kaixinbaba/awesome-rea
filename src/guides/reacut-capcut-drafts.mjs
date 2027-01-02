const repo = 'https://github.com/Xiangyu-CAS/ReaCut/';
const rev = repo + 'blob/6efefab2565b98c0ae122bc667257b3aa46e4896/';
const guide = rev + 'docs/USER_GUIDE.md';
const matrix = rev + 'docs/FEATURE_MATRIX.md';
const mac = repo + 'releases/tag/v0.9.0';
const win = repo + 'releases/tag/v0.9.1';

export const draftsGuide = {
  slug: 'guides/reacut-capcut-drafts/', category: 'apps',
  datePublished: '2027-01-02', dateModified: '2027-01-02', author: 'Jeff Xun',
  featuredProjects: ['reacut'],
  searchTerms: 'REA CapCut Jianying ReaCut draft project folder missing media 剪映 草稿 映刻 收集项目素材 重新链接',
  locales: {
    en: {
      link: 'ReaCut, CapCut drafts and missing media',
      title: 'ReaCut and CapCut drafts: what moves with a project?',
      h1: 'ReaCut and CapCut drafts: can you move the whole edit?',
      description: 'ReaCut and CapCut drafts have different limits. Check Jianying import, collect video and audio, and find missing media before moving an edit.',
      eyebrow: 'Video project handoff', readTime: '5 min read', tocLabel: 'Jump to a check',
      authorLabel: 'Written by', updatedLabel: 'Updated',
      lead: 'A .reacut file alone leaves your video, images and audio behind. Move the collected project folder. If you are starting with an international CapCut 9.8.0 draft, pause first. ReaCut lists that import as unverified.',
      scopeStrong: 'Checked January 2, 2027.',
      scopeText: 'We read the two preview release lists and the December 1 source documentation at 6efefab. We did not install the previews. A feature in the source guide may be missing from your build.',
      figures: { pack: {
        src: '/guides/reacut-capcut-drafts-en.svg', width: 900, height: 440,
        alt: 'A collected folder contains the project, a media folder for video, images and sound, and an initial manifest. System fonts stay outside.',
        caption: 'Copy the enclosing folder. Opening the project on the original computer may conceal missing files because the old paths still work.',
      } },
      sections: [
        {
          id: 'input', heading: 'Which file do you have?',
          paragraphs: ['Check the app that created the draft. In six consecutive rows of the feature matrix covering import and conversion, we counted five marked limited and one unverified. The unverified row is international CapCut 9.8.0.'],
          table: { label: 'Draft compatibility by format', headers: ['Starting point', 'What the docs establish', 'First check'], rows: [
            ['CapCut 9.8.0', 'Import and visual fidelity remain unverified.', 'Keep the original project and export a reference.'],
            ['Jianying desktop', 'Limited conversion into a new project.', 'Use your own copy and inspect a cut with text.'],
            ['Ordinary .reacut', 'The edit refers to media by path.', 'Confirm the source files are online.'],
            ['Collected folder', 'Media travels with the edit.', 'Open the enclosed project at the destination.'],
          ] },
          sources: [[matrix + '#L49-L54', 'Six import rows'], [guide, 'Desktop user guide']],
        },
        {
          id: 'move', heading: 'Move a ten-second test first',
          paragraphs: ['Pick a stretch with a cut, a still image and a spoken word under a caption. In the desktop app, use the File menu to collect project media (收集项目素材). Copy the new folder as a unit and open the .reacut inside it on the receiving computer.', 'Play across the cut. Listen for the word, compare the caption position and export that stretch. If the image disappears, relink its source. If the line breaks change, check the destination fonts before retyping the caption.'],
          figure: 'pack', sources: [[guide + '#L59-L71', 'Import, save and collection notes']],
        },
        {
          id: 'versions', heading: 'Two preview builds and one source tree',
          paragraphs: ['The v0.9.0 release lists an Apple silicon Mac disk image. The v0.9.1 release lists the Windows x64 installer, which the README describes as unsigned. The newer number does not identify a Mac download.'],
          cards: [{ id: 'reacut', note: 'Our directory entry covers v0.6.0 on October 22, before the November Windows preview. The author credits REA for research into Jianying and CapCut. ReaCut has its own project format.' }],
          sources: [[mac, 'Mac preview · Nov 25'], [win, 'Windows preview · Nov 25'], [rev + 'README.md', 'Source README · Dec 1']],
        },
        {
          id: 'checklist', heading: 'Questions to ask before deleting a working copy',
          paragraphs: ['Keep the original files and a separate backup until the receiving editor has opened, changed and exported the project.'],
          questions: [
            ['Can I send just the audio and the project file?', 'No. Ordinary ReaCut saves point to source video and still images as well as sound. Check the media folder for each kind used on the timeline. A valid project file can still refer to missing footage.'],
            ['Does collection include unused clips?', 'The user guide says collection includes media-library items even when they never appear on the timeline. Review those items before sharing the folder. Remove private outtakes from a duplicate project before collecting it.'],
            ['Do I need two copies of a clip used twice?', 'The collection step copies a shared source once according to the guide. If two edits use different files with similar names, keep both sources and compare the shots after opening the copy.'],
            ['Does manifest.json track later revisions?', 'It records the initial collection. It does not follow later changes. Check the current media folder and timeline before a second handoff, even if you kept the first manifest.'],
            ['Are fonts and preview caches collected?', 'The guide excludes system fonts and preview caches. Check whether the receiving machine has the same fonts under a suitable license. Do not depend on a cached preview to supply missing footage.'],
            ['Can a save succeed with missing media?', 'Yes. The guide says a missing file in a collected project need not stop other changes from being saved. Playback or export can still require relinking. Reopen and check the affected shot.'],
            ['Will ReaCut overwrite my Jianying draft?', 'The documented import reads a draft and saves a separate .reacut project. Write-back is unsupported. Keep the original for edits that still need to happen in Jianying.'],
            ['What if there are several timelines?', 'The desktop guide describes selecting one timeline or bringing them together into one project. Compare names and durations with your source before you start editing. The suggested active timeline may differ from the version you want.'],
            ['Which parts of a Jianying title need checking?', 'Check the font, placement, line breaks and any layered effects. The feature matrix distinguishes basic text from rich text and complex effects. Save a reference frame in the source editor for comparison.'],
            ['Can I hand over an MP4 instead?', 'An MP4 is useful for viewing and approval. It cannot stand in for an editable timeline with separate tracks. Send the collected project as well if the next person has to shorten a shot or replace a title.'],
            ['Does the Mac preview include the ChatGPT sidebar shown on GitHub?', 'The README puts that sidebar at version 0.9.1 or later. The listed Mac preview is 0.9.0. Treat the screenshot as documentation of a newer build when comparing it with the Mac download.'],
            ['Is the browser preview enough to test the move?', 'The matrix limits browser support to preview and basic interaction. Test the actual handoff in the desktop app with its file and export features. A browser preview alone cannot confirm a complete move.'],
          ],
          sources: [[guide, 'Media handling'], [matrix, 'Platform and format limits'], [rev + 'README.md#use-reacut-in-chatgpt', 'Sidebar version requirement']],
        },
      ],
      relatedHeading: 'Other handoff checks',
      relatedLinks: [{href:'/guides/photocraft-psd-round-trip/', label:'Check text in a PSD'}, {href:'/guides/rea-desktop-app-alternatives/', label:'File formats in desktop editors'}],
    },
    'zh-CN': {
      link: '剪映草稿转 ReaCut，换电脑要带哪些文件？',
      title: '剪映草稿转 ReaCut，怎样把工程和素材一起搬走',
      h1: '剪映草稿转 ReaCut 后，为什么换台电脑就丢素材？',
      description: '剪映草稿转 ReaCut 后，工程文件里不含原片。看懂收集素材、重新链接和字体检查，再分清国际版 CapCut 草稿与国内剪映的支持范围。',
      eyebrow: '视频交接', readTime: '约 4 分钟', tocLabel: '按问题查', authorLabel: '作者', updatedLabel: '更新于',
      lead: '普通 .reacut 工程记的是素材路径。换电脑时，视频、图片和音频都要带走，最省事的是把收集好的目录整包复制。手里要是国际版 CapCut 9.8.0 的草稿，先别着急搬，作者还没验证这种草稿能否正常导入。',
      scopeStrong: '2027 年 1 月 2 日核对。',
      scopeText: '本站查阅了两版安装包清单和 12 月 1 日的源码文档（6efefab），未安装软件。源码里写到的功能，手上的预览版未必都有。',
      figures: { pack: {
        src: '/guides/reacut-capcut-drafts-zh.svg', width: 900, height: 440,
        alt: '收集后的目录里有工程文件、装视频图片和声音的素材目录、首次收集清单。系统字体留在电脑上。',
        caption: '用另一台电脑打开收集目录里的工程。原电脑还能顺着旧路径找到素材，漏拷一张图也可能看不出来。',
      } },
      sections: [
        {
          id: 'input', heading: '先辨认手上的文件',
          paragraphs: ['上游功能表把草稿导入和转换分成连续六行。我们逐行数过，五行写着“有限支持”，一行写着“未验证”。未验证的那一行，说的就是国际版 CapCut 9.8.0。'],
          table: { label: '工程格式与支持范围', headers: ['手上的文件', '文档说到哪一步', '先做什么'], rows: [
            ['国际版 CapCut 9.8.0', '导入和画面还原都待核实。', '保留原工程，在原软件里导一份样片。'],
            ['国内剪映桌面草稿', '可以尝试有损导入，另存工程。', '拿自己的副本，挑一处带字幕的切点。'],
            ['普通 .reacut 文件', '靠硬盘路径找素材。', '检查原片所在的硬盘能否访问。'],
            ['收集后的文件夹', '素材随工程一起走。', '在新电脑打开文件夹里的工程。'],
          ] },
          sources: [[matrix + '#L49-L54', '六行导入记录'], [guide, '桌面版用户指南']],
        },
        {
          id: 'move', heading: '先拿十秒钟试搬一次',
          paragraphs: ['挑一段有切点、照片和对白字幕的片段。在桌面版点“文件 → 收集项目素材…”，选个新目录。把生成的文件夹整个复制过去，在另一台电脑打开里面的 .reacut。', '听一句对白，盯着切点看画面，再看字幕有没有换行。把这十秒导出来，和样片对一遍。黑了一帧，先找对应素材重新链接。字幕挤成两行，先查新电脑少没少字体，别急着重新打字。'],
          figure: 'pack', sources: [[guide + '#L59-L71', '导入、保存和收集项目素材']],
        },
        {
          id: 'versions', heading: 'Mac 和 Windows 的预览版差一位版本号',
          paragraphs: ['苹果芯片 Mac 的磁盘映像在 v0.9.0。v0.9.1 的发布清单列出 Windows x64 安装包，README 提醒该安装包未签名。找 Mac 版时只看最新版本号，很容易走错。'],
          cards: [{id:'reacut', note:'目录条目记的是 10 月 22 日的 v0.6.0，当时还没出 11 月的 Windows 预览版。作者记录了用 REA 研究剪映和 CapCut 的过程。ReaCut 有自己的工程格式。'}],
          sources: [[mac, '11 月 25 日 Mac 预览版'], [win, '11 月 25 日 Windows 预览版'], [rev + 'README.md', '12 月 1 日项目说明']],
        },
        {
          id: 'checklist', heading: '清理旧电脑之前，再核对这些细节',
          paragraphs: ['接手的人能打开、能改、能顺利导出，再考虑整理旧目录。原始素材另留备份。'],
          questions: [
            ['只发工程和音频，够不够？', '不够。工程还会按路径找视频和静态图片。对照时间线查一遍 media 目录，片头图、插画、声音和原片都要在。能打开工程，不代表每一段都能播放。'],
            ['没剪进成片的镜头也会带过去吗？', '会。用户指南说明，媒体库里没上时间线的素材也会收集。发给客户前，先在工程副本里清走不便分享的花絮，再收集一次。'],
            ['同一个镜头用了两次，要拷两份吗？', '共用同一份源文件时，收集功能只复制一份。文件名相似、实际内容不同的镜头都要留。换电脑后对照画面确认有没有串片。'],
            ['manifest.json 会随每次修改同步吗？', '它只记第一次收集时的情况。后来又换过音乐或补过镜头，交接前要对照现在的素材目录和时间线，不能只看旧清单。'],
            ['系统字体和预览缓存也在里面吗？', '两样都不在收集范围里。新电脑要有相应字体，并确认有权使用。原电脑靠缓存还能预览的镜头，也要找回原片。'],
            ['明明保存成功，怎么还是导不出来？', '包内有文件丢失时，其他修改仍然能保存。播放或导出用到缺失素材才会出问题。先重新链接，再打开受影响的片段试一次。'],
            ['导入后会覆盖剪映原稿吗？', '文档描述的是读取草稿，修改后另存为 .reacut，目前不支持写回。将来还有可能回剪映里接着改，就把原草稿和它引用的文件一起留好。'],
            ['同一工程里有多条时间线怎么办？', '桌面版可选其中一条，也可整组导入。默认推荐的是原先活动的时间线。动手剪之前，比对一下片长和名字，确认没拿到上一轮的粗剪。'],
            ['花字最容易在哪儿出问题？', '优先看字体、位置、换行和叠加效果。功能表把基础文字与富文本、复杂效果分开说明。用原软件截一帧带字的画面，交接时能省很多解释。'],
            ['客户只要看稿，能发 MP4 吗？', '看稿可以用 MP4。对方还要自己缩短镜头、换标题，就要交付能分轨编辑的工程和素材。成片可以另附一份当参照。'],
            ['为什么 Mac 版没有仓库截图里的 ChatGPT 侧栏？', 'README 写明侧栏需要 0.9.1 或更新版本。页面列出的 Mac 预览包是 0.9.0。核对版本号再找入口，别把新构建的截图当成旧版功能清单。'],
            ['浏览器里打开看过，能算验收吗？', '浏览器预览只覆盖部分交互。交接还涉及读取目录和本地导出，要用桌面客户端把这两步实际走通。'],
          ],
          sources: [[guide, '素材处理说明'], [matrix, '平台与格式限制'], [rev + 'README.md#use-reacut-in-chatgpt', '侧栏版本要求']],
        },
      ],
      relatedHeading: '交接其他创作文件',
      relatedLinks: [{href:'/zh/guides/photocraft-psd-round-trip/', label:'验一遍 PSD 里的文字层'}, {href:'/zh/guides/rea-desktop-app-alternatives/', label:'四款桌面软件支持哪些文件'}],
    },
  },
};
