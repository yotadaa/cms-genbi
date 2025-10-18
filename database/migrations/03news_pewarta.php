<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (!Schema::hasTable('news_pewarta')) {

            Schema::create('news_pewarta', function (Blueprint $t) {
                $t->bigIncrements('id');

                $t->unsignedBigInteger('news_id')->index();
                $t->unsignedBigInteger('pewarta_id')->index();

                // Role tambahan (bisa override role default dari tabel pewartas)
                $t->enum('role', ['editor', 'pewarta', 'penyunting'])->nullable();

                $t->timestamps();

                // Foreign keys
                $t->foreign('news_id')
                    ->references('id')
                    ->on('news')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();

                $t->foreign('pewarta_id')
                    ->references('id')
                    ->on('pewartas')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();

                // Pastikan kombinasi unik
                $t->unique(['news_id', 'pewarta_id']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('news_pewarta');
    }
};
