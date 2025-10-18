<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('teams', function (Blueprint $table) {
            $table->unsignedBigInteger('komsat_id')->nullable()->after('divisi_wilayah');
            $table->foreign('komsat_id')->references('id')->on('komsats')->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::table('teams', function (Blueprint $table) {
            $table->dropForeign(['komsat_id']);
            $table->dropColumn('komsat_id');
        });
    }
};
