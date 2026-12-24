import { Helmet } from 'react-helmet-async'

interface PageMetaProps {
  title: string
  description: string
  path?: string
  ogImage?: string
}

const SITE_NAME = 'Shayan'
const SITE_URL = 'https://shayan.example'

export function PageMeta({
  title,
  description,
  path = '/',
  ogImage = `${SITE_URL}/og.png`,
}: PageMetaProps) {
  const fullTitle = title === SITE_NAME ? title : `${title} · ${SITE_NAME}`
  const url = `${SITE_URL}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
