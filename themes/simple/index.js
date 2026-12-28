import { AdSlot } from '@/components/GoogleAdsense'
import replaceSearchResult from '@/components/Mark'
import NotionPage from '@/components/NotionPage'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isBrowser } from '@/lib/utils'
import dynamic from 'next/dynamic'
import SmartLink from '@/components/SmartLink'
import { createContext, useContext, useEffect, useRef } from 'react'
import BlogPostBar from './components/BlogPostBar'
import BlogListScroll from './components/BlogListScroll'
import ArticleLock from './components/ArticleLock'
import ArticleInfo from './components/ArticleInfo'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchInput from './components/SearchInput'
import BlogListPage from './components/BlogListPage'
import ArchiveBrowser from './components/ArchiveBrowser'
import Catalog, { getCatalogItems } from './components/Catalog'
import ReadingNext from './components/ReadingNext'
import EmptyState from './components/EmptyState'
import CONFIG from './config'
import { getArticleCoverPath } from './articleCover'
import { Style } from './style'

const AlgoliaSearchModal = dynamic(
  () => import('@/components/AlgoliaSearchModal'),
  { ssr: false }
)

// Interactive extras remain client-only; core reading content renders on the server.
const Comment = dynamic(() => import('@/components/Comment'), { ssr: false })
const ShareBar = dynamic(() => import('@/components/ShareBar'), { ssr: false })
const TopBar = dynamic(() => import('./components/TopBar'), { ssr: false })
const SideBar = dynamic(() => import('./components/SideBar'), { ssr: false })
const JumpToTopButton = dynamic(() => import('./components/JumpToTopButton'), {
  ssr: false
})
const WWAds = dynamic(() => import('@/components/WWAds'), { ssr: false })

// 主题全局状态
const ThemeGlobalSimple = createContext()
export const useSimpleGlobal = () => useContext(ThemeGlobalSimple)

const isAboutPage = post => post?.type === 'Page' && post?.slug === 'about'

/**
 * 基础布局
 *
 * @param {*} props
 * @returns
 */
const LayoutBase = props => {
  const { children, slotTop } = props
  const { onLoading, fullWidth } = useGlobal()
  const searchModal = useRef(null)
  const sidebarRef = useRef(null)
  const isHome = props.from === 'index'
  const hasAboutLayout = isAboutPage(props.post)
  const hasArticleToc =
    !hasAboutLayout && !props.lock && getCatalogItems(props.post).length > 0

  useEffect(() => {
    const sidebar = sidebarRef.current
    if (!sidebar) return

    const desktop =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 1024px)')
        : null
    const updateStickyState = () => {
      const fitsViewport =
        hasArticleToc || sidebar.scrollHeight + 56 <= window.innerHeight
      const wideLayout = desktop ? desktop.matches : window.innerWidth >= 1024
      sidebar.classList.toggle('is-sticky', wideLayout && fitsViewport)
    }

    updateStickyState()

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateStickyState)
    resizeObserver?.observe(sidebar)
    window.addEventListener('resize', updateStickyState)
    desktop?.addEventListener?.('change', updateStickyState)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateStickyState)
      desktop?.removeEventListener?.('change', updateStickyState)
    }
  }, [fullWidth, hasArticleToc])

  return (
    <ThemeGlobalSimple.Provider value={{ searchModal }}>
      <div id='theme-simple' className='min-h-screen flex flex-col'>
        <Style />
        <a className='simple-skip-link' href='#container-inner'>
          跳到正文
        </a>

        {siteConfig('SIMPLE_TOP_BAR', null, CONFIG) && <TopBar {...props} />}

        {/* 品牌与主导航 */}
        <Header {...props} />

        {/* 主体 */}
        <div
          id='container-wrapper'
          className={
            (JSON.parse(siteConfig('LAYOUT_SIDEBAR_REVERSE'))
              ? 'flex-row-reverse'
              : '') +
            ' simple-shell simple-layout' +
            (isHome ? ' simple-layout-home' : '') +
            (hasAboutLayout ? ' simple-layout-about' : '')
          }
        >
          <div
            id='container-inner'
            role={props.post ? undefined : 'main'}
            tabIndex={-1}
            className='w-full min-w-0 flex-grow'
          >
            {/* Keep reading content visible while the next route is loading. */}
            <div aria-busy={onLoading}>
              {slotTop}

              {children}
            </div>
            {!hasAboutLayout && <AdSlot type='native' />}
          </div>

          {fullWidth || isHome || hasAboutLayout ? null : (
            <aside
              id='right-sidebar'
              ref={sidebarRef}
              aria-label='内容导航'
              className={
                'simple-sidebar' +
                (hasArticleToc ? ' simple-sidebar-article' : '')
              }
            >
              <SideBar {...props} />
            </aside>
          )}
        </div>

        <div className='fixed right-4 bottom-4 z-20'>
          <JumpToTopButton />
        </div>

        {/* 搜索框 */}
        <AlgoliaSearchModal cRef={searchModal} {...props} />

        <Footer {...props} />
      </div>
    </ThemeGlobalSimple.Provider>
  )
}

/**
 * 博客首页
 * 首页就是列表
 * @param {*} props
 * @returns
 */
const LayoutIndex = props => {
  const { fullWidth } = useGlobal()
  const sidebarRef = useRef(null)
  const homePosts = [...(props.posts || [])]
    .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
    .slice(0, 4)
  const homeTags = ['建站', '工具', 'Python', '数学'].filter(tag =>
    props.tagOptions?.some(item => item.name === tag)
  )

  useEffect(() => {
    const sidebar = sidebarRef.current
    if (!sidebar) return

    const desktop = window.matchMedia('(min-width: 1024px)')
    const updateStickyState = () => {
      const fitsViewport = sidebar.scrollHeight + 56 <= window.innerHeight
      sidebar.classList.toggle('is-sticky', desktop.matches && fitsViewport)
    }

    updateStickyState()
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateStickyState)
    resizeObserver?.observe(sidebar)
    window.addEventListener('resize', updateStickyState)
    desktop.addEventListener?.('change', updateStickyState)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateStickyState)
      desktop.removeEventListener?.('change', updateStickyState)
    }
  }, [fullWidth])

  return (
    <>
      <section className='simple-home-hero'>
        <div className='simple-intro'>
          <h1>{siteConfig('SIMPLE_HOME_TITLE', null, CONFIG)}</h1>
          <div
            dangerouslySetInnerHTML={{
              __html: siteConfig('SIMPLE_LOGO_DESCRIPTION', null, CONFIG)
            }}
          />
        </div>
        <div
          className='simple-home-art'
          role='img'
          aria-label='手绘太阳风格的主视觉，保持好奇，慢慢记录'
        >
          <span className='simple-home-sun' aria-hidden='true' />
          <span className='simple-home-art-caption'>保持好奇，慢慢记录</span>
        </div>
      </section>
      <section className='simple-home-content'>
        <section className='simple-home-feed' id='simple-home-feed'>
          <div className='simple-section-heading'>
            <h2>近期记录</h2>
            <SmartLink href='/archive' className='simple-read-link'>
              全部文章 <span aria-hidden='true'>→</span>
            </SmartLink>
          </div>
          {homePosts.length > 0 ? (
            <LayoutPostList
              {...props}
              posts={homePosts}
              postCount={homePosts.length}
              hideListHeading
              featuredFirst
              homeFeed
              itemHeadingLevel='h3'
            />
          ) : (
            <EmptyState title='文章还在整理中'>
              先从首页分类入口继续浏览已发布的内容。
            </EmptyState>
          )}
        </section>
        {!fullWidth && (
          <aside
            ref={sidebarRef}
            className='simple-home-sidebar'
            aria-label='发现更多记录'
          >
            <section className='simple-sidebar-topics'>
              <h3>从关键词开始</h3>
              <div className='simple-sidebar-tags'>
                {homeTags.map(tag => (
                  <SmartLink key={tag} href={`/tag/${encodeURIComponent(tag)}`}>
                    {tag}
                  </SmartLink>
                ))}
              </div>
            </section>
          </aside>
        )}
      </section>
    </>
  )
}
/**
 * 博客列表
 * @param {*} props
 * @returns
 */
const LayoutPostList = props => {
  return (
    <>
      {!props.hideListHeading && <BlogPostBar {...props} />}
      {siteConfig('POST_LIST_STYLE') === 'page' ? (
        <BlogListPage {...props} />
      ) : (
        <BlogListScroll {...props} />
      )}
    </>
  )
}

/**
 * 搜索页
 * 也是博客列表
 * @param {*} props
 * @returns
 */
const LayoutSearch = props => {
  const { keyword, posts, tagOptions } = props
  const searchKeyword = String(keyword || '').trim()

  useEffect(() => {
    let cancelled = false
    if (isBrowser) {
      replaceSearchResult({
        doms: document.getElementById('posts-wrapper'),
        search: searchKeyword,
        isCurrent: () => !cancelled,
        target: {
          element: 'span',
          className: 'simple-search-match'
        }
      })
    }
    return () => {
      cancelled = true
    }
  }, [searchKeyword])

  return (
    <>
      <div className='simple-page-heading'>
        <h1>搜索文章</h1>
        <p>用关键词寻找一篇笔记或一个解决办法。</p>
      </div>
      {!siteConfig('ALGOLIA_APP_ID') && (
        <SearchInput {...props} className='mb-6' />
      )}
      {!searchKeyword && tagOptions?.length > 0 && (
        <nav className='simple-search-suggestions' aria-label='搜索关键词'>
          <span>可以从这些关键词开始</span>
          {tagOptions.map(tag => (
            <SmartLink
              key={tag.name}
              href={`/search/${encodeURIComponent(tag.name)}`}
            >
              {tag.name}
            </SmartLink>
          ))}
        </nav>
      )}
      {searchKeyword &&
        (posts?.length === 0 ? (
          <BlogPostBar {...props} keyword={searchKeyword} />
        ) : (
          <LayoutPostList {...props} keyword={searchKeyword} />
        ))}
      {searchKeyword && posts?.length === 0 && (
        <EmptyState title='没有找到相关文章'>
          试试更短的关键词，或从文章分类继续浏览。
        </EmptyState>
      )}
    </>
  )
}

/**
 * 归档页
 * @param {*} props
 * @returns
 */
const LayoutArchive = props => {
  return (
    <>
      <ArchiveBrowser
        posts={props.posts || []}
        categoryOptions={props.categoryOptions}
        tagOptions={props.tagOptions}
      />
    </>
  )
}

/**
 * 文章详情
 * @param {*} props
 * @returns
 */
const LayoutSlug = props => {
  const { post, lock, validPassword, prev, next, recommendPosts } = props
  const { fullWidth } = useGlobal()
  const shareEnabled = siteConfig('POST_SHARE_BAR_ENABLE')
  const hasAboutLayout = isAboutPage(post)
  const aboutSummary =
    typeof post?.summary === 'string' ? post.summary.trim() : ''
  const notionCover =
    siteConfig('SIMPLE_POST_COVER_ENABLE', true, CONFIG) &&
    post?.pageCoverThumbnail
  const localCover = getArticleCoverPath(post)
  const cover = localCover || notionCover
  const isThemeArtwork = Boolean(localCover)

  return (
    <>
      {lock && <ArticleLock validPassword={validPassword} />}

      {!lock && post && (
        <div
          className={
            'simple-article' +
            (fullWidth ? ' is-wide' : '') +
            (hasAboutLayout ? ' simple-about-page' : '')
          }
        >
          {/* 文章信息 */}
          {hasAboutLayout ? (
            <header className='simple-about-header'>
              <div>
                <h1>{post.title}</h1>
                {aboutSummary && (
                  <p className='simple-about-lead'>{aboutSummary}</p>
                )}
              </div>
              <span className='simple-about-sun' aria-hidden='true' />
            </header>
          ) : (
            <ArticleInfo post={post} />
          )}
          {!hasAboutLayout && cover && (
            <div
              className='simple-article-cover'
              data-art-cover={isThemeArtwork ? 'true' : undefined}
            >
              <LazyImage
                src={cover}
                alt=''
                className='w-full h-full object-cover'
              />
            </div>
          )}
          {!hasAboutLayout && getCatalogItems(post).length > 0 && (
            <details className='simple-mobile-toc'>
              <summary>本文目录</summary>
              <Catalog post={post} />
            </details>
          )}

          {/* 广告嵌入 */}
          {/* <AdSlot type={'in-article'} /> */}
          {!hasAboutLayout && (
            <WWAds orientation='horizontal' className='w-full' />
          )}

          <div
            id='article-wrapper'
            className={hasAboutLayout ? 'simple-about-content' : undefined}
          >
            {/* Notion文章主体 */}
            {!lock && <NotionPage post={post} />}
          </div>

          {/* 分享 */}
          {post.type === 'Post' &&
            (shareEnabled === true || shareEnabled === 'true') && (
              <details className='simple-share-options'>
                <summary>分享这篇文章</summary>
                <noscript>
                  <p>复制当前页面地址即可分享。</p>
                </noscript>
                <ShareBar post={post} />
              </details>
            )}

          {/* 广告嵌入 */}
          {!hasAboutLayout && <AdSlot type={'in-article'} />}

          {post?.type === 'Post' && (
            <>
              <ReadingNext
                post={post}
                prev={prev}
                next={next}
                recommendPosts={recommendPosts}
              />
            </>
          )}

          {/* 评论区 */}
          {!hasAboutLayout && <Comment frontMatter={post} />}
        </div>
      )}
    </>
  )
}

/**
 * 404
 * @param {*} props
 * @returns
 */
const Layout404 = () => {
  return (
    <section className='simple-not-found'>
      <p className='simple-status-code'>404</p>
      <h1>这页暂时找不到了</h1>
      <p>链接可能已经变更。回到首页，或搜索你想看的内容。</p>
      <div className='simple-empty-actions'>
        <SmartLink href='/' className='simple-primary-link'>
          返回首页
        </SmartLink>
        <SmartLink href='/search' className='simple-read-link'>
          搜索文章 <span aria-hidden='true'>→</span>
        </SmartLink>
      </div>
    </section>
  )
}

/**
 * 分类列表
 * @param {*} props
 * @returns
 */
const LayoutCategoryIndex = props => {
  const { categoryOptions } = props
  const descriptions = siteConfig('SIMPLE_CATEGORY_DESCRIPTIONS', null, CONFIG)
  return (
    <>
      <div className='simple-page-heading'>
        <h1>文章分类</h1>
        <p>按主题浏览，找到感兴趣的内容。</p>
      </div>
      <div id='category-list' className='duration-200 flex flex-wrap'>
        {categoryOptions?.map(category => {
          return (
            <SmartLink
              key={category.name}
              href={`/category/${encodeURIComponent(category.name)}`}
              className='simple-taxonomy-link'
            >
              <span className='simple-category-copy'>
                <strong>{category.name}</strong>
                {typeof descriptions?.[category.name] === 'string' && (
                  <span>{descriptions[category.name]}</span>
                )}
              </span>
              <span className='simple-category-count'>
                {category.count} 篇 <span aria-hidden='true'>→</span>
              </span>
            </SmartLink>
          )
        })}
      </div>
      {!categoryOptions?.length && (
        <EmptyState title='分类还在整理中'>
          先从首页浏览已发布的文章。
        </EmptyState>
      )}
    </>
  )
}

/**
 * 标签列表
 * @param {*} props
 * @returns
 */
const LayoutTagIndex = props => {
  const { tagOptions } = props
  return (
    <>
      <div className='simple-page-heading'>
        <h1>文章标签</h1>
        <p>从一个关键词，发现更多相关笔记。</p>
      </div>
      <div id='tags-list' className='duration-200 flex flex-wrap'>
        {tagOptions?.map(tag => {
          return (
            <div key={tag.name}>
              <SmartLink
                key={tag}
                href={`/tag/${encodeURIComponent(tag.name)}`}
                passHref
                className='simple-tag-link'
              >
                #{tag.name}
                <span>{tag.count || 0}</span>
              </SmartLink>
            </div>
          )
        })}
      </div>
      {!tagOptions?.length && (
        <EmptyState title='标签还在整理中'>
          先从首页浏览已发布的文章。
        </EmptyState>
      )}
    </>
  )
}

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}
