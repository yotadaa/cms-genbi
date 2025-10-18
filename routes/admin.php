<?php

use App\Http\Controllers\TeamController;

Route::group([
    'prefix' => 'admin',
    'middleware' => 'auth',
], function () {
    Route::get('/teams', [TeamController::class, 'index'])->name('teams.index');
    Route::get('/teams/create', [TeamController::class, 'create'])->name('teams.create');
    Route::get('/teams/{team}/edit', [TeamController::class, 'edit'])->name('teams.edit');
    Route::post('/teams/{team}', [TeamController::class, 'update'])->name('teams.update');
    Route::post('/teams', [TeamController::class, 'store'])->name('teams.store');
    Route::post('/teams/show', [TeamController::class, 'store'])->name('teams.show');
});
