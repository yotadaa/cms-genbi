<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class News extends Model
{
    use SoftDeletes;

    protected $table = 'news';

    protected $fillable = [
        'slug',
        'title',
        'subtitle',
        'content_html',
        'content_json',
        'excerpt',
        'category_id',
        'author_id',
        'editor_id',
        'status',
        'visibility',
        'is_featured',
        'is_pinned',
        'photo',
        'banner',
        'og_image',
        'image_alt',
        'tags',
        'meta_title',
        'meta_description',
        'meta_keyword',
        'canonical_url',
        'language',
        'reading_time',
        'word_count',
        'comment_enabled',
        'comments_count',
        'views_count',
        'published_at',
        'scheduled_at',
        // legacy
        'legacy_is_old',
        'legacy_table',
        'legacy_id',
        'legacy_slug',
        'legacy_url',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_featured' => 'boolean',
        'is_pinned' => 'boolean',
        'comment_enabled' => 'boolean',
        'comments_count' => 'integer',
        'views_count' => 'integer',
        'published_at' => 'datetime',
        'scheduled_at' => 'datetime',
        'legacy_is_old' => 'boolean',
    ];

    // ----- Route binding pakai slug (opsional) -----
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    // ----- Relationships (sesuaikan nama model tabel lain) -----
    public function category()
    {
        return $this->belongsTo(\App\Models\Category::class);
    }

    public function author()
    {
        return $this->belongsTo(\App\Models\User::class, 'author_id');
    }

    public function editor()
    {
        return $this->belongsTo(\App\Models\User::class, 'editor_id');
    }

    // ----- Scopes berguna -----
    public function scopePublished(Builder $q): Builder
    {
        return $q->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function scopeFeatured(Builder $q): Builder
    {
        return $q->where('is_featured', true);
    }

    public function scopeNonLegacy(Builder $q): Builder
    {
        return $q->where('legacy_is_old', false);
    }

    public function scopeLegacyOld(Builder $q): Builder
    {
        return $q->where('legacy_is_old', true);
    }

    // ----- Helper kecil -----
    public function getOgImageUrlAttribute(): ?string
    {
        return $this->og_image ?: ($this->banner ?: $this->photo);
    }

    public function getReadingTimeAttribute($value): ?int
    {
        // kalau kosong, hitung kira-kira dari word_count (200 wpm)
        if ($value)
            return (int) $value;
        if ($this->word_count) {
            return max(1, (int) ceil($this->word_count / 200));
        }
        return null;
    }

    public function pewartas()
    {
        return $this->belongsToMany(
            \App\Models\Pewarta::class,
            'news_pewarta',
            'news_id',
            'pewarta_id'
        )->withPivot('role')->withTimestamps();
    }

}
