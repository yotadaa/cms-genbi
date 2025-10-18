// src/components/seo/NewsSEO.tsx
import { Head } from '@inertiajs/react';

export type SiteSEO = {
    baseUrl: string;    // e.g. "https://domainmu.com"
    siteName: string;   // e.g. "Nama Media"
    logoUrl: string;    // absolute URL ke logo (png/svg)
    locale?: string;    // e.g. "id_ID" (OG pakai underscore)
};

export type News = {
    news_id: number;
    news_title: string;
    news_content: string;
    news_content_short?: string;
    news_date?: string;
    photo?: string;
    banner?: string;
    category_id?: number;
    comment?: string;
    meta_title?: string;
    meta_keyword?: string;
    meta_description?: string;
    tags?: string[];
    author_name?: string;
    category_name?: string;
    author_pic?: string;
};

export type NewsSEOProps = {
    site: SiteSEO;
    news: News;
    /** Boleh absolute (https://...) atau path ("/news/123"). */
    canonicalUrl: string;
    /** Fallback image absolute URL jika banner/photo kosong. */
    fallbackImage?: string; // default: `${site.baseUrl}/img/placeholder-news.jpg`
};

function toISO(s?: string) {
    if (!s) return undefined;
    const d = new Date(s);
    return isNaN(d.getTime()) ? undefined : d.toISOString();
}

function clean(s?: string) {
    return (s || '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function isAbsoluteUrl(u: string) {
    return /^https?:\/\//i.test(u);
}

export default function NewsSEO({ site, news, canonicalUrl, fallbackImage }: NewsSEOProps) {
    const base = site.baseUrl.replace(/\/$/, '');
    const safeCanonical = isAbsoluteUrl(canonicalUrl) ? canonicalUrl : `${base}${canonicalUrl.startsWith('/') ? '' : '/'}${canonicalUrl}`;

    const title = (news.meta_title || '').trim() || news.news_title;

    const descRaw = news.meta_description || news.news_content_short || news.news_content;
    const description = clean(descRaw).slice(0, 160);

    const keywords = clean(news.meta_keyword) || (news.tags && news.tags.length ? news.tags.join(', ') : undefined);

    const pickImage = (s?: string) =>
        s ? (isAbsoluteUrl(s) ? s : `${base}/${s.replace(/^\//, '')}`) : undefined;

    const image = pickImage(news.banner) || pickImage(news.photo) || fallbackImage || `${base}/img/placeholder-news.jpg`;

    const publishedISO = toISO(news.news_date);
    const modifiedISO = publishedISO; // ganti ke updated_at jika ada
    const ogLocale = site.locale || 'id_ID';

    const author =
        news.author_name && news.author_name.trim().length
            ? {
                '@type': 'Person',
                name: news.author_name.trim(),
                ...(news.author_pic ? { image: news.author_pic } : {}),
            }
            : {
                '@type': 'Organization',
                name: site.siteName,
                logo: { '@type': 'ImageObject', url: site.logoUrl },
            };

    const newsJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: title,
        datePublished: publishedISO,
        dateModified: modifiedISO,
        image: image ? [image] : [],
        author,
        publisher: {
            '@type': 'Organization',
            name: site.siteName,
            logo: { '@type': 'ImageObject', url: site.logoUrl },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': safeCanonical },
        articleSection: news.category_name || 'News',
        description,
        inLanguage: ogLocale.replace('_', '-'),
        ...(keywords ? { keywords } : {}),
    } as const;

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
            { '@type': 'ListItem', position: 2, name: news.category_name || 'News', item: `${base}/news` },
            { '@type': 'ListItem', position: 3, name: title, item: safeCanonical },
        ],
    } as const;

    return (
        <Head>
            {/* Basic */}
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={safeCanonical} />

            {/* Open Graph */}
            <meta property="og:type" content="article" />
            <meta property="og:site_name" content={site.siteName} />
            <meta property="og:locale" content={ogLocale} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={safeCanonical} />
            {image && <meta property="og:image" content={image} />}
            {image && <meta property="og:image:alt" content={title} />}

            {/* Article */}
            {publishedISO && <meta property="article:published_time" content={publishedISO} />}
            {modifiedISO && <meta property="article:modified_time" content={modifiedISO} />}
            <meta property="article:section" content={news.category_name || 'News'} />
            {news.author_name && <meta property="article:author" content={news.author_name} />}

            {/* Google News (opsional) */}
            {keywords && <meta name="news_keywords" content={keywords} />}

            {/* JSON-LD */}
            <script type="application/ld+json">{JSON.stringify(newsJsonLd)}</script>
            <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        </Head>
    );
}
