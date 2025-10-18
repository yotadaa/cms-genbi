<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (!Schema::hasTable('news')) {
            Schema::create('news', callback: function (Blueprint $t) {
                $t->bigIncrements('id');

                // Identitas & konten
                $t->string('slug')->unique();
                $t->string('title');
                $t->string('subtitle')->nullable();
                $t->longText('content_html')->nullable();
                $t->longText('content_json')->nullable();
                $t->text('excerpt')->nullable();

                // Relasi
                $t->unsignedBigInteger('category_id')->index();
                $t->unsignedBigInteger('author_id')->index();
                $t->unsignedBigInteger('editor_id')->nullable()->index();

                // Status & visibilitas
                $t->enum('status', ['draft', 'scheduled', 'published', 'archived'])->default('draft')->index();
                $t->enum('visibility', ['public', 'private', 'members'])->default('public');

                // Flags
                $t->boolean('is_featured')->default(false)->index();
                $t->boolean('is_pinned')->default(false)->index();

                // Media
                $t->string('photo')->nullable();
                $t->string('banner')->nullable();
                $t->string('og_image')->nullable();
                $t->string('image_alt')->nullable();

                // SEO
                $t->json('tags')->nullable();
                $t->string('meta_title')->nullable();
                $t->text('meta_description')->nullable();
                $t->string('meta_keyword')->nullable();
                $t->string('canonical_url')->nullable();

                // Info tambahan
                $t->string('language', 10)->default('id-ID');
                $t->unsignedSmallInteger('reading_time')->nullable();
                $t->unsignedInteger('word_count')->nullable();

                // Komentar & view
                $t->boolean('comment_enabled')->default(true);
                $t->unsignedInteger('comments_count')->default(0);
                $t->unsignedBigInteger('views_count')->default(0);

                // Waktu tayang
                $t->timestamp('published_at')->nullable()->index();
                $t->timestamp('scheduled_at')->nullable();

                // Legacy / Migrasi
                $t->boolean('legacy_is_old')->default(false)->index();
                $t->string('legacy_table')->nullable();
                $t->unsignedBigInteger('legacy_id')->nullable()->index();
                $t->string('legacy_slug')->nullable();
                $t->string('legacy_url')->nullable();

                // Timestamps & soft delete
                $t->softDeletes();
                $t->timestamps();

                // FK opsional – uncomment kalau tabelnya ada
                // $t->foreign('category_id')->references('id')->on('categories')->cascadeOnUpdate();
                // $t->foreign('author_id')->references('id')->on('users')->cascadeOnUpdate();
                // $t->foreign('editor_id')->references('id')->on('users')->nullOnDelete();
            });

            // Fulltext index (opsional, MySQL >= 5.7)
            Schema::table('news', function (Blueprint $t) {
                if (config('database.default') === 'mysql') {
                    $t->fullText(['title', 'content_html', 'excerpt']);
                }
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('news');
    }
};
