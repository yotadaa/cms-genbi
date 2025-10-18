// components/seo/NewsSeo.tsx
import { Head } from "@inertiajs/react";

export type News = {
    news_id: number;
    news_title: string;
    news_content: string;
    news_content_short: string;
    news_date: string;
    photo: string;
    banner: string;
    category_id: number;
    comment: string;
    meta_title: string;
    meta_keyword: string;
    meta_description: string;
    tags?: string[];
    author_name?: string;
    category_name: string;
    author_pic?: string;
};

type SiteSEO = {
    baseUrl: string;         // ex: "https://domainmu.com"
    siteName: string;        // ex: "Nama Media"
    logoUrl: string;         // absolute URL ke logo
    twitterSite?: string;    // ex: "@namamedia"
    twitterCreator?: string; // optional
    locale?: string;         // ex: "id_ID" (OG pakai underscore)
};

type Props = {
    news: News;
    site: SiteSEO;
    canonical?: string; // kirim absolute URL kalau sudah punya (disarankan)
};

export default function NewsSeo({ news, site, canonical }: Props) {
    const title = (news.meta_title || news.news_title).trim();

    const clean = (s?: string) =>
        (s || "")
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    const descRaw = news.meta_description || news.news_content_short || news.news_content;
    const description = clean(descRaw).slice(0, 160);

    const keywords =
        clean(news.meta_keyword) ||
        (news.tags && news.tags.length ? news.tags.join(", ") : undefined);

    const base = site.baseUrl.replace(/\/$/, "");
    const pickImage = (s?: string) =>
        s
            ? /^https?:\/\//i.test(s)
                ? s
                : `${base}/${s.replace(/^\//, "")}`
            : undefined;

    const image =
        pickImage(news.banner) ||
        pickImage(news.photo) ||
        `${base}/img/placeholder-news.jpg`;

    const safeCanonical =
        canonical ||
        // fallback aman untuk SSR: jangan pakai window langsung
        `${base}/news/${news.news_id}`;

    const publishedISO = toISO(news.news_date);
    const modifiedISO = publishedISO; // kalau ada updated_at, ganti di sini

    const ogLocale = site.locale || "id_ID";
    const twitterCard = "summary_large_image";

    const articleTags = news.tags || [];

    const author =
        news.author_name && news.author_name.trim().length
            ? {
                "@type": "Person",
                name: news.author_name.trim(),
                ...(news.author_pic ? { image: news.author_pic } : {}),
            }
            : {
                "@type": "Organization",
                name: site.siteName,
                logo: { "@type": "ImageObject", url: site.logoUrl },
            };

    const newsJsonLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: title,
        datePublished: publishedISO,
        dateModified: modifiedISO,
        image: image ? [image] : [],
        author,
        publisher: {
            "@type": "Organization",
            name: site.siteName,
            logo: { "@type": "ImageObject", url: site.logoUrl },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": safeCanonical },
        articleSection: news.category_name || "News",
        description,
        inLanguage: ogLocale.replace("_", "-"),
        ...(keywords ? { keywords } : {}),
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Beranda", item: `${base}/` },
            { "@type": "ListItem", position: 2, name: news.category_name || "News", item: `${base}/news` },
            { "@type": "ListItem", position: 3, name: title, item: safeCanonical },
        ],
    };

    return (
        <Head>
            {/* Title & Canonical */}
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

            {/* Article meta */}
            {publishedISO && (
                <meta property="article:published_time" content={publishedISO} />
            )}
            {modifiedISO && (
                <meta property="article:modified_time" content={modifiedISO} />
            )}
            <meta property="article:section" content={news.category_name || "News"} />
            {news.author_name && (
                <meta property="article:author" content={news.author_name} />
            )}
            {articleTags.map((t) => (
                <meta key={t} property="article:tag" content={t} />
            ))}

            {/* Twitter Card */}
            <meta name="twitter:card" content={twitterCard} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            {image && <meta name="twitter:image" content={image} />}
            {site.twitterSite && <meta name="twitter:site" content={site.twitterSite} />}
            {site.twitterCreator && (
                <meta name="twitter:creator" content={site.twitterCreator} />
            )}

            {/* (Opsional) news_keywords untuk Google News */}
            {keywords && <meta name="news_keywords" content={keywords} />}

            {/* JSON-LD */}
            <script type="application/ld+json">
                {JSON.stringify(newsJsonLd)}
            </script>
            <script type="application/ld+json">
                {JSON.stringify(breadcrumbJsonLd)}
            </script>
        </Head>
    );
}

function toISO(s: string | undefined) {
    if (!s) return undefined;
    const d = new Date(s);
    return isNaN(d.getTime()) ? undefined : d.toISOString();
}
