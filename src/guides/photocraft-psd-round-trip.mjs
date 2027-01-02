const repo = 'https://github.com/storytold/photocraft/blob/e66953414e7c5702d5167dd19dc4bcddda224ddb/';
const readme = repo + 'README.md#psd-without-compromise';
const tests = repo + 'crates/io/tests/it/corpus.rs';
const manifests = ['psd-tools', 'psd'].map(name => repo + 'xtask/' + name + '-corpus.sha256');

export const psdGuide = {
  slug: 'guides/photocraft-psd-round-trip/', category: 'apps',
  datePublished: '2027-01-02', dateModified: '2027-01-02', author: 'Jeff Xun',
  featuredProjects: ['photocraft', 'psd-tools'],
  searchTerms: 'REA Photoshop PhotoCraft PSD PSB editable text round trip 图层 文字 保存 兼容性',
  locales: {
    en: {
      link: 'PhotoCraft PSD round trips and editable text',
      title: 'PhotoCraft PSD round trip: will text stay editable?',
      h1: 'How to check a PhotoCraft PSD round trip in Photoshop',
      description: 'PhotoCraft PSD round trips can preserve the preview while leaving edits in doubt. Check text, masks and styling on a copy before handing it off.',
      eyebrow: 'File compatibility', readTime: '5 min read', tocLabel: 'On this page',
      authorLabel: 'Written by', updatedLabel: 'Updated',
      lead: 'PhotoCraft can save layered PSDs. To check whether the recipient can still edit one, ask them to change a word in the saved copy, toggle its mask and reopen it in Photoshop. A matching preview answers only the first part of the question.',
      scopeStrong: 'Source review, January 2, 2027.',
      scopeText: 'We counted entries in two published file lists at e669534. We did not run the editor or its test suite.',
      figures: { check: {
        src: '/guides/photocraft-psd-round-trip-en.svg', width: 900, height: 440,
        alt: 'A text layer reading MAY changes to JUNE on the editable path. A flattened copy still shows MAY.',
        caption: 'Try a longer month. A substitute font or a tight text box is much easier to spot when the line grows.',
      } },
      sections: [
        {
          id: 'handoff', heading: 'A one-word handoff test',
          paragraphs: ['Use a duplicate of a poster you own. Keep the original PSD and a reference image together. In PhotoCraft, save the duplicate under a fresh name. Open that save on the machine where the next edit will happen.'],
          table: { label: 'Poster handoff checks', headers: ['Check', 'Try this', 'Stop if you see'], rows: [
            ['Appearance', 'Compare the export with the reference at 100%.', 'A halo at a masked edge.'],
            ['Type', 'Change MAY to JUNE in the original type layer.', 'A flat image or a replacement font.'],
            ['Mask', 'Disable and restore the mask on that layer.', 'Missing pixels even with the mask off.'],
            ['Next save', 'Save a third copy, close it and reopen.', 'The new word survives only in the preview.'],
          ] }, figure: 'check',
          sources: [[readme, 'PhotoCraft PSD notes · e669534']],
        },
        {
          id: 'counts', heading: 'Why the README says 307 and the test says 308',
          paragraphs: [
            'At the same January 2 revision, the author reports 307 unchanged renders out of 309. The Rust test sets 308 as the minimum for a full sweep of that set. One is a reported result, the other a failure threshold. Neither tells us how many text layers you can edit in Photoshop.',
            'The test flattens a document in PhotoCraft, exports it, imports it again and compares the two renders. Comparing with the composite stored by Photoshop is a separate check. The smaller default sample also has its own threshold.',
          ],
          table: { label: 'PSD corpus counts', headers: ['Manifest at e669534', 'Our count by suffix', 'Full-sweep floor'], rows: [
            ['psd-tools', '272 PSD + 37 PSB', '308 of 309'],
            ['Mixed set', '159 PSD + 11 PSB', '169 of 170'],
          ] },
          afterParagraphs: ['We counted file paths, then compared the SHA-256 column as sets. The lists share 119 digests. Across 479 rows we found 358 distinct digests, so adding the two totals would overstate the variety of files.'],
          sources: [[tests, 'Test and thresholds'], [manifests[0], '309 paths'], [manifests[1], '170 paths']],
        },
        {
          id: 'layers', heading: 'Questions before sending a layered file',
          paragraphs: ['Keep the editable original until the recipient has made a real change. A flattened proof can travel beside it for comparison.'],
          questions: [
            ['Does “REA Photoshop” mean Adobe made PhotoCraft?', 'PhotoCraft is an independent editor. Its README describes a PSD library written from Adobe’s published specification. We found no basis there to credit REA with building the editor or to imply Adobe endorses it.'],
            ['Does PhotoCraft promise editable text?', 'The README describes editable type layers and PSD round trips. The render counts do not measure the ability to place a cursor in a particular saved layer. Try that action on the receiving computer.'],
            ['Will my PSD be byte-identical?', 'The editor rewrites resources, layers and the composite. The byte-for-byte statement in the README applies to the standalone craft-psd parser and writer on parseable corpus files, outside the editor’s document model.'],
            ['Can I check a PSB with the same procedure?', 'Yes, if the application opens your copy. Both file lists contain PSB paths. A suffix count says nothing about how the editor handles your largest canvas, so include a representative large document.'],
            ['Is a matching thumbnail enough?', 'A thumbnail can hide thin outlines and clipping errors. Compare at the intended output size and zoom in on detailed edges. Then hide the upper layer to see what remains underneath.'],
            ['How do I catch a substituted font?', 'Note the family, style, line length and line breaks in the original. Compare those on the receiving machine before making edits. A missing font can change layout even if the original preview looks right.'],
            ['What if my poster uses a smart object?', 'Make a small change to the object on a duplicate and confirm that the parent composition updates. Check the object again after saving. The presence of a rendered effect alone cannot establish that its controls survived.'],
            ['Does opening a file prove plug-in support?', 'No. PhotoCraft lists plug-in compatibility among its gaps. Ask the recipient to reopen the control used to create an essential effect and adjust one setting before accepting the handoff.'],
            ['Do 307 matching images mean two corrupt files?', 'No. A rendering discrepancy can be a visible difference without a broken file. The headline total alone cannot tell you which layer changed, why it changed or whether a file remained editable.'],
            ['Can psd-tools verify my typography?', 'Its README lists font rendering and editing text in type layers as unsupported. It can inspect the file structure. Use the receiving editor for a typography check.'],
            ['Which file should I keep if a layer changes?', 'Keep the untouched original and set the experiment aside. Record the application versions and the first step where the difference appeared. Return to the original for the next edit.'],
            ['What can I send with a bug report?', 'Use a small example you made for the report. Replace client text and images, remove private metadata and make sure the same failure still occurs. Include the expected and actual result.'],
          ],
          sources: [[repo + 'README.md', 'Project status'], ['https://github.com/psd-tools/psd-tools/blob/d9d29f726ac15047eaabb27297cada8161fe173d/README.md', 'psd-tools limitations']],
          cards: [{ id: 'photocraft', note: 'The editor that creates the saved copy.' }, { id: 'psd-tools', note: 'The Python library whose fixtures make up the larger set.' }],
        },
      ],
      relatedHeading: 'More on creative tools',
      relatedLinks: [{href: '/guides/rea-desktop-app-alternatives/', label: 'Four desktop editors compared'}, {href: '/guides/reacut-capcut-drafts/', label: 'Moving a video project'}],
    },
    'zh-CN': {
      link: 'PhotoCraft 另存 PSD 后，文字还能改吗？',
      title: 'PhotoCraft 保存 PSD 后怎么检查文字和蒙版',
      h1: 'PhotoCraft 保存 PSD 后，回到 Photoshop 还能改字吗？',
      description: 'PhotoCraft 保存 PSD 后，先拿副本改一行字、开关蒙版，再检查第二次存盘。对照两份测试清单，读懂作者提到的 307 份文件究竟测了什么。',
      eyebrow: '文件兼容性', readTime: '约 4 分钟', tocLabel: '跳到', authorLabel: '作者', updatedLabel: '更新于',
      lead: 'PhotoCraft 支持分层 PSD。要确认同事接手后还能改稿，请他在 Photoshop 里打开副本，把海报上的“五月”换成“十一月”，再关掉蒙版看一眼。两张预览图一样，交稿前的检查只过了第一关。',
      scopeStrong: '核查日期为 2027 年 1 月 2 日。',
      scopeText: '本站统计了 e669534 版本的两份样本清单，没运行编辑器，也没重跑上游测试。',
      figures: { check: {
        src: '/guides/photocraft-psd-round-trip-zh.svg', width: 900, height: 440,
        alt: '同一份海报，保留文字层的副本能把五月改成十一月，合并成图片的副本仍显示五月。',
        caption: '故意换个长一点的月份。字框太窄、缺字体、换行跑位，这一步容易看出来。',
      } },
      sections: [
        {
          id: 'handoff', heading: '交稿前，拿副本改一个词',
          paragraphs: ['找张自己做的海报，原稿留一份，再导出一张对照图。复制 PSD，用 PhotoCraft 打开并另存。接下来去真正要改稿的那台电脑上验。'],
          table: { label: '海报交接检查表', headers: ['验哪一项', '动手试一下', '碰到这些情况先停'], rows: [
            ['画面', '按原尺寸比对导出图和参考图。', '蒙版边缘多了一圈白边。'],
            ['文字', '在原文字层把五月改成十一月。', '点不进文字层，或字体被替换。'],
            ['蒙版', '关掉蒙版看底下，再打开。', '关掉后，被遮住的像素也没回来。'],
            ['再次存盘', '另存第三份，关闭后重开。', '缩略图上月份改了，打开却没改。'],
          ] }, figure: 'check', sources: [[readme, 'PhotoCraft 的 PSD 说明 · e669534']],
        },
        {
          id: 'counts', heading: '同一次提交里，为什么有 307 和 308 两个数？',
          paragraphs: ['1 月 2 日的 README 写着，309 份样本里有 307 份重新保存后画面一致。同一提交里的 Rust 测试要求，跑完整组至少要达到 308 份。前者是作者公布的成绩，后者是测试门槛。仅凭这两处，无法推算有多少文字层还能编辑。', '这项测试在 PhotoCraft 内部跑两遍渲染，中间隔着导出和重新导入。拿 Photoshop 存在文件里的合成图作参照，是同一次测试里的另一道检查。平时抽样跑的门槛也更低。'],
          table: { label: 'PSD 样本计数', headers: ['清单 · e669534', '本站按扩展名计数', '全量往返测试门槛'], rows: [
            ['psd-tools', '272 份 PSD，37 份 PSB', '309 份里至少 308 份'],
            ['混合样本', '159 份 PSD，11 份 PSB', '170 份里至少 169 份'],
          ] },
          afterParagraphs: ['还有个容易算错的地方。把两份清单的 SHA-256 摘要分别去重，有 119 个值两边都出现了。合计 479 行，只有 358 个不同的摘要。同一个文件换条路径再测一次，样本种类并没有增加。'],
          sources: [[tests, '往返测试代码'], [manifests[0], '309 行清单'], [manifests[1], '170 行清单']],
        },
        {
          id: 'layers', heading: '接稿人还会问什么？',
          paragraphs: ['只要后面还有一轮修改，就留好分层原稿。可以随稿附一张平面效果图，让接手的人有个参照。'],
          questions: [
            ['搜“REA Photoshop”找到的 PhotoCraft 是谁做的？', 'PhotoCraft 是独立项目。作者说 PSD 读写库依据 Adobe 公开规范编写。现有资料不足以认定 REA 参与了开发，也看不出 Adobe 给它背过书。'],
            ['作者说支持改字，为什么还要试？', 'README 写明文字层可编辑，也提到了 PSD 往返保存。渲染对比测不到收件人能否把光标插到某个字旁边。让他在副本里改个词，比对着两张截图猜靠谱。'],
            ['能保证文件每个字节都一样吗？', '编辑器会重写图层记录、图像资源和合成图。作者提到的逐字节一致有个前提，只用独立的 craft-psd 库读写它能解析的样本，不经过编辑器的文档模型。'],
            ['大图用的 PSB 也能这样验吗？', '能打开副本就可以按上面的步骤试。两份清单里都有 PSB，光看后缀却不知道能否应付你的大画布。挑尺寸接近正式交付的文件。'],
            ['缩略图看不出问题就可以了吗？', '小图容易把细描边和剪切边缘的问题藏掉。先按交付尺寸看全图，再放大看边缘。关掉上面一层，看看底下还能露出多少。'],
            ['怎么发现字体被替换？', '在原稿记下字体、字重和换行位置。收件人在动手改字前先比一遍。另一台电脑缺字库时，原来的预览看着没事，文字一改就可能换行。'],
            ['智能对象怎么验？', '在副本里改一下对象里的内容，看外层画面是否跟着变。存盘重开，再试一次。画面上还有阴影，只能说明阴影看得见。'],
            ['能打开 PSD 就能用原来的插件吗？', 'PhotoCraft 仍把插件兼容性列为短板。哪种效果靠插件做的，就请接稿人把对应面板打开，改动一个参数再验收。'],
            ['307 份一致，另外两份就是坏文件？', '这个结论下得太早。图像有差异，文件也可能照常打开。汇总数字没告诉我们差异出在哪一层，更没说明能否继续编辑。'],
            ['能让 psd-tools 帮我检查排版吗？', '它可以读文件结构。项目文档把字体渲染和修改文字层内容列在未支持项里，排版还得回到接稿人用的编辑器检查。'],
            ['图层变了，该留下哪份文件？', '保住没动过的原稿，把试验副本单独放。记下两边的软件版本和第一次出差异的动作。下一轮改稿从原稿开始。'],
            ['报错时要把客户原稿发出去吗？', '自己做一份能触发问题的小样。换掉客户的图文，清理元数据，再确认能复现。说明原本想看到什么、实际多了或少了什么就够了。'],
          ],
          sources: [[repo + 'README.md', '项目进度说明'], ['https://github.com/psd-tools/psd-tools/blob/d9d29f726ac15047eaabb27297cada8161fe173d/README.md', 'psd-tools 的限制']],
          cards: [{ id: 'photocraft', note: '负责打开和另存副本的编辑器。' }, { id: 'psd-tools', note: '提供较大一组测试样本的 Python 库。' }],
        },
      ],
      relatedHeading: '其他创作软件',
      relatedLinks: [{ href: '/zh/guides/rea-desktop-app-alternatives/', label: '四款桌面软件的能力边界' }, { href: '/zh/guides/reacut-capcut-drafts/', label: '迁移视频剪辑工程' }],
    },
  },
};
