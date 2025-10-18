<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        //
        // database/migrations/xxxx_create_images_table.php
        Schema::create('images', function (Blueprint $t) {
            $t->id();
            $t->string('disk')->default('public');
            $t->string('path');              // "uploads/news/abc.jpg"
            $t->string('url');               // absolute url (cached)
            $t->string('mime', 64)->nullable();
            $t->unsignedInteger('size')->nullable();
            $t->unsignedInteger('width')->nullable();
            $t->unsignedInteger('height')->nullable();
            $t->string('alt')->nullable();
            // Opsional: pemilik
            $t->nullableMorphs('owner');     // owner_type, owner_id
            $t->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
