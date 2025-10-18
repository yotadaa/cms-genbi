<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Divisi;

class DivisiSeeder extends Seeder
{
    public function run(): void
    {
        Divisi::insert([
            [
                'nama' => 'Divisi Pendidikan',
                'komsat_id' => 1,
                'deskripsi' => 'Mengelola kegiatan edukatif dan pelatihan internal anggota GenBI.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nama' => 'Divisi Kewirausahaan',
                'komsat_id' => 1,
                'deskripsi' => 'Fokus pada inovasi bisnis dan pengembangan usaha mikro GenBI.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'nama' => 'Divisi Sosial Lingkungan',
                'komsat_id' => 2,
                'deskripsi' => 'Bergerak dalam kegiatan sosial dan pelestarian lingkungan.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
