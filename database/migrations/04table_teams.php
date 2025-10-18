<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (!Schema::hasTable('teams')) {

            Schema::create('teams', function (Blueprint $t) {
                $t->bigIncrements('id');
                $t->string('name');
                $t->string('designation')->nullable();     // jabatan umum
                $t->string('photo')->nullable();
                $t->text('detail')->nullable();

                // sosial media
                $t->string('facebook')->nullable();
                $t->string('twitter')->nullable();
                $t->string('linkedin')->nullable();
                $t->string('youtube')->nullable();
                $t->string('google_plus')->nullable();
                $t->string('instagram')->nullable();
                $t->string('flickr')->nullable();

                // kontak
                $t->string('phone')->nullable();
                $t->string('email')->nullable();
                $t->string('website')->nullable();

                // SEO
                $t->string('meta_title')->nullable();
                $t->string('meta_keyword')->nullable();
                $t->text('meta_description')->nullable();

                // struktur organisasi
                $t->string('divisi_wilayah')->nullable();
                $t->string('komsat')->nullable();
                $t->string('divisi_komsat')->nullable();
                $t->string('jabatan_wilayah')->nullable();
                $t->string('jabatan_komsat')->nullable();

                $t->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('teams');
    }
};
