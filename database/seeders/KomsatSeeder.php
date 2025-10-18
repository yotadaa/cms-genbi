<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Komsat;

class KomsatSeeder extends Seeder
{
    public function run(): void
    {
        Komsat::insert([
            ['nama' => 'Komsat UNJA', 'alamat' => 'Jl. Jambi-Ma. Bulian Km. 15', 'kode' => 'KMS-UNJA', 'created_at' => now(), 'updated_at' => now()],
            ['nama' => 'Komsat UIN STS Jambi', 'alamat' => 'Jl. Arif Rahman Hakim', 'kode' => 'KMS-UIN', 'created_at' => now(), 'updated_at' => now()],
            ['nama' => 'Komsat Universitas Batanghari', 'alamat' => 'Jl. Slamet Riyadi', 'kode' => 'KMS-UNBARI', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
