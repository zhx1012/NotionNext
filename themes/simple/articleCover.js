const ARTICLE_COVERS = {
  'excel-message-ai-organizer':
    '/images/article-covers/excel-message-ai-organizer.svg',
  'mi8-internal-service-node': '/images/article-covers/mobile-app_aftb.svg',
  'blog-publishing-discovery-check':
    '/images/article-covers/publish-article_u3z6.svg',
  'notionnext-initial-html':
    '/images/article-covers/notionnext-initial-html.svg',
  'python-fer-real-time-emotion-detection':
    '/images/article-covers/python-fer-real-time-emotion-detection.svg',
  'adxray-video-automatic-downloader':
    '/images/article-covers/adxray-video-automatic-downloader.svg',
  'python-automation-clip-script':
    '/images/article-covers/python-automation-clip-script.svg',
  'simple-sitemap-generation-code':
    '/images/article-covers/simple-sitemap-generation-code.svg',
  captcha_bypass: '/images/article-covers/captcha-bypass.svg',
  'math-1': '/images/article-covers/math-1.svg',
  'bitwise-xor': '/images/article-covers/math_ldpv.svg',
  'js-hook': '/images/article-covers/js-hook.svg'
}

export const getArticleCoverPath = post => {
  const slug = (post?.slug || post?.id || '')
    .replace(/^article\//i, '')
    .toLowerCase()

  return ARTICLE_COVERS[slug] || null
}
