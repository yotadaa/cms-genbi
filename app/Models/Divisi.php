<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Divisi extends Model
{
    use HasFactory;

    protected $table = 'divisis';

    protected $fillable = [
        'nama',
        'komsat_id',
        'deskripsi',
    ];

    // Relasi: satu divisi milik satu komsat
    public function komsat()
    {
        return $this->belongsTo(Komsat::class, 'komsat_id');
    }

    // Relasi: divisi punya banyak team
    public function teams()
    {
        return $this->hasMany(Team::class, 'divisi_id');
    }
}
