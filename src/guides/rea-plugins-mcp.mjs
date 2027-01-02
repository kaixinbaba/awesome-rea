const upstream = 'https://github.com/morluto/rea/blob/ec47190da03da0f7022cb23c2f8bcf3c95c120a9/';
const plugin = 'https://github.com/juan-viox/rea-jev/blob/8ab811173178f8b8f9f65639162863edbdbf81fa/';
const bridge = 'https://github.com/Ersith/dsh-mcp-rea/blob/1751d40bf9d37c33f9737ba277293b774f738a31/';
const formula = 'https://github.com/moonfruit/homebrew-tap/blob/21b72d0a018d9f27f3fb80f4c6211ce4d26c0429/Formula/rea-agents.rb';
const audio = 'https://www.reaper.fm/reaplugs/';
const npm = 'https://registry.npmjs.org/rea-agents/7.2.0';

export const pluginsGuide = {
  slug: 'guides/rea-plugins-mcp/', category: 'integrations',
  datePublished: '2027-01-02', dateModified: '2027-01-02', author: 'Jeff Xun',
  featuredProjects: ['rea', 'rea-jev', 'dsh-mcp-rea', 'homebrew-rea-agents'],
  searchTerms: 'REA plugins rea-agents Claude Code MCP rea-jev DSH Homebrew 官方 插件 社区 桥接 包名',
  locales: {
    en: {
      link: 'REA plugins, MCP bridges and package names',
      title: 'REA plugins: Claude Code, MCP and rea-agents compared',
      h1: 'REA plugins for Claude Code and MCP: who maintains what?',
      description: 'REA plugins come from different maintainers. Compare rea-jev, rea-agents, a DSH bridge and a Homebrew formula using four pinned project files.',
      eyebrow: 'Package ownership', readTime: '4 min read', tocLabel: 'Find a name',
      authorLabel: 'Written by', updatedLabel: 'Updated',
      lead: 'As of January 2, 2027, rea-jev is a third-party Claude Code plugin from juan-viox. The upstream Reverse Engineer Anything project lives at morluto/rea and names its package rea-agents. For audio effects, follow the separate REAPER ReaPlugs link below.',
      scopeStrong: 'Four components compared.',
      scopeText: 'We compared the names in two package manifests, a plugin manifest and a Homebrew formula. We cross-checked the READMEs and registry. We did not install these packages or audit their behavior.',
      figures: { owners: {
        src: '/guides/rea-plugins-mcp-en.svg', width: 900, height: 440,
        alt: 'morluto owns the upstream repository. juan-viox publishes a plugin, Ersith maintains a bridge and moonfruit maintains a formula.',
        caption: 'Follow the owner on the left when reporting a problem with the artifact on the right. Each row has its own release history.',
      } },
      sections: [
        {
          id: 'names', heading: 'Four names that turn up in the same search',
          paragraphs: ['Start with the file that names the component. Only one of these four files belongs to the upstream repository. MCP stands for Model Context Protocol and describes how components communicate.'],
          table: { label: 'Repository owners', headers:['Name you see', 'Repository owner', 'What the file describes'], rows:[
            ['rea-agents', 'morluto', 'Upstream package and MCP name io.github.morluto/rea'],
            ['rea-jev', 'juan-viox', 'Claude Code plugin, version 0.4.0'],
            ['@local/mcp-rea', 'Ersith', 'Private DSH bridge package, version 0.1.2'],
            ['ReaAgents', 'moonfruit', 'Homebrew formula pointing to rea-agents 7.2.0'],
          ]},
          sources: [[upstream+'package.json', 'Upstream manifest'], [plugin+'.claude-plugin/plugin.json', 'Plugin manifest'], [bridge+'package.json', 'DSH manifest'], [formula, 'Formula'], [audio,'REAPER audio effects']],
          figure: 'owners',
        },
        {
          id: 'versions', heading: 'Why two version numbers can both be right',
          paragraphs: ['The December 30 repository snapshot ec47190 says 7.1.0. The January 2 Homebrew formula at 21b72d0 points to a tarball named rea-agents-7.2.0.tgz. The registry entry for 7.2.0 names morluto/rea as its repository.', 'These are observations of different files on different dates. A report that just says “REA 0.4.0” loses the most useful clue. In this set, 0.4.0 belongs to the Claude Code plugin. Include the owner, component name and version together.'],
          sources: [[upstream+'package.json','Dec 30 project file'],[formula,'Jan 2 package recipe'],[npm,'Registry metadata for 7.2.0']],
          cards: [
            {id:'rea',note:'Start here for the upstream project and its own documentation.'},
            {id:'rea-jev',note:'A separate maintainer owns this Claude Code extension.'},
            {id:'dsh-mcp-rea',note:'A bridge packaged locally for a host such as DSH.'},
            {id:'homebrew-rea-agents',note:'A community packaging recipe with its own revision history.'},
          ],
        },
        {
          id:'ownership', heading:'Questions about authorship and privacy',
          paragraphs:['When comparing two similarly named projects, check the repository address before relying on a logo, screenshot or version badge.'],
          questions:[
            ['Is rea-jev an official REA plugin?', 'The plugin manifest lists Juan Alvarado and points to juan-viox/rea-jev. Upstream REA uses morluto/rea. We classify rea-jev as a third-party integration based on those separate source records.'],
            ['Does the name rea-agents refer to the plugin?', 'It is the package name in the upstream package.json. The plugin has its own manifest and release number. When a report mentions both, record each version alongside its full name.'],
            ['What does io.github.morluto/rea identify?', 'It is the mcpName field in the upstream manifest. The same file names the package rea-agents. These are two identifiers for different contexts within the same project.'],
            ['Is every MCP integration published by the upstream team?', 'MCP is a protocol label. The DSH bridge in this comparison belongs to Ersith and the plugin belongs to juan-viox. A shared protocol gives no evidence of shared ownership.'],
            ['Why is the DSH package called @local/mcp-rea?', 'The bridge README describes that name as a convention for a local bundle. Its manifest explicitly marks the package private. The repository can be public while the package is kept out of the public npm registry.'],
            ['Does private mean the bridge keeps all data local?', 'Here private describes package publication. It says nothing about the host’s data handling. Review the host, model provider and any connected services separately before sharing sensitive material.'],
            ['Does rea-jev send text to a model service?', 'The plugin’s README describes sending selected excerpts, including portions of prompts and results, to Jev. It also describes redaction. Treat that disclosure as a reason to check your data policy before using it with private work.'],
            ['Is moonfruit the author of REA?', 'Moonfruit maintains the Homebrew tap in this comparison. The formula directs readers to morluto/rea as its homepage. Maintaining a packaging recipe is a different responsibility from maintaining the upstream program.'],
            ['Which number belongs in a packaging report?', 'Record the version named by the recipe and its revision. Include the package name as well. A version copied from a plugin screenshot can send a maintainer looking in the wrong repository.'],
            ['What does a shared MIT label tell me?', 'It identifies a license stated for a particular component. It does not prove a common author or cover every external service. Check the license at the revision you plan to reference.'],
            ['Where should I report an incorrect plugin description?', 'For the plugin’s own description, start with the repository named in its manifest. If the mistake appears only in this directory, use the correction link on the relevant project page and include a public source.'],
            ['Can I cite a directory card as the current version?', 'Use a dated manifest for the version. A directory card carries the date of its own review and can be older than the upstream release. Save the exact file URL so someone else can reproduce the comparison.'],
          ],
          sources: [[plugin+'README.md', 'Jev data handling'],[bridge+'README.md','DSH naming note'],[upstream+'README.md','Upstream documentation']],
        },
      ],
      relatedHeading:'More ways to check a claim',
      relatedLinks:[{href:'/method/',label:'How we verify project claims'},{href:'/guides/rea-desktop-app-alternatives/',label:'REA and independent desktop apps'}],
    },
    'zh-CN': {
      link: 'REA 插件、MCP 桥和上游包的区别',
      title: 'REA 插件归谁维护？核对 MCP 和上游包名',
      h1: 'REA 插件这么多，Claude Code 里的 rea-jev 是官方的吗？',
      description: 'REA 插件 rea-jev 由第三方维护。对照四份文件，区分上游包、Claude Code 插件、DSH 桥和 Homebrew 配方的作者与版本。',
      eyebrow: '项目归属', readTime: '约 4 分钟', tocLabel: '按名称查', authorLabel: '作者', updatedLabel: '更新于',
      lead: '截至 2027 年 1 月 2 日，Claude Code 里的 rea-jev 是 juan-viox 维护的第三方插件。Reverse Engineer Anything 的上游仓库是 morluto/rea，包名叫 rea-agents。找音频效果器的读者可以直接看下表后的 REAPER ReaPlugs 链接。',
      scopeStrong: '对照了四个组件。',
      scopeText: '包括两份软件包清单、一份插件清单和一份 Homebrew 配方。另查了项目说明和发布记录，未安装或审计这些软件。',
      figures: { owners: {
        src: '/guides/rea-plugins-mcp-zh.svg', width: 900, height: 440,
        alt: 'morluto 维护上游，juan-viox 维护插件，Ersith 维护桥接项目，moonfruit 维护打包配方。',
        caption: '手里出了问题的是右边哪一项，就从左边对应的仓库查起。四处的版本号各自更新。',
      } },
      sections: [
        {
          id:'names', heading:'四个名字，先找各自的出处',
          paragraphs:['四份文件里，只有一份在上游仓库。MCP 是模型上下文协议的简称，说的是组件怎么通信。想确认归属，还要看放清单的仓库。'],
          table: { label: '仓库与维护者对照表', headers:['看到的名字','仓库归属','文件里写了什么'],rows:[
            ['rea-agents','morluto','上游包，MCP 名为 io.github.morluto/rea'],
            ['rea-jev','juan-viox','Claude Code 插件，版本 0.4.0'],
            ['@local/mcp-rea','Ersith','DSH 本地桥接包，版本 0.1.2，标为私有'],
            ['ReaAgents','moonfruit','Homebrew 配方，指向 rea-agents 7.2.0'],
          ]},
          sources:[[upstream+'package.json','上游包清单'],[plugin+'.claude-plugin/plugin.json','插件清单'],[bridge+'package.json','DSH 包清单'],[formula,'打包配方'],[audio,'REAPER 音频效果器']],
          figure:'owners',
        },
        {
          id:'versions', heading:'一个写 7.1.0，一个写 7.2.0，谁写错了？',
          paragraphs:['12 月 30 日的上游提交 ec47190 写着 7.1.0。1 月 2 日再看 Homebrew 配方 21b72d0，文件名已经是 rea-agents-7.2.0.tgz。查 7.2.0 的发布记录，仓库地址仍指向 morluto/rea。', '这两处日期不同，单凭版本差下不了结论。再看“我的 REA 是 0.4.0”这句话，在本次核对的四份文件里，0.4.0 对应的是 Claude Code 插件。报问题时，把仓库作者、组件名和版本放在同一行，维护者就知道该查哪里了。'],
          sources:[[upstream+'package.json','12 月 30 日上游文件'],[formula,'1 月 2 日配方'],[npm,'7.2.0 发布记录']],
          cards:[
            {id:'rea',note:'找上游项目说明，从这里进去。'},
            {id:'rea-jev',note:'Claude Code 的社区插件，版本单独更新。'},
            {id:'dsh-mcp-rea',note:'给 DSH 等宿主使用的本地桥接包。'},
            {id:'homebrew-rea-agents',note:'社区维护的安装配方，有自己的修改历史。'},
          ],
        },
        {
          id:'ownership', heading:'核对作者、版本和数据去向',
          paragraphs:['拿到一张截图，先找仓库全名。图标一样、名字里都带 REA，都不能证明是同一拨人在维护。'],
          questions:[
            ['rea-jev 是 REA 官方插件吗？','这款插件的清单写着作者 Juan Alvarado，仓库是 juan-viox/rea-jev。对照上游 morluto/rea，本站将它归在第三方集成。'],
            ['rea-agents 是不是插件的另一个名字？','上游的 package.json 把软件包命名为 rea-agents。插件有自己的清单和发行版本。同一份报告里出现两者时，记得把版本分别写在各自名字旁边。'],
            ['io.github.morluto/rea 又是什么？','这是上游清单的 mcpName 字段。同一份文件里的包名仍是 rea-agents。两种场合用的标识不同，出处相同。'],
            ['带 MCP 的项目都是上游发的吗？','MCP 指通信协议。表里的 DSH 桥归 Ersith 维护，插件则在 juan-viox 名下。看协议名认不出作者。'],
            ['为什么 DSH 桥的包名带 @local？','项目说明把它解释为本地打包的命名习惯。包清单还明确标了 private。仓库可以公开，包却不在公共 npm 仓库发布。'],
            ['标了 private，数据就只留在本机吗？','这里的 private 管的是包能否公开发布。至于数据送去了哪里，得分别查宿主、所用模型和接入服务的说明，再决定能否放入敏感材料。'],
            ['rea-jev 会把文字交给外部服务吗？','插件文档写到了向 Jev 发送节选，可能包括部分提示和结果，也列出了脱敏措施。手里是未公开的项目，先确认所在团队是否允许这些内容离开本机。'],
            ['moonfruit 是 REA 的作者吗？','本次核对的是 moonfruit 维护的 Homebrew 软件源。配方把项目主页指向 morluto/rea。遇到打包和上游程序两类问题，找的人也不同。'],
            ['反馈打包问题要填哪个版本？','写清配方所指的软件包版本，再附上配方自己的提交号和包名。把插件截图里的版本抄过去，维护者可能连对应的发行包都找不到。'],
            ['都标 MIT，能说明是同一家吗？','MIT 是对应组件声明的许可。相同的许可说明不了作者关系，也不涵盖所有外部服务。引用前打开相应提交里的许可文件核对。'],
            ['插件介绍写错了，应该找谁？','如果错在插件自己的介绍，从清单列出的仓库找维护者。只有本站条目写错时，点项目页上的纠错入口，附上可以公开核对的出处。'],
            ['写文章能直接抄目录卡片里的版本号吗？','引用具体版本时，优先给带日期的清单。目录卡片标的是本站上一次核对条目的时间，可能早于新版本发布。保留文件的固定链接，读者才能看到同一份记录。'],
          ],
          sources:[[plugin+'README.md','Jev 数据说明'],[bridge+'README.md','DSH 包名说明'],[upstream+'README.md','上游项目文档']],
        },
      ],
      relatedHeading:'继续核对来源',
      relatedLinks:[{href:'/zh/method/',label:'本站如何核对项目声明'},{href:'/zh/guides/rea-desktop-app-alternatives/',label:'REA 和独立桌面软件的关系'}],
    },
  },
};
