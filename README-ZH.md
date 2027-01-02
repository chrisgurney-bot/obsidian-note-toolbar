![Note Toolbar Obsidian Plugin](./docs/images/readme_banner.png)

[![GitHub Release](https://img.shields.io/github/v/release/chrisgurney/obsidian-note-toolbar?sort=semver)](https://github.com/chrisgurney/obsidian-note-toolbar/releases/latest) [![GitHub Release](https://img.shields.io/github/v/release/chrisgurney/obsidian-note-toolbar?include_prereleases&label=latest)](https://github.com/chrisgurney/obsidian-note-toolbar/releases) [![Obsidian Downloads](https://img.shields.io/badge/dynamic/json?logo=obsidian&color=%23483699&label=downloads&query=%24%5B%22note-toolbar%22%5D.downloads&url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json)](https://obsidian.md/plugins?id=note-toolbar) [![License](https://img.shields.io/badge/license-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0.en.html) [!["Buy Me A Coffee"](https://img.shields.io/badge/-buy_me_a%C2%A0coffee-gray?logo=buy-me-a-coffee)](https://www.buymeacoffee.com/cheznine)

**[English](./README.md) | [中文文档](./README-ZH.md) | [日本語](./README-JA.md)**

这款为 [Obsidian](https://obsidian.md) 设计的 Note Toolbar 插件，让你可以为笔记创建上下文感知的工具栏。可以根据笔记、文件夹或属性显示不同的工具栏，工具项可链接到命令、文件和文件夹、网站/URI、菜单和脚本（Dataview、Templater 和 JavaScript）。工具栏可以显示在笔记内部，也可以显示在 Obsidian 界面的其他位置，桌面端和移动端均可使用。

只想把常用命令放在 Obsidian 的底部栏或编辑器工具栏里？Obsidian 内置的自定义功能已经可以做到。Note Toolbar 适用于随笔记变化的操作。[了解 Note Toolbar 有何不同](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/What-makes-Note-Toolbar-different-from-other-plugins%3F)。

> 最新动态？查看 [发布说明](https://github.com/chrisgurney/obsidian-note-toolbar/releases)
> 
> 未来计划？查看 [路线图](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Roadmap)

**快速跳转：**

- [功能](#功能)
- [为什么选择 Note Toolbar](#note-toolbar-有何不同)
- [安装](#安装)
- [快速入门 🚀](#快速入门-)
- [示例库](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Gallery)
- [用户指南](https://github.com/chrisgurney/obsidian-note-toolbar/wiki)

# 截图

*属性区域下方的每日笔记工具栏。滚动时工具栏可固定在顶部：*

<img width="600" src="./docs/images/note_toolbar_demo.gif" title="属性区域下方的每日笔记工具栏，滚动时固定在顶部"/>

*选中文本时显示工具栏：*

<img width="600" src="./docs/images/demo_text_toolbar.gif" title="选中文本时显示工具栏"/>

*用标注（callout）在笔记内的任意位置放置工具栏：*

<img width="600" src="./docs/images/callout_examples_nomarkup.png" title="用标注放置在笔记内的工具栏"/>

*从标签栏打开当前笔记的工具栏：*

<img width="600" src="./docs/images/demo_pos_tabbar.png" title="从标签栏打开当前笔记的工具栏"/>

# 功能

_🏆 荣获 2024 年度 Obsidian 新星插件（亚军）_

- [创建工具栏](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Creating-toolbars)：包含命令、文件/文件夹、URI/URL、菜单和[脚本](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Executing-scripts)（Dataview、JS Engine、Templater 及原生的 JavaScript 支持）
  - 内置 [130+ 项工具预设库](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Gallery)，点击即可添加使用
- [定制显示的工具栏](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Defining-where-to-show-toolbars)：可基于文件夹或笔记属性来选择显示的工具栏
  - [工具栏的位置](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Positioning-toolbars)：可显示在属性下方、笔记顶部/底部，或浮动按钮
  - 支持在 _新标签页_ 添加工具栏
  - 移动端还可通过下方导航栏随时访问
  - 支持自定义显示 Obsidian 原生图标和工具名称（含 Emoji）
  - 为每个项目添加工具提示（Tooltip）
  - 可针对移动端/桌面端单独配置显示
  - 可选择只图标/工具名称，或同时显示
- 使用 [变量](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Variables) 或脚本表达式来动态生成笔记标题/属性/工具名称，或是工具提示和 URI
- [笔记工具栏标注](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Note-Toolbar-Callouts)：支持在笔记内的任意位置创建工具栏
- [共享工具栏](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Sharing-toolbars)：通过链接或 [标注](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Creating-callouts-from-toolbars) 快速分享
- [自定义样式](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Styling-toolbars)：边框、滚动置顶、自动隐藏、换行控制、按钮/标签样式、对齐方式
  - 移动端支持独立样式设置
  - 自定义浮动按钮/导航栏的图标
  - 支持使用 [Style Settings 插件](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Style-Settings-plugin-support) 进行深度定制
- [命令集成](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Commands)：可通过 Obsidian 命令来打开工具栏，或调用某个工具，同时，提供了切换笔记属性的显示、[快速工具](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Quick-Tools) 等内置命令
- [Note Toolbar URIs](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Note-Toolbar-URIs)：可通过打开 URI 来让 Obsidian 执行命令/聚焦文件夹/打开菜单等
- [键盘控制](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Accessibility) 通过 _Note Toolbar: Focus_ 命令，可用键盘和工具栏进行交互
- 右键菜单：切换工具栏/快速修改位置/样式等配置
- [Note Toolbar API](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Note-Toolbar-API)：提供插件 API，可支持增强的提示和交互界面



# Note Toolbar 有何不同

在手机上，Obsidian 允许你用常用命令自定义底部栏和编辑器工具栏。这些工具栏可以根据光标位置变化，但不能根据你所在的笔记变化，而且只能运行命令。Note Toolbar 适用于随笔记变化的操作，移动端和桌面端均可使用：

- 根据文件名、路径、属性等，为不同笔记显示不同工具栏。每日笔记、项目笔记和会议笔记可以各自拥有不同的操作。
- 不只是命令，还可链接到文件、文件夹、网站/URI、菜单和脚本。使用变量代入笔记的标题或属性，工具项也可以随笔记变化。
- 用标注将工具栏放在笔记内部、属性区域下方，或 Obsidian 界面的其他位置。
- 将 Note Toolbar 命令添加到 Obsidian 的功能区（ribbon）、底部栏或编辑器工具栏，即可打开当前笔记的操作。

在用户指南中[了解 Note Toolbar 与其他插件有何不同](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/What-makes-Note-Toolbar-different-from-other-plugins%3F)。

# 多语言支持 🌐

支持以下语言：

| 语言名称       | 本地名称       | 贡献者                     |
|----------------|----------------|----------------------------|
| Chinese (Simplified)       | 简体中文       | [@Moyf](https://github.com/Moyf) |
| German           | Deutsch        | [@hartimd](https://github.com/hartimd) |
| Ukrainian       | Український    | [@Laktiv](https://github.com/laktiv) |

[协助添加更多翻译](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Help-translate-Note-Toolbar-%F0%9F%8C%90)

# 安装

[点击此处](https://obsidian.md/plugins?id=note-toolbar) 或：

1. 打开 Obsidian 设置 → 社区插件
2. 搜索 "Note Toolbar"
3. 安装并启用插件


<details>
<summary>通过 BRAT 安装测试版</summary>
<br/>
使用 <a href="https://github.com/TfTHacker/obsidian42-brat">BRAT</a> 参与测试：<br/>
我非常欢大家提供 Beta 版本的 <a href="https://github.com/chrisgurney/obsidian-note-toolbar/discussions">任何反馈</a> 或 <a href="https://github.com/chrisgurney/obsidian-note-toolbar/issues">发现的问题</a> ！
<br/>
<em>注意：建议提前备份 <code>data.json</code> 文件，或在测试库使用 Beta 版本</em><br/>
<br/>
<blockquote>
  <ol>
    <li>安装 BRAT 插件：
      <ul>
        <li>设置 → 社区插件 → 禁用安全模式</li>
        <li>搜索安装 "Obsidian 42 - BRAT"</li>
      </ul></li>
    <li>BRAT 设置 → 添加测试插件仓库：<code>chrisgurney/obsidian-note-toolbar</code></li>
    <li>启用插件并重启 Obsidian</li>
    <li>在笔记工具栏的设置内，确认顶部的版本号</li>
  </ol>
</blockquote>
</details>

# 快速入门 🚀

在启用插件后，打开 NoteToolbar 的插件设置：

1. 创建一个新的工具栏
2. 为工具栏命名，并添加一个新项目（或从[示例库](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Gallery)中添加示例项目）
3. 在笔记中添加 `notetoolbar` 属性，并填写工具栏名称

✨ 如果你不想使用属性来显示工具栏，可以添加一条规则，让它在某个文件夹（例如存放每日笔记的文件夹）中显示。

# 示例
![每日笔记工具栏示例](./docs/images/example_toolbar_daily_notes.png)

📖 [完整用户指南](https://github.com/chrisgurney/obsidian-note-toolbar/wiki) | [案例分享](https://github.com/chrisgurney/obsidian-note-toolbar/discussions/categories/show-and-tell)

# 示例库
在示例库（Gallery）内，你可以 [探索 130+ 个预设工具](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Gallery)

![图库截图](./docs/images/gallery.png)

# 用户指南

📖 在 [详细指南](https://github.com/chrisgurney/obsidian-note-toolbar/wiki) 中查看更进一步的指引，使用技巧等进阶内容。

配置截图：

![设置界面示例](./docs/images/settings.png)

![工具栏配置示例](./docs/images/settings_edit_toolbar_example.png)

# 许可协议

Note Toolbar 采用 GPL 3.0 协议，详见 [LICENSE](https://github.com/chrisgurney/obsidian-note-toolbar/blob/master/LICENSE)

# 致谢 🙏

特别感谢以下项目和社区的支持：

- Obsidian 的[示例工具](https://github.com/obsidianmd/obsidian-sample-plugin)、[开发文档](https://docs.obsidian.md/) 和 [这个播放列表](https://www.youtube.com/playlist?list=PLIDCb22ZUTBnMCbJa-st4PD5T3Olep078).
- [Templater](https://github.com/SilentVoid13/Templater) 插件提供的代码参考，尤其是设置部分
- [Periodic Notes](https://github.com/liamcain/obsidian-periodic-notes/) 插件提供的代码参考，以及这个插件很好地满足了我自己的需求……并且感谢 liam.cain 的帮助！
- [BRAT](https://github.com/TfTHacker/obsidian42-brat) 提供了 Beta 测试本插件的途径
- 所有 [Obsidian Discord](https://discord.gg/obsidianmd) #plugin-dev 频道的成员！感谢他们的时间和文档，包括但不限于： claremacrae, dovos, lemons_dev, liam.cain, joethei, sailKite, SkepticMystic

# 贡献 🧑‍💻

欢迎 [提出建议](https://github.com/chrisgurney/obsidian-note-toolbar/discussions) 或提交 PR

[参与翻译](https://github.com/chrisgurney/obsidian-note-toolbar/wiki/Help-translate-Note-Toolbar-%F0%9F%8C%90)

# 支持 🛟

📖 [问题排查指南](https://github.com/chrisgurney/obsidian-note-toolbar/Troubleshooting)

[提交问题](https://github.com/chrisgurney/obsidian-note-toolbar/issues) | [功能建议](https://github.com/chrisgurney/obsidian-note-toolbar/discussions/categories/ideas)

如果您认为这个插件有所帮助，并且愿意支持我的开发，可以考虑捐赠（非常感谢！）：
<a href="https://www.buymeacoffee.com/cheznine"><img src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=cheznine&button_colour=fe9b27&font_colour=000000&font_family=Lato&outline_colour=000000&coffee_colour=FFDD00" /></a>
