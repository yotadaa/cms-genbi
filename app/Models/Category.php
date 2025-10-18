<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $table = 'tbl_category';
    protected $primaryKey = 'category_id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'category_name',
        'category_banner',
        'meta_title',
        'meta_keyword',
        'meta_description',
    ];

    // --- Relasi ke berita ---
    public function news()
    {
        return $this->hasMany(\App\Models\News::class, 'category_id', 'category_id');
    }

    // --- Scope helper ---
    public function scopeWithBanner($query)
    {
        return $query->whereNotNull('category_banner')->where('category_banner', '!=', '');
    }

    // --- Accessor SEO fallback ---
    public function getSeoTitleAttribute(): string
    {
        return $this->meta_title ?: $this->category_name;
    }

    public function getSeoDescriptionAttribute(): ?string
    {
        return $this->meta_description;
    }

    // --- Slug helper (optional kalau kamu mau url pakai nama) ---
    public function getSlugAttribute(): string
    {
        return str()->slug($this->category_name);
    }
}
