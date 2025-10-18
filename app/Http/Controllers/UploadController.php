<?php

namespace App\Http\Controllers;

use App\Models\Image;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    //
    // app/Http/Controllers/UploadController.php
    public function image(Request $req)
    {
        $req->validate([
            'file' => 'required|image|max:4096', // 4MB
            'alt' => 'nullable|string|max:255',
            'owner_type' => 'nullable|string',
            'owner_id' => 'nullable|integer',
        ]);

        $file = $req->file('file');
        [$w, $h] = getimagesize($file->getPathname()) ?: [null, null];

        $path = $file->store('uploads/news', 'public');
        $url = Storage::disk('public')->url($path);

        $img = Image::create([
            'disk' => 'public',
            'path' => $path,
            'url' => $url,
            'mime' => $file->getMimeType(),
            'size' => $file->getSize(),
            'width' => $w,
            'height' => $h,
            'alt' => $req->input('alt'),
            'owner_type' => $req->input('owner_type'),
            'owner_id' => $req->input('owner_id'),
        ]);

        return response()->json([
            'id' => $img->id,
            'url' => $img->url,
            'width' => $img->width,
            'height' => $img->height,
            'alt' => $img->alt,
        ]);
    }

}
