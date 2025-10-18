<?php

namespace App\Http\Controllers;

use App\Models\TBL_News;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class News extends Controller
{
    // LIST
    public function index()
    {
        // pilih kolom yang ada di tabelmu
        $items = DB::table('tbl_news')
            ->select([
                'news_id',
                'news_title',
                'news_date',
                'news_content_short',
                'photo',
                // 'tbl_category.category_id',
                'tbl_category.category_name as category_name'
            ])
            ->join('tbl_category', 'tbl_news.category_id', '=', 'tbl_category.category_id')
            ->orderByDesc('news_id')
            ->paginate(6);

        return Inertia::render('News/Index', [
            'items' => $items,
        ]);
    }
    public function show(int $id)
    {
        $news = DB::table('tbl_news')
            ->join('tbl_category', 'tbl_news.category_id', '=', 'tbl_category.category_id')
            ->select([
                'tbl_news.news_id',
                'tbl_news.news_title',
                'tbl_news.news_content',
                'tbl_news.news_content_short',
                'tbl_news.news_date',
                'tbl_news.photo',
                'tbl_news.banner',
                'tbl_news.category_id',
                'tbl_news.comment',
                'tbl_news.meta_title',
                'tbl_news.meta_keyword',
                'tbl_news.meta_description',
                'tbl_category.category_name as category_name',
            ])
            ->where('tbl_news.news_id', $id)
            ->first();

        abort_if(!$news, 404);

        // Ambil semua kategori (seperti kode kamu)
        $category = DB::table('tbl_category')->select([
            'category_id',
            'category_name',
            'category_banner',
            'meta_title',
            'meta_keyword',
            'meta_description',
        ])->get();

        // === 6 artikel terbaru (kecuali artikel ini) ===
        $latest = DB::table('tbl_news')
            ->select([
                'news_id',
                'news_title',
                'news_date',
                'photo',
                'banner',
                'category_id',
            ])
            ->where('news_id', '!=', $id)
            ->orderByDesc('news_id')
            ->limit(6)
            ->get();

        // (opsional) jika mau "terbaru dalam kategori yang sama", pakai ini:
        // $latest = DB::table('tbl_news')
        //     ->select(['news_id','news_title','news_date','photo','banner','category_id'])
        //     ->where('news_id', '!=', $id)
        //     ->where('category_id', $news->category_id)
        //     ->orderByDesc('news_id')
        //     ->limit(6)
        //     ->get();

        // ====== SITE INFO → untuk props React (SiteSEO) ======
        $site = [
            'baseUrl' => config('app.url'),
            'siteName' => config('app.name', 'GenBI Jambi'),
            'logoUrl' => url('/images/logo.png'),
            'twitterSite' => '@akunmedia',
            'twitterCreator' => '@penulis',
            'locale' => 'id_ID',
        ];

        // ====== SEO server-side ======
        $title = trim($news->meta_title ?: $news->news_title);
        $descSource = $news->meta_description ?: ($news->news_content_short ?: strip_tags($news->news_content));
        $description = mb_substr(trim($descSource), 0, 160);
        $canonical = url()->current();

        $ogImagePath = $news->banner ?: $news->photo; // prefer banner
        $ogImage = $ogImagePath ? url($ogImagePath) : null;

        $published = Carbon::parse($news->news_date);
        $publishedISO = $published->toIso8601String();

        $tags = $news->meta_keyword
            ? array_values(array_filter(array_map('trim', explode(',', $news->meta_keyword))))
            : [];

        // JSON-LD: NewsArticle
        $jsonLd = [
            '@context' => 'https://schema.org',
            '@type' => 'NewsArticle',
            'headline' => $news->news_title,
            'datePublished' => $publishedISO,
            'dateModified' => $publishedISO,
            'publisher' => [
                '@type' => 'Organization',
                'name' => $site['siteName'],
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => $site['logoUrl'],
                ],
            ],
            'image' => $ogImage ? [$ogImage] : null,
            'description' => $description ?: null,
            'articleSection' => $news->category_name,
            'mainEntityOfPage' => $canonical,
        ];

        return Inertia::render('News/Page', [
            'news' => $news,
            'category' => $category,
            'latest' => $latest,   // <<=== kirim 6 artikel terbaru
            'site' => $site,
            'canonical' => $canonical,
        ])->withViewData([
                    'title' => $title,
                    'meta_description' => $description,
                    'meta_keywords' => $news->meta_keyword,
                    'canonical' => $canonical,

                    // Open Graph + Twitter
                    'og_site_name' => $site['siteName'],
                    'og_type' => 'article',
                    'og_title' => $title,
                    'og_image' => $ogImage,
                    'twitter_site' => $site['twitterSite'] ?? null,
                    'twitter_creator' => $site['twitterCreator'] ?? null,
                    'og_locale' => $site['locale'] ?? 'id_ID',

                    // Article meta
                    'article_published_time' => $publishedISO,
                    'article_modified_time' => $publishedISO,
                    'article_section' => $news->category_name,
                    'article_tags' => $tags,

                    // Structured data
                    'json_ld' => $jsonLd,
                ]);
    }

    public function editor($id = null)
    {
        // Ambil semua kategori (seperti kode kamu)


        $category = DB::table('tbl_category')->select([
            'category_id',
            'category_name',
            'category_banner',
            'meta_title',
            'meta_keyword',
            'meta_description',
        ])->get();

        $news = null;


        if ($id != null) {
            $news = TBL_News::find($id);
        }

        return Inertia::render('News/Editor', [
            "categories" => $category,
            "news" => $news,
        ]);
    }
}
