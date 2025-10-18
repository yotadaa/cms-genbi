<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class Prestasi extends Controller
{
    //
    public $prestasi = [
        [
            "tanggal" => "25/09/2025 21:50:42",
            "nama" => "Mahmudi",
            "prodi" => "Hukum Keluarga Islam",
            "kampus" => "UIN STS Jambi",
            "acara" => "QRIS JELAJAH BUDAYA INDONESIA 2025",
            "prestasi" => "Juara 3 Lomba QRIS JELAJAH BUDAYA INDONESIA Provinsi Jambi",
            "link" => ["https://drive.google.com/open?id=1XNlgeReWNp-w9uqkT4pAfcsZWyx-fnWn"],
            "sosmed" => "@bank_indonesia_jambi",
        ],
        [
            "tanggal" => "25/09/2025 22:21:03",
            "nama" => "Irfan Aziz",
            "prodi" => "Sistem Informasi",
            "kampus" => "Universitas Jambi",
            "acara" => "National Agriculture Competition Week 2025",
            "prestasi" => "Juara 1 Karya Tulis Ilmiah Sub Tema Inovasi Digitalisasi Pertanian dalam Mendorong Smart Farming di Tingkat Daerah
Juara 2 Essay Ilmiah Sub Tema Inovasi Rehabilitasi Lingkungan Lahan Pertanian dan Kawasan Hutan
Juara 3 Karya Tulis Ilmiah Sub Tema Transformasi Inovasi Produk Pertanian Lokal yang Menyokong Pertanian Berkelanjutan
Best Poster Karya Tulis Ilmiah",
            "link" => [
                "https://drive.google.com/open?id=1P55Z5wU62vafISgGahu10PDQ_z0Im_ba",
                "https://drive.google.com/open?id=1kaUb60e9kvX-4a2lAkcubL3c0K663vk1",
                "https://drive.google.com/open?id=1HiiDzTeCOez0ruyOa7BiSHmPdHcuXkRh",
                "https://drive.google.com/open?id=1ozFs8_RzOdKVUfeCYCYBT3oVIdrFFIof",
                "https://drive.google.com/open?id=1_9oan2jxAQQjWhIkGl5BIiXZyBT2W4nv"
            ],
            "sosmed" => "https://www.instagram.com/nacweekfaperta_official?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
        ],
        [
            "tanggal" => "25/09/2025 23:39:57",
            "nama" => "Rizky Desryan Syah",
            "prodi" => "Biologi",
            "kampus" => "Universitas Jambi",
            "acara" => "National Essay Competition Jecofest",
            "prestasi" => "Gold Medal & Bronze Medal Essay",
            "link" => ["https://drive.google.com/open?id=1Y0eCJtOT5Ge2nYBtYBJHD6SX5wWeEYIG"],
            "sosmed" => "https://www.instagram.com/jecofest1.0?igsh=MTdwbHZ3ZWliM2JtZg==",
        ],
        [
            "tanggal" => "26/09/2025 02:14:14",
            "nama" => "Rizky Desryan Syah",
            "prodi" => "Biologi",
            "kampus" => "Universitas Jambi",
            "acara" => "Program Inovasi Desa",
            "prestasi" => "Penerima Pendanaan",
            "link" => ["https://drive.google.com/open?id=12vTf-WgKBhHfHbFPNSk5H2q3av9cCVKm"],
            "sosmed" => "https://www.instagram.com/proide_desasembubuk?igsh=enlqYW9sMm94aXBu",
        ],
        [
            "tanggal" => "26/09/2025 13:25:18",
            "nama" => "Amalia Jelita",
            "prodi" => "Pemanfaatan sumberdaya perikanan",
            "kampus" => "Universitas Jambi",
            "acara" => "Pro Ide Ok Hadroh Nurul Musthafa",
            "prestasi" => "-",
            "link" => ["https://drive.google.com/open?id=1gCS1-c0mXpu8Q5xrncPCg6cbPgGKZ95D"],
            "sosmed" => "https://www.instagram.com/proide_okhadrohnurulmustofa?igsh=dmtveWFzZTJnamFu",
        ],
        [
            "tanggal" => "26/09/2025 21:34:17",
            "nama" => "Catur Ragil Saputra",
            "prodi" => "Manajemen Keuangan Syariah",
            "kampus" => "UIN STS Jambi",
            "acara" => "MUNAS Forum Nasional Manajemen Keuangan Syariah di UIN Sunan Gunung Djati Bandung",
            "prestasi" => "Juara 3 LKTI",
            "link" => ["https://drive.google.com/open?id=192npIyBXXObyXIUa2h2j-qulFiignRwv"],
            "sosmed" => "https://www.instagram.com/p/DOSolJzAQoV/?igsh=ZG0xbjhuaHdrcDZ2",
        ],
        [
            "tanggal" => "29/09/2025 16:15:13",
            "nama" => "Ilham Wisnu Herlambang",
            "prodi" => "Akuntansi Syariah",
            "kampus" => "UIN STS Jambi",
            "acara" => "Shariah Economic Expo 2025",
            "prestasi" => "",
            "link" => [
                "https://drive.google.com/open?id=1oYt79RvL8JPgUffySpaMnrCiAKXkFug7",
                "https://drive.google.com/open?id=1EFij3swFy42XmTn5qGKEiZW2vu4jtTVb"
            ],
            "sosmed" => "https://www.instagram.com/see.lkei2025?igsh=cnVlZjAxZGo3cW82",
        ],
        [
            "tanggal" => "30/09/2025 14:55:43",
            "nama" => "Andi Fakhira Khairani",
            "prodi" => "Akuntansi Syariah",
            "kampus" => "UIN STS Jambi",
            "acara" => "Sharia Economic Expo 2025",
            "prestasi" => "Olimpiade Ekonomi Islam",
            "link" => ["https://drive.google.com/open?id=1gWMzB6JYTA0E6cd83P1fPfaZ8BMxCKhV"],
            "sosmed" => "https://www.instagram.com/see.lkei2025?igsh=MXdwbDQza3lodWdvZA==",
        ],
        [
            "tanggal" => "03/10/2025 19:56:54",
            "nama" => "Andrian Jandra Kurniawan",
            "prodi" => "Sistem Informasi",
            "kampus" => "UIN STS Jambi",
            "acara" => "MTQ Tingkat Kabupaten Tebo",
            "prestasi" => "Juara II Kalaigrafi Kontemporer",
            "link" => [
                "https://drive.google.com/open?id=18nn-qACnq31z0j2I0qFmzv8epr8KuKQ_",
                "https://drive.google.com/open?id=18ouMRyodOmaxMLsDvZi4YVWSG0lscYiR"
            ],
            "sosmed" => "Ga ada mba",
        ],
    ];

    public function index()
    {
        return Inertia::render('Prestasi/Index', [
            'prestasi' => $this->prestasi,
        ]);
    }

}
