# Simple主题

> 迁移自：[Simple主题](https://docs.tangly1024.com/article/notionnext-simple)
> 发布日期：2024-3-19
> 最后编辑：2026-12-26
> 原栏目：⭐ 主题参数

## 本站阅读布局（2026-12-05）

本站在 Simple 上维护一套统一阅读布局：顶部保留站名与头像，首页展示简短介绍，正文使用系统字体和有上限的阅读宽度。桌面文章目录位于侧栏，窄屏可展开「本文目录」；导航、搜索、外观切换和返回顶部均可用键盘操作，菜单支持 Escape 收起。

品牌与导航合并为一行；1024px 以下使用紧凑菜单，订阅、外观和已配置的联系入口放入展开面板。搜索框在页头下方展开，菜单和搜索不会同时打开。无脚本时直接展示导航链接。手机列表摘要最多显示三行，完整摘要仍在页面 HTML 中，标题和文章正文不截断。

`SIMPLE_POST_TITLE_ICON` 默认 `false`，仅控制列表的文章图标。设为 `true` 且全局 `POST_TITLE_ICON` 启用时恢复列表图标；文章详情仍遵循全局图标配置，不修改 Notion 内容。

首页标题使用 `SIMPLE_HOME_TITLE`，介绍仍使用 `SIMPLE_LOGO_DESCRIPTION`。默认文案为「你好，我是 Max。」和「记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。」；Notion Config 的同名启用项优先于本地值。作者姓名仍来自 `AUTHOR`。未设置有效 `SIMPLE_AUTHOR_LINK` 时显示姓名文本，避免跳到无意义的 `#`。

`/about` 复用现有的 `Page / about` Notion 页面和正文渲染路径。Simple 为该页面使用居中单栏布局，并隐藏文章封面、目录、分享和评论等文章专属内容。页面标题和简介读取该 Notion 页面已有的标题与摘要，正文仍由 Notion 维护。

首页文章列表前展示已有分类及篇数，侧栏「关于这里」使用 `SIMPLE_ABOUT_DESCRIPTION`，只说明本站内容。`SIMPLE_CATEGORY_DESCRIPTIONS` 在主题配置中以分类名称为键、说明为值，供分类页展示；没有说明的分类仍可正常浏览。修改文案前先检查启用的 Notion 同名配置是否覆盖本地默认值。

`SIMPLE_ANNOUNCEMENT_ENABLE` 默认 `false`，侧栏不显示原 Notion 公告；需要恢复时将此项设为 `true`。这不会删除或改写 Notion 公告正文。

文章顶部合并返回与分类入口，标签移到文末。「接着读一篇」保留相邻文章，并对相关推荐去重、排除当前文章和受保护或非公开记录；相关推荐最多三篇，继续使用原文章地址。分享按钮收进「分享这篇文章」，展开后选择平台；浏览器脚本不可用时提示复制页面地址。页脚提供已有 RSS 订阅及分类、标签、归档和搜索入口。

`SIMPLE_LIVE2D_ENABLE` 默认 `false`。需要恢复侧栏宠物时在 Notion Config 启用此项并设为 `true`，同时保留全局 Live2D 配置。访问量仍由页脚承接，不再占用品牌栏。

浅/深色均有独立语义色：`SIMPLE_COLOR_PRIMARY` / `_DARK`（链接）、`SIMPLE_COLOR_TITLE` / `_DARK`（标题）、`SIMPLE_COLOR_BG`、`CARD`、`TEXT`、`TEXT_SECONDARY`、`BORDER` 及对应 `_DARK` 项。换色后应同时检查两种外观的正文、链接、焦点与代码注释对比度。样式集中在 `themes/simple/style.js`，都限定于 `#theme-simple`。

正文内容、旧文章 URL、RSS、Notion 字段与密码验证流程保持原有来源。装饰性位移已移除，支持减少动态效果、增强对比度和文字放大。文章内 Simple 表格的字号使用相对单位，根字号放大时文字与单元格留白会一同放大；放大阅读时应检查具体表格在目标屏幕上的换行和横向空间。此页下方历史预览图对应上游旧版外观。

## 设置文章封面

在 Notion 文章页面设置封面后，Simple 会显示它。默认项 `SIMPLE_POST_COVER_ENABLE` 为开启，封面会显示在支持图片的文章列表和文章详情页。首页普通文章行仍保持文本列表样式，最新文章精选位会显示封面。

`SIMPLE_POST_COVER_ENABLE` 可通过 Notion Config 配置。有效的 Notion Config 同名项优先于主题默认值和环境变量；环境变量名为 `NEXT_PUBLIC_SIMPLE_POST_COVER_ENABLE`，设为 `false` 可关闭 Notion 封面显示。

本站登记了专属本地插画的文章会优先使用对应插画。新增文章只需在 Notion 页面设置封面，无需逐篇修改源码。

## 上游历史主题预览

![Simple 主题预览](/images/themes-preview/simple.webp)

NotionNext 4.0 系列，用户首次安装的默认主题是Simple。这也是目前我主要在用的简洁主题。

## Simple 主题相关配置

配置文件在 themes/simple/config.js 中

### 首次打开页面

首页的文章标题、摘要和链接，以及公开文章的核心正文会随初始页面一起输出，无需额外开启配置。首次访问时，核心阅读内容直接可见；即使浏览器脚本尚未运行，仍可阅读首页列表并打开文章链接。

评论、分享、部分代码块和公式等内容仍可能在浏览器中继续加载。密码文章先显示解锁入口，受保护正文不会因为首次内容输出而公开。

### 使用文章搜索

点击 Simple 导航栏中的搜索按钮即可打开站点当前启用的搜索界面。使用 Simple 内置搜索时，在搜索框输入关键词后按 Enter 或点击搜索按钮查看结果；中文关键词和包含特殊字符的关键词均可正常搜索。搜索结果页可继续修改关键词，清空后提交会回到搜索页，按 Esc 可清空当前输入。

### Simple 主题调色

Simple 支持通过语义色变量调整主色和标题色：

```js
SIMPLE_COLOR_PRIMARY: '#245dc1',
SIMPLE_COLOR_TITLE: '#20232a',
SIMPLE_COLOR_PRIMARY_DARK: '#91b8ff',
SIMPLE_COLOR_TITLE_DARK: '#f3f4f6'
```

主题工具中的调色板会展示当前值，并可直接复制配置项到 Notion Config。

```JavaScript
const CONFIG = {

  SIMPLE_LOGO_IMG: '/Logo.webp',
  SIMPLE_TOP_BAR: true, // 显示顶栏
  SIMPLE_TOP_BAR_CONTENT: process.env.NEXT_PUBLIC_THEME_SIMPLE_TOP_TIPS || '',
  SIMPLE_HOME_TITLE: '你好，我是 Max。',
  SIMPLE_ABOUT_DESCRIPTION: '这里整理代码实践、工具使用与学习笔记，让解决过的问题成为可以回看的记录。',
  SIMPLE_CATEGORY_DESCRIPTIONS: {
    技术分享: '代码、工具与解决问题的过程。',
    学习笔记: '把学习中的理解与尝试整理成文。'
  },
  SIMPLE_ANNOUNCEMENT_ENABLE: false,
  SIMPLE_LOGO_DESCRIPTION: process.env.NEXT_PUBLIC_THEME_SIMPLE_LOGO_DESCRIPTION || '记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。',

  SIMPLE_AUTHOR_LINK: process.env.NEXT_PUBLIC_AUTHOR_LINK || '#',

  SIMPLE_POST_AD_ENABLE: process.env.NEXT_PUBLIC_SIMPLE_POST_AD_ENABLE || false, // 文章列表是否插入广告

  SIMPLE_COLOR_PRIMARY: '#245dc1',
  SIMPLE_COLOR_TITLE: '#20232a',
  SIMPLE_COLOR_PRIMARY_DARK: '#91b8ff',
  SIMPLE_COLOR_TITLE_DARK: '#f3f4f6',
  SIMPLE_LIVE2D_ENABLE: false,
  SIMPLE_POST_TITLE_ICON: false,

  SIMPLE_POST_COVER_ENABLE: process.env.NEXT_PUBLIC_SIMPLE_POST_COVER_ENABLE ?? true, // 是否展示博客封面

  SIMPLE_ARTICLE_RECOMMEND_POSTS: process.env.NEXT_PUBLIC_SIMPLE_ARTICLE_RECOMMEND_POSTS || true, // 文章详情底部显示推荐

  // 菜单配置
  SIMPLE_MENU_CATEGORY: true, // 显示分类
  SIMPLE_MENU_TAG: true, // 显示标签
  SIMPLE_MENU_ARCHIVE: true, // 显示归档
  SIMPLE_MENU_SEARCH: true // 显示搜索
}
export default CONFIG
```

### 不蒜子访问统计

Simple 主题支持复用全局 `ANALYTICS_BUSUANZI_ENABLE` 配置展示不蒜子访问统计。

开启后：

- Footer 显示图标形式的站点访问量和访客数
- Footer 使用站点级的 `site_pv` 和 `site_uv` 数据

关闭 `ANALYTICS_BUSUANZI_ENABLE` 后，Footer 不展示上述统计信息。

更多统计配置见 [站点统计相关](../analytics/overview.md)。

## FAQ

![Untitled](/legacy/b34bfc45d1b69f05.png)

#### 求助：

我想把主页上默认显示的自我介绍删了,找不到呀求教. 想删掉这个: 编程爱好者/互联网从业者/知识分享博主

#### 回答：

可以修改 themes/simple/config.js 的 SIMPLE_LOGO_DESCRIPTION 参数：

```JavaScript
SIMPLE_LOGO_DESCRIPTION: process.env.NEXT_PUBLIC_THEME_SIMPLE_LOGO_DESCRIPTION || '记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。',
```

本站默认是「记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。」；下例为旧版 HTML 多行介绍的可选写法。

其中 `&lt;br/&gt;` 是html标记语言，表示换行，例如我可以修改成

```JavaScript
'&lt;div&gt;音乐爱好者&lt;br/&gt;/电商从业者&lt;br/&gt;/游戏区UP主&lt;/div&gt;',
```

## 原文链接

https://docs.tangly1024.com/article/notionnext-simple
