<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Komsat extends Model
{
    use HasFactory;

    protected $table = 'komsats';

    protected $fillable = [
        'nama',
        'alamat',
        'kode',
    ];

    // Relasi: satu komsat punya banyak team
    public function teams()
    {
        return $this->hasMany(Team::class, 'komsat_id');
    }
}
