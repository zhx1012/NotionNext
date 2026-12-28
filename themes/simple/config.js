const CONFIG = {
  SIMPLE_LOGO_IMG: '/Logo.webp',
  SIMPLE_TOP_BAR: true, // 显示顶栏
  SIMPLE_TOP_BAR_CONTENT: process.env.NEXT_PUBLIC_THEME_SIMPLE_TOP_TIPS || '',
  SIMPLE_HOME_TITLE: '你好，我是 Max。',
  SIMPLE_HOME_SEO_TAGLINE: '工作与学习记录',
  SIMPLE_ABOUT_DESCRIPTION:
    '我在这里记录工作和学习中的思考，也分享自己用过的工具和做过的项目。',
  SIMPLE_CATEGORY_DESCRIPTIONS: {
    技术分享: '代码、工具与解决问题的过程。',
    学习笔记: '把学习中的理解与尝试整理成文。'
  },
  SIMPLE_ANNOUNCEMENT_ENABLE: false, // 需要展示 Notion 公告时开启
  SIMPLE_LOGO_DESCRIPTION:
    process.env.NEXT_PUBLIC_THEME_SIMPLE_LOGO_DESCRIPTION ||
    '记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。',

  SIMPLE_AUTHOR_LINK: process.env.NEXT_PUBLIC_AUTHOR_LINK || '#',

  SIMPLE_POST_AD_ENABLE: process.env.NEXT_PUBLIC_SIMPLE_POST_AD_ENABLE || false, // 文章列表是否插入广告

  SIMPLE_COLOR_PRIMARY: '#245dc1',
  SIMPLE_COLOR_TITLE: '#252b34',
  SIMPLE_COLOR_PRIMARY_DARK: '#9dbeff',
  SIMPLE_COLOR_TITLE_DARK: '#f4f7f8',
  SIMPLE_COLOR_BG: '#fffdf8',
  SIMPLE_COLOR_BG_DARK: '#17202a',
  SIMPLE_COLOR_CARD: '#f4f8f9',
  SIMPLE_COLOR_CARD_DARK: '#1d303a',
  SIMPLE_COLOR_TEXT: '#252b34',
  SIMPLE_COLOR_TEXT_DARK: '#f4f7f8',
  SIMPLE_COLOR_TEXT_SECONDARY: '#626d7a',
  SIMPLE_COLOR_TEXT_SECONDARY_DARK: '#b7c2c9',
  SIMPLE_COLOR_BORDER: '#e4e8eb',
  SIMPLE_COLOR_BORDER_DARK: '#34434d',
  SIMPLE_LIVE2D_ENABLE: false, // 阅读布局默认关闭装饰动画，可按需恢复
  SIMPLE_POST_TITLE_ICON: false, // 列表隐藏文章图标，文章详情仍使用全局配置

  SIMPLE_POST_COVER_ENABLE:
    process.env.NEXT_PUBLIC_SIMPLE_POST_COVER_ENABLE ?? true, // 是否展示博客封面

  SIMPLE_ARTICLE_RECOMMEND_POSTS:
    process.env.NEXT_PUBLIC_SIMPLE_ARTICLE_RECOMMEND_POSTS || true, // 文章详情底部显示推荐

  // 菜单配置
  SIMPLE_MENU_CATEGORY: true, // 显示分类
  SIMPLE_MENU_TAG: true, // 显示标签
  SIMPLE_MENU_ARCHIVE: true, // 显示归档
  SIMPLE_MENU_SEARCH: true // 显示搜索
}
export default CONFIG
