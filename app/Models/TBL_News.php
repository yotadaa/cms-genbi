<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TBL_News extends Model
{
    use HasFactory;

    protected $table = 'tbl_news';
    protected $primaryKey = 'news_id';
    public $timestamps = false; // ubah ke true kalau tabel punya created_at & updated_at

    protected $fillable = [
        'news_title',
        'news_content',
        'news_content_short',
        'news_date',
        'photo',
        'banner',
        'category_id',
        'comment',
        'meta_title',
        'meta_keyword',
        'meta_description',
    ];

    protected $casts = [
        'news_date' => 'datetime',
        'category_id' => 'integer',
    ];

    // --- Relasi ke tabel kategori ---
    public function category()
    {
        return $this->belongsTo(TBL_Category::class, 'category_id', 'category_id');
    }

    // --- Accessor untuk URL foto dan banner ---
    public function getPhotoUrlAttribute(): string
    {
        return $this->photo
            ? asset('storage/news/' . $this->photo)
            : asset('images/no-image.jpg');
    }

    public function getBannerUrlAttribute(): string
    {
        return $this->banner
            ? asset('storage/news/banners/' . $this->banner)
            : asset('images/no-banner.jpg');
    }
}
