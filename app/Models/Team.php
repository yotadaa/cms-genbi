<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Team extends Model
{
    protected $table = 'teams';
    protected $fillable = [
        'name',
        'designation',
        'photo',
        'detail',
        'facebook',
        'twitter',
        'linkedin',
        'youtube',
        'google_plus',
        'instagram',
        'flickr',
        'phone',
        'email',
        'website',
        'meta_title',
        'meta_keyword',
        'meta_description',
        'divisi_wilayah',
        'komsat_id',
        'divisi_id',
        'divisi_komsat',
        'jabatan_wilayah',
        'jabatan_komsat',
    ];

    protected $casts = [
        'detail' => 'string',
    ];

    // --- Accessor untuk foto default ---
    public function getPhotoUrlAttribute(): string
    {
        return $this->photo
            ? (str_starts_with($this->photo, 'http') ? $this->photo : asset("uploads/{$this->photo}"))
            : asset('images/default-profile.png');
    }

    // --- Scope: filter berdasarkan wilayah ---
    public function scopeWilayah($query, string $wilayah)
    {
        return $query->where('divisi_wilayah', $wilayah);
    }

    // --- Scope: filter berdasarkan komsat ---
    public function scopeKomsat($query, string $komsat)
    {
        return $query->where('komsat', $komsat);
    }

    // --- Scope: filter jabatan tertentu ---
    public function scopeJabatan($query, string $jabatan)
    {
        return $query->where('designation', 'like', "%{$jabatan}%");
    }

    // --- Helper: gabungkan semua link sosial dalam array ---
    public function getSocialLinksAttribute(): array
    {
        return array_filter([
            'facebook' => $this->facebook,
            'twitter' => $this->twitter,
            'linkedin' => $this->linkedin,
            'youtube' => $this->youtube,
            'google_plus' => $this->google_plus,
            'instagram' => $this->instagram,
            'flickr' => $this->flickr,
        ]);
    }

    // --- Helper SEO ---
    public function getSeoTitleAttribute(): string
    {
        return $this->meta_title ?: $this->name;
    }

    public function getSeoDescriptionAttribute(): ?string
    {
        return $this->meta_description;
    }

    // --- Helper: tampilkan jabatan penuh (gabungan wilayah & komsat) ---
    public function getFullJabatanAttribute(): string
    {
        $parts = array_filter([
            $this->jabatan_wilayah,
            $this->jabatan_komsat,
        ]);
        return implode(' • ', $parts);
    }
    public function komsatRelation()
    {
        return $this->belongsTo(Komsat::class, 'komsat_id');
    }
    public function divisi()
    {
        return $this->belongsTo(Divisi::class, 'divisi_id');
    }

}
