import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import SmartLink from '@/components/SmartLink'

const readQueryValue = value =>
  Array.isArray(value) ? value[0] || '' : typeof value === 'string' ? value : ''

const postDate = post =>
  String(
    post?.date?.start_date || post?.publishDay || post?.publishDate || ''
  ).slice(0, 10)

const postTags = post =>
  (post?.tags || [])
    .map(tag => (typeof tag === 'string' ? tag : tag?.name))
    .filter(Boolean)

const postMatches = (post, { query, category, tag }) => {
  const normalizedQuery = query.trim().toLowerCase()
  const searchable = [
    post?.title,
    post?.summary,
    post?.category,
    ...postTags(post)
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return (
    (!normalizedQuery || searchable.includes(normalizedQuery)) &&
    (!category || post?.category === category) &&
    (!tag || postTags(post).includes(tag))
  )
}

const monthKey = post => postDate(post).slice(0, 7)

const monthLabel = key => {
  const [year, month] = key.split('-')
  return `${year} 年 ${Number(month)} 月`
}

export default function ArchiveBrowser({
  posts = [],
  categoryOptions = [],
  tagOptions = []
}) {
  const router = useRouter()
  const [topicsOpen, setTopicsOpen] = useState(false)
  const [searchDraft, setSearchDraft] = useState('')
  const query = readQueryValue(router.query.q)
  const category = readQueryValue(router.query.category)
  const tag = readQueryValue(router.query.tag)

  useEffect(() => {
    if (tag) setTopicsOpen(true)
  }, [tag])

  useEffect(() => {
    setSearchDraft(query)
  }, [query])

  const orderedPosts = useMemo(
    () => [...posts].sort((a, b) => postDate(b).localeCompare(postDate(a))),
    [posts]
  )

  const categories = useMemo(() => {
    const configured = categoryOptions.map(item => item?.name).filter(Boolean)
    if (configured.length > 0) return configured
    return [
      ...new Set(orderedPosts.map(post => post?.category).filter(Boolean))
    ]
  }, [categoryOptions, orderedPosts])

  const tags = useMemo(() => {
    const configured = tagOptions.map(item => item?.name).filter(Boolean)
    if (configured.length > 0) return configured
    return [...new Set(orderedPosts.flatMap(postTags))]
  }, [orderedPosts, tagOptions])

  const results = useMemo(
    () =>
      orderedPosts.filter(post => postMatches(post, { query, category, tag })),
    [orderedPosts, query, category, tag]
  )
  const categoryCounts = useMemo(() => {
    const baseFilters = { query, category: '', tag }
    return new Map(
      categories.map(name => [
        name,
        orderedPosts.filter(post =>
          postMatches(post, { ...baseFilters, category: name })
        ).length
      ])
    )
  }, [categories, orderedPosts, query, tag])
  const allCategoryCount = orderedPosts.filter(post =>
    postMatches(post, { query, category: '', tag })
  ).length
  const groupedResults = useMemo(() => {
    const groups = new Map()
    for (const post of results) {
      const key = monthKey(post) || '未知日期'
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(post)
    }
    return [...groups.entries()]
  }, [results])

  const updateFilters = next => {
    const nextQuery = {
      q: next.query || undefined,
      category: next.category || undefined,
      tag: next.tag || undefined
    }
    router.replace({ pathname: '/archive', query: nextQuery }, undefined, {
      shallow: true,
      scroll: false
    })
  }

  const hasFilters = Boolean(query || category || tag)

  return (
    <div className='simple-archive-browser'>
      <div className='simple-page-heading'>
        <h1>文章</h1>
        <p>按时间浏览，也可以搜索或按主题查找。</p>
      </div>
      <section className='simple-archive-controls' aria-label='查找文章'>
        <form
          className='simple-archive-search'
          role='search'
          onSubmit={event => {
            event.preventDefault()
            updateFilters({
              query: event.currentTarget.elements.q.value,
              category,
              tag
            })
          }}
        >
          <label className='sr-only' htmlFor='simple-archive-search'>
            搜索文章标题、摘要、分类或标签
          </label>
          <input
            id='simple-archive-search'
            name='q'
            type='search'
            value={searchDraft}
            onChange={event => setSearchDraft(event.currentTarget.value)}
            placeholder='搜索标题、摘要、分类或标签'
            autoComplete='off'
          />
        </form>
        <div
          className='simple-archive-categories'
          role='group'
          aria-label='文章分类'
        >
          <button
            type='button'
            aria-pressed={!category}
            onClick={() => updateFilters({ query, category: '', tag })}
          >
            <span>全部</span>
            <span>{allCategoryCount}</span>
          </button>
          {categories.map(name => (
            <button
              key={name}
              type='button'
              aria-pressed={category === name}
              onClick={() =>
                updateFilters({
                  query,
                  category: category === name ? '' : name,
                  tag
                })
              }
            >
              <span>{name}</span>
              <span>{categoryCounts.get(name) || 0}</span>
            </button>
          ))}
        </div>
        <details
          className='simple-archive-topics'
          open={topicsOpen || Boolean(tag)}
          onToggle={event => setTopicsOpen(event.currentTarget.open)}
        >
          <summary>按标签浏览{tag ? ` · ${tag}` : ''}</summary>
          <div className='simple-archive-tags'>
            {tags.map(name => {
              const selected = tag === name
              return (
                <SmartLink
                  key={name}
                  href={{
                    pathname: '/archive',
                    query: {
                      q: query || undefined,
                      category: category || undefined,
                      tag: selected ? undefined : name
                    }
                  }}
                  aria-current={selected ? 'true' : undefined}
                  onClick={() => setTopicsOpen(true)}
                >
                  {name}
                </SmartLink>
              )
            })}
          </div>
        </details>
      </section>
      <section className='simple-archive-results' aria-label='文章列表'>
        <div className='simple-archive-result-heading'>
          <div role='status' aria-live='polite' aria-atomic='true'>
            <p>
              {hasFilters
                ? `找到 ${results.length} 篇文章`
                : `共 ${results.length} 篇文章`}
            </p>
            {hasFilters && (
              <p className='simple-archive-active-filters'>
                {[
                  query && `搜索“${query}”`,
                  category && `分类“${category}”`,
                  tag && `标签“${tag}”`
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
          </div>
          {hasFilters && (
            <button
              type='button'
              className='simple-archive-clear'
              onClick={() => updateFilters({})}
            >
              清除筛选
            </button>
          )}
        </div>
        {groupedResults.length > 0 ? (
          groupedResults.map(([key, group]) => (
            <section className='simple-archive-month' key={key}>
              <h2 id={key}>{key === '未知日期' ? key : monthLabel(key)}</h2>
              {group.map(post => {
                const date = postDate(post)
                return (
                  <article className='simple-archive-item' key={post.id}>
                    <time dateTime={date}>
                      {date ? date.slice(5).replace('-', '/') : '—'}
                    </time>
                    <div>
                      <h3>
                        <SmartLink href={post.href}>{post.title}</SmartLink>
                      </h3>
                      {post.summary && <p>{post.summary}</p>}
                      <div className='simple-archive-meta'>
                        {post.category && (
                          <SmartLink
                            href={`/category/${encodeURIComponent(post.category)}`}
                          >
                            {post.category}
                          </SmartLink>
                        )}
                        {postTags(post).map(item => (
                          <SmartLink
                            key={item}
                            href={`/tag/${encodeURIComponent(item)}`}
                          >
                            #{item}
                          </SmartLink>
                        ))}
                      </div>
                    </div>
                  </article>
                )
              })}
            </section>
          ))
        ) : (
          <div className='simple-archive-empty'>
            <h2>未找到匹配的文章</h2>
            <p>试试其他关键词，或调整分类和标签。</p>
            <button type='button' onClick={() => updateFilters({})}>
              查看全部文章 <span aria-hidden='true'>→</span>
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
