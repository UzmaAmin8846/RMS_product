import { Helmet } from 'react-helmet-async';
import { SITE } from '@/lib/content';

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
  type?: string;
  jsonLd?: Record<string, unknown>;
  noindex?: boolean;
}

/** Per-page document head: title, meta, Open Graph, and optional JSON-LD. */
export const Seo = ({ title, description, path, type = 'website', jsonLd, noindex }: SeoProps) => {
  const fullTitle = title
    ? `${title} | ${SITE.name} — ${SITE.fullName}`
    : `${SITE.name} — ${SITE.fullName} | ${SITE.tagline}`;
  const desc = description ?? SITE.description;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      {path && <link rel="canonical" href={path} />}

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};
