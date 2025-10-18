import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Image as ImageIcon, Upload, X, ArrowLeft, Loader2 } from 'lucide-react';
import Select from '@/components/ui/Select';

const ACCENT = '#1f4ea3';
const inputBase =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[15px] shadow-sm/25 ' +
    'placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-[color:rgba(31,78,163,0.15)] focus:border-[color:#1f4ea3] ' +
    'transition';


export default function TeamsEdit({ team, komsats = [], divisis = [] }: any) {
    // inisialisasi dari server-props
    const { data, setData, post, processing, errors, progress } = useForm({
        name: team.name ?? '',
        designation: team.designation ?? '',
        detail: team.detail ?? '',
        phone: team.phone ?? '',
        email: team.email ?? '',
        website: team.website ?? '',
        facebook: team.facebook ?? '',
        twitter: team.twitter ?? '',
        linkedin: team.linkedin ?? '',
        youtube: team.youtube ?? '',
        instagram: team.instagram ?? '',
        komsat_id: team.komsat_id ?? '',
        divisi_id: team.divisi_id ?? '',
        photo: null as File | null,        // new uploaded file (if any)
        remove_photo: false,               // flag untuk menghapus foto lama
    });
    // console.log(data);

    const [preview, setPreview] = React.useState<string | null>(team.photo ? `/uploads/${team.photo}` : null);
    const [existingPhoto, setExistingPhoto] = React.useState<string | null>(team.photo ?? null);

    React.useEffect(() => {
        return () => {
            if (preview && preview.startsWith('blob:')) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        setData('photo', file);
        setData('remove_photo', false); // kalau user pilih file baru, batalkan flag remove
        if (preview && preview.startsWith('blob:')) URL.revokeObjectURL(preview);
        setPreview(file ? URL.createObjectURL(file) : (existingPhoto ? `/uploads/${existingPhoto}` : null));
    }

    function clearNewPhoto() {
        // hapus file yang belum dikirim (kembali ke foto existing jika ada)
        setData('photo', null);
        if (preview && preview.startsWith('blob:')) URL.revokeObjectURL(preview);
        setPreview(existingPhoto ? `/uploads/${existingPhoto}` : null);
        const input = document.getElementById('photo-input') as HTMLInputElement | null;
        if (input) input.value = '';
    }

    function removeExistingPhoto() {
        // tandai untuk dihapus saat submit, dan hilangkan preview
        setData('photo', null);
        setData('remove_photo', true);
        setPreview(null);
        setExistingPhoto(null);
        const input = document.getElementById('photo-input') as HTMLInputElement | null;
        if (input) input.value = '';
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(route('teams.update', team.id), {
            forceFormData: true,
            onProgress: (p) => console.log('progress', p),
            onError: (errs) => console.log('errors', errs),
        });
    }

    return (
        <>
            <Head title={`Edit: ${team.name}`} />
            <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-white">
                <div className="mx-auto max-w-3xl px-4 py-10">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold">Edit Anggota</h1>
                            <p className="text-sm text-slate-500">Perbarui data anggota tim.</p>
                        </div>
                        <Link href={route('teams.index')} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                            <ArrowLeft className="h-4 w-4" />
                            Kembali
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit} encType="multipart/form-data" className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm">
                        <div className="space-y-6">
                            {/* Foto */}
                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Foto</label>
                                <div className="flex flex-col gap-4 md:flex-row">
                                    <div className="grid h-[220px] w-full max-w-[300px] place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 md:h-[260px]">
                                        {preview ? (
                                            <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="flex flex-col items-center text-slate-500">
                                                <ImageIcon className="mb-2 h-7 w-7 opacity-70" />
                                                <span className="text-xs">Tidak ada foto</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 space-y-3">
                                        <label htmlFor="photo-input" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-[#1f4ea3] text-white px-3.5 py-2.5 text-sm cursor-pointer">
                                            <Upload className="h-4 w-4" />
                                            Pilih Foto Baru
                                        </label>
                                        <input id="photo-input" type="file" accept="image/png,image/jpeg,image/jpg,image/webp" onChange={onPhotoChange} className="hidden" />

                                        <div className="flex items-center gap-2">
                                            <button type="button" onClick={clearNewPhoto} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                                                <X className="h-4 w-4" /> Batal Ganti
                                            </button>

                                            {existingPhoto && !data.photo && (
                                                <button type="button" onClick={removeExistingPhoto} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                                                    Hapus Foto Lama
                                                </button>
                                            )}

                                            {progress && (
                                                <div className="flex items-center gap-2">
                                                    <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-100">
                                                        <div className="h-full rounded-full" style={{ width: `${progress.percentage}%`, background: ACCENT }} />
                                                    </div>
                                                    <span className="text-xs text-slate-500">{progress.percentage}%</span>
                                                </div>
                                            )}
                                        </div>

                                        <p className="text-xs text-slate-500">Maks. 4MB. JPG, PNG, WEBP.</p>
                                        {errors.photo && <p className="text-sm text-red-600">{errors.photo}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Nama / Jabatan */}
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Nama</label>
                                    <input value={data.name} onChange={(e) => setData('name', e.target.value)} className={inputBase} />
                                    {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Jabatan</label>
                                    <input value={data.designation} onChange={(e) => setData('designation', e.target.value)} className={inputBase} />
                                </div>
                            </div>

                            {/* Komsat / Divisi */}
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Komsat</label>
                                    <Select options={komsats.map((k: any) => ({ value: k.id, label: k.nama }))} value={data.komsat_id} onChange={(v) => setData('komsat_id', String(v))} placeholder="-- Pilih Komsat --" />
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Divisi</label>
                                    <Select options={divisis.map((d: any) => ({ value: d.id, label: d.nama }))} value={data.divisi_id} onChange={(v) => setData('divisi_id', String(v))} placeholder="-- Pilih Divisi --" />
                                </div>
                            </div>

                            {/* Kontak & lain */}
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Email</label>
                                    <input value={data.email} onChange={(e) => setData('email', e.target.value)} className={inputBase} />
                                </div>
                                <div>
                                    <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Telepon</label>
                                    <input value={data.phone} onChange={(e) => setData('phone', e.target.value)} className={inputBase} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Website</label>
                                <input value={data.website} onChange={(e) => setData('website', e.target.value)} className={inputBase} />
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Sosial Media</label>
                                <div className="grid gap-4 md:grid-cols-3">
                                    {['facebook', 'twitter', 'linkedin', 'youtube', 'instagram'].map((s) => (
                                        <div key={s}>
                                            <input value={data[s as keyof typeof data] as string} onChange={(e) => setData(s as keyof typeof data, e.target.value)} className={inputBase} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Detail</label>
                                <textarea value={data.detail} onChange={(e) => setData('detail', e.target.value)} rows={5} className={`${inputBase} resize-y`} />
                            </div>

                            <div className="pt-2">
                                <button type="submit" disabled={processing} className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-white" style={{ background: ACCENT }}>
                                    {processing && <Loader2 className="h-4 w-4 animate-spin" />}
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </div>
                    </form>

                </div>
            </div>
        </>
    );
}
