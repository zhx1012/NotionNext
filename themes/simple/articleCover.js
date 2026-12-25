const ARTICLE_COVERS = {
  'mi8-internal-service-node': '/images/article-covers/mobile-app_aftb.svg',
  'blog-publishing-discovery-check':
    '/images/article-covers/publish-article_u3z6.svg',
  'bitwise-xor': '/images/article-covers/math_ldpv.svg'
}

export const getArticleCoverPath = post => {
  const slug = (post?.slug || post?.id || '')
    .replace(/^article\//i, '')
    .toLowerCase()

  return ARTICLE_COVERS[slug] || null
}
