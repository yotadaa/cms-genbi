<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pewarta extends Model
{
    protected $table = 'pewartas';

    protected $fillable = [
        'team_id',
        'role',
    ];

    protected $casts = [
        'team_id' => 'integer',
    ];

    // --- Relasi ke Team ---
    public function team()
    {
        return $this->belongsTo(\App\Models\Team::class);
    }

    // --- Scope filter role ---
    public function scopeEditor($query)
    {
        return $query->where('role', 'editor');
    }

    public function scopePewarta($query)
    {
        return $query->where('role', 'pewarta');
    }

    public function scopePenyunting($query)
    {
        return $query->where('role', 'penyunting');
    }

    // --- Helper readable name ---
    public function getRoleLabelAttribute(): string
    {
        return match ($this->role) {
            'editor' => 'Editor',
            'pewarta' => 'Pewarta',
            'penyunting' => 'Penyunting',
            default => ucfirst($this->role),
        };
    }

    public function news()
    {
        return $this->belongsToMany(
            \App\Models\News::class,
            'news_pewarta',
            'pewarta_id',
            'news_id'
        )->withPivot('role')->withTimestamps();
    }

}
