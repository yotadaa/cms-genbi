<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('divisis', function (Blueprint $table) {
            $table->id();
            $table->string('nama', 255);
            $table->unsignedBigInteger('komsat_id')->nullable();
            $table->text('deskripsi')->nullable();
            $table->timestamps();

            $table->foreign('komsat_id')
                ->references('id')
                ->on('komsats')
                ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('divisis');
    }
};
