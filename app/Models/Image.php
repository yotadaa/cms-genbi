<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image extends Model
{
    use HasFactory;

    // Nama tabel (opsional, kalau tidak pakai default plural "images")
    protected $table = 'images';

    // Kolom yang boleh diisi mass-assignment (fillable)
    protected $fillable = [
        'disk',
        'path',
        'url',
        'mime',
        'size',
        'width',
        'height',
        'alt',
        'owner_type',
        'owner_id',
    ];

    /**
     * Relasi polymorphic — siapa pemilik gambar ini (News, User, dsb.)
     */
    public function owner()
    {
        return $this->morphTo();
    }

    /**
     * Getter opsional: return URL publik gambar
     */
    public function getPublicUrlAttribute(): string
    {
        return $this->url ?? asset('storage/' . $this->path);
    }
}
