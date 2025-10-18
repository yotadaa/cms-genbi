<?php

namespace App\Http\Controllers;

use App\Models\Divisi;
use App\Models\Komsat;
use App\Models\Team;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TeamController extends Controller
{
    // 🧭 List semua team
    public function index(Request $request)
    {
        $filters = $request->validate([
            'q' => ['nullable', 'string'],
            'komsat_id' => ['nullable'],
            'divisi_id' => ['nullable'],
            'per_page' => ['nullable', 'integer', 'in:6,12,24,48'],
        ]);

        $perPage = $filters['per_page'] ?? 12;

        $query = Team::query()
            ->with(['komsatRelation:id,nama', 'divisi:id,nama'])
            ->select([
                'id',
                'name',
                'designation',
                'photo',
                'komsat_id',
                'divisi_id',
                'facebook',
                'twitter',
                'linkedin',
                'youtube',
                'instagram',
            ]);

        if (!empty($filters['q'])) {
            $q = $filters['q'];
            $query->where(function ($qq) use ($q) {
                $qq->where('name', 'like', "%{$q}%")
                    ->orWhere('designation', 'like', "%{$q}%");
            });
        }
        if (!empty($filters['komsat_id'])) {
            $query->where('komsat_id', $filters['komsat_id']);
        }
        if (!empty($filters['divisi_id'])) {
            $query->where('divisi_id', $filters['divisi_id']);
        }

        $items = $query->orderBy('name')->paginate($perPage)->withQueryString();

        return Inertia::render('Admin/Teams/Index', [
            'items' => $items,
            'filters' => [
                'q' => $filters['q'] ?? '',
                'komsat_id' => $filters['komsat_id'] ?? '',
                'divisi_id' => $filters['divisi_id'] ?? '',
                'per_page' => $perPage,
            ],
            // untuk dropdown filter
            'komsats' => Komsat::select('id', 'nama')->orderBy('nama')->get(),
            'divisis' => Divisi::select('id', 'nama')->orderBy('nama')->get(),
        ]);
    }

    // 🧱 Form tambah data
    public function create()
    {
        return Inertia::render('Admin/Teams/Create', [
            'komsats' => Komsat::all(['id', 'nama']),
            'divisis' => Divisi::all(['id', 'nama']),
        ]);
    }

    // 💾 Simpan data baru
    public function store(Request $request)
    {

        // dd($request->request);
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'detail' => 'nullable|string',
            'facebook' => 'nullable|string|max:255',
            'twitter' => 'nullable|string|max:255',
            'linkedin' => 'nullable|string|max:255',
            'youtube' => 'nullable|string|max:255',
            'instagram' => 'nullable|string|max:255',
            'komsat_id' => 'nullable|integer|exists:komsats,id',
            'divisi_id' => 'nullable|integer|exists:divisis,id',
            'photo' => 'required|image|mimes:jpg,jpeg,png,webp',
        ]);

        if ($request->hasFile('photo')) {
            $file = $request->file('photo');

            // Jika upload gagal (sebelum validasi rule image), tampilkan pesan jelas
            if (!$file->isValid()) {
                // optional: dd($file->getError(), $file->getErrorMessage());
                return back()->withErrors(['photo' => 'Upload gagal (tmp tidak bisa ditulis/ukuran melebihi batas).'])
                    ->withInput();
            }

            $ext = $file->getClientOriginalExtension();
            $basename = 'team-' . Str::slug($data['name'] ?? 'nama') . '-' . time();
            $filename = $basename . '.' . $ext;

            $targetDir = public_path('uploads');
            if (!is_dir($targetDir)) {
                @mkdir($targetDir, 0755, true);
            }

            $file->move($targetDir, $filename);
            $data['photo'] = $filename; // DB simpan nama file saja
        }

        Team::create($data);

        return redirect()->route('teams.index')->with('success', 'Team berhasil ditambahkan!');
    }
    public function edit(Team $team)
    {
        return Inertia::render('Admin/Teams/Edit', [
            'team' => $team,
            'komsats' => Komsat::select('id', 'nama')->orderBy('nama')->get(),
            'divisis' => Divisi::select('id', 'nama')->orderBy('nama')->get(),
        ]);
    }

    public function update(Request $request, Team $team)
    {
        // dd($request->request);
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'designation' => 'nullable|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'detail' => 'nullable|string',
            'facebook' => 'nullable|string|max:255',
            'twitter' => 'nullable|string|max:255',
            'linkedin' => 'nullable|string|max:255',
            'youtube' => 'nullable|string|max:255',
            'instagram' => 'nullable|string|max:255',
            'komsat_id' => 'nullable|integer|exists:komsats,id',
            'divisi_id' => 'nullable|integer|exists:divisis,id',
            // photo optional saat edit
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',
            // remove flag optional (frontend kirim kalau user klik hapus foto)
            'remove_photo' => 'nullable|boolean',
        ]);

        // Hapus foto lama jika user minta hapus dan tidak meng-upload foto baru
        $uploadsDir = public_path('uploads');
        // dd($request->hasFile(('photo')));
        // if (!empty($data['remove_photo']) && $data['remove_photo']) {
        //     if ($team->photo) {
        //         $oldPath = $uploadsDir . DIRECTORY_SEPARATOR . $team->photo;
        //         if (file_exists($oldPath)) {
        //             @unlink($oldPath);
        //         }
        //     }
        //     // pastikan kolom photo jadi null (atau empty string tergantung skema)
        //     $data['photo'] = null;
        // }

        // Jika ada foto baru di-upload -> simpan & hapus foto lama
        if ($request->hasFile('photo') || $data['photo'] !== null) {
            $file = $request->file('photo');

            if (!$file->isValid()) {
                return back()->withErrors(['photo' => 'Upload gagal (file rusak / melebihi batas).'])->withInput();
            }

            $ext = $file->getClientOriginalExtension();
            $basename = 'team-' . Str::slug($data['name'] ?? $team->name ?? 'nama') . '-' . time();
            $filename = $basename . '.' . $ext;

            if (!is_dir($uploadsDir)) {
                @mkdir($uploadsDir, 0755, true);
            }

            // hapus file lama
            if ($team->photo) {
                $oldPath = $uploadsDir . DIRECTORY_SEPARATOR . $team->photo;
                if (file_exists($oldPath)) {
                    @unlink($oldPath);
                }
            }

            // simpan file baru
            $file->move($uploadsDir, $filename);
            $data['photo'] = $filename;
        }

        // Jika tidak di-set di $data, pastikan photo tetap apa adanya (jangan overwrite jadi null)
        if (!array_key_exists('photo', $data)) {
            unset($data['photo']);
        }

        $team->update($data);

        return redirect()->route('teams.index')->with('success', 'Team berhasil diperbarui!');
    }
}
