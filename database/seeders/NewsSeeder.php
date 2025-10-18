<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class NewsSeeder extends Seeder
{
    public function run(): void
    {
        $oldNews = DB::table('tbl_news')->get();

        foreach ($oldNews as $item) {
            // Skip kalau sudah dimigrasi (berdasarkan legacy_id)
            if (DB::table('news')->where('legacy_id', $item->news_id)->exists()) {
                continue;
            }

            // Buat slug unik
            $baseSlug = Str::slug($item->news_title);
            $slug = $baseSlug;
            $counter = 1;

            while (DB::table('news')->where('slug', $slug)->exists()) {
                $slug = "{$baseSlug}-{$counter}";
                $counter++;
            }

            // Insert data
            DB::table('news')->insert([
                'slug' => $slug,
                'title' => $item->news_title,
                'subtitle' => $item->news_content_short,
                'content_html' => $item->news_content,
                'excerpt' => $item->news_content_short,
                'category_id' => $item->category_id,
                'author_id' => 1,
                'status' => 'published',
                'photo' => $item->photo,
                'banner' => $item->banner,
                'meta_title' => $item->meta_title,
                'meta_description' => $item->meta_description,
                'meta_keyword' => $item->meta_keyword,
                'published_at' => Carbon::parse($item->news_date),
                'legacy_is_old' => true,
                'legacy_table' => 'tbl_news',
                'legacy_id' => $item->news_id,
                // 'migrated_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
