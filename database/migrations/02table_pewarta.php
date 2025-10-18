<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (!Schema::hasTable('pewartas')) {

            Schema::create('pewartas', function (Blueprint $t) {
                $t->bigIncrements('id');
                $t->unsignedBigInteger('team_id')->index();
                $t->enum('role', ['editor', 'pewarta', 'penyunting'])->default('pewarta');

                $t->timestamps();

                // Foreign key ke tabel teams
                $t->foreign('team_id')
                    ->references('id')
                    ->on('teams')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('pewartas');
    }
};
