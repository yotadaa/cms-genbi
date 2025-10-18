<?php

use App\Http\Controllers\News;
use App\Http\Controllers\Prestasi;
use App\Http\Controllers\UploadController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::middleware(['auth:sanctum'])->post('/uploads/image', [UploadController::class, 'image']);

Route::get('/', function () {
    return redirect('https://genbijambi.com');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});


Route::get('/news', [News::class, 'index'])->name('news.index');
Route::get('/news/view/{id}', [News::class, 'show'])->name('news.show');
Route::middleware('auth')->get('/news/editor/{id?}', [News::class, 'editor'])->name('news.editor');
// routes/web.php
Route::post('/uploads/image', [UploadController::class, 'image'])
    ->middleware(['auth']) // 'web' sudah default di file ini
    ->name('uploads.image');

Route::get('/prestasi', [Prestasi::class, 'index'])->name('prestasi.index');

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
require __DIR__ . '/admin.php';
