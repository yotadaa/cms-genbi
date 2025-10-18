import React from 'react';
import { useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Image as ImageIcon, Upload, X, Loader2 } from 'lucide-react';
import Select from '@/components/ui/Select';

type Komsat = { id: number; nama: string };
type Divisi = { id: number; nama: string };

const ACCENT = '#1f4ea3';

// util class
const inputBase =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[15px] shadow-sm/25 ' +
    'placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-[color:rgba(31,78,163,0.15)] focus:border-[color:#1f4ea3] ' +
    'transition';

const labelBase = 'block text-[13px] font-medium text-slate-700 mb-1.5';

const helpText = 'text-xs text-slate-500';

export default function TeamsCreate({
    komsats = [],
    divisis = [],
}: {
    komsats: Komsat[];
    divisis: Divisi[];
}) {
    const { data, setData, post, processing, errors, progress } = useForm({
        name: '',
        designation: '',
        detail: '',
        phone: '',
        email: '',
        website: '',
        facebook: '',
        twitter: '',
        linkedin: '',
        youtube: '',
        instagram: '',
        komsat_id: '',
        divisi_id: '',
        photo: null as File | null,
    });

    const [preview, setPreview] = React.useState<string | null>(null);

    function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        console.log(file)
        setData('photo', file);
        if (preview) URL.revokeObjectURL(preview);
        setPreview(file ? URL.createObjectURL(file) : null);
    }

    function clearPhoto() {
        setData('photo', null);
        if (preview) URL.revokeObjectURL(preview);
        setPreview(null);
        const input = document.getElementById('photo-input') as HTMLInputElement | null;
        if (input) input.value = '';
    }

    React.useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!data.photo) {
            alert('Nomor telepon wajib diisi');
            return;
        }
        console.log("data: ", data);
        post(route('teams.store'), {
            forceFormData: true, // ← pastikan kirim sebagai multipart
            onError: (errs) => console.log('upload errors', errs),
            onProgress: (p) => console.log('progress', p),
        });
    }
    return (
        <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-white">
            <div className="mx-auto max-w-3xl px-4 py-10">
                {/* Header */}
                <div
                    className="mb-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                    style={{ boxShadow: '0 6px 24px -10px rgba(31,78,163,0.18)' }}
                >
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-slate-800">Tambah Anggota</h1>
                        <p className="text-sm text-slate-500">Isi data tim dengan rapi, unggah foto, lalu simpan.</p>
                    </div>
                    <div
                        className="h-9 w-9 rounded-full"
                        style={{ background: ACCENT, boxShadow: '0 8px 20px -8px rgba(31,78,163,0.7)' }}
                        aria-hidden
                    />
                </div>

                {/* Card */}
                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-sm"
                    style={{ boxShadow: '0 10px 30px -12px rgba(31,78,163,0.12)' }}
                    encType="multipart/form-data" // ← ini opsional tapi bagus untuk eksplisit                    
                >
                    <div className="space-y-6">
                        {/* Foto */}
                        <div>
                            <label className={labelBase}>Foto</label>
                            <div className="flex flex-col gap-4 md:flex-row">
                                <div className="grid h-[220px] w-full max-w-[300px] place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 md:h-[260px]">
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex flex-col items-center text-slate-500">
                                            <ImageIcon className="mb-2 h-7 w-7 opacity-70" />
                                            <span className="text-xs">Belum ada foto</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 space-y-3">
                                    <label
                                        htmlFor="photo-input"
                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-[#1f4ea3] text-white font-medium px-3.5 py-2.5 text-sm  hover:bg-[#1f4ea3]/50 transition-all duration-500 ease-in-out active:scale-[0.99] cursor-pointer"
                                        style={{ borderColor: '#d2d8e1' }}
                                    >
                                        <Upload className="h-4 w-4" />
                                        Pilih Foto
                                    </label>
                                    <input
                                        id="photo-input"
                                        type="file"
                                        accept="image/png,image/jpeg,image/jpg,image/webp"
                                        onChange={onPhotoChange}
                                        className="hidden"
                                    />
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={clearPhoto}
                                            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                            style={{ borderColor: '#d2d8e1' }}
                                        >
                                            <X className="h-4 w-4" />
                                            Hapus Foto
                                        </button>
                                        {progress && (
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-100">
                                                    <div
                                                        className="h-full rounded-full"
                                                        style={{
                                                            width: `${progress.percentage}%`,
                                                            background: ACCENT,
                                                        }}
                                                    />
                                                </div>
                                                <span className="text-xs text-slate-500">{progress.percentage}%</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className={helpText}>Maks. 2MB. Format: JPG, PNG, WEBP.</p>
                                    {errors.photo && <p className="text-sm text-red-600">{errors.photo}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Nama & Jabatan */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className={labelBase}>Nama</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className={inputBase}
                                    placeholder="Nama lengkap"
                                    aria-invalid={!!errors.name}
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>
                            <div>
                                <label className={labelBase}>Jabatan</label>
                                <input
                                    type="text"
                                    value={data.designation}
                                    onChange={(e) => setData('designation', e.target.value)}
                                    className={inputBase}
                                    placeholder="Contoh: Ketua Divisi"
                                />
                            </div>
                        </div>

                        {/* Komsat & Divisi */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Komsat</label>
                                <Select
                                    options={komsats.map((k) => ({ value: k.id, label: k.nama }))}
                                    value={data.komsat_id}
                                    onChange={(v) => setData('komsat_id', String(v))}
                                    placeholder="-- Pilih Komsat --"
                                    name="komsat_id"
                                    error={errors.komsat_id as string}
                                    ariaLabel="Pilih komsat"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-medium text-slate-700 mb-1.5">Divisi</label>
                                <Select
                                    options={divisis.map((d) => ({ value: d.id, label: d.nama }))}
                                    value={data.divisi_id}
                                    onChange={(v) => setData('divisi_id', String(v))}
                                    placeholder="-- Pilih Divisi --"
                                    name="divisi_id"
                                    error={errors.divisi_id as string}
                                    ariaLabel="Pilih divisi"
                                />
                            </div>
                        </div>

                        {/* Kontak */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className={labelBase}>Email</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={inputBase}
                                    placeholder="email@domain.com"
                                />
                            </div>
                            <div>
                                <label className={labelBase}>Telepon</label>
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className={inputBase}
                                    placeholder="08xxxxxxxxxx"
                                />
                            </div>
                        </div>

                        {/* Website */}
                        <div>
                            <label className={labelBase}>Website</label>
                            <input
                                type="text"
                                value={data.website}
                                onChange={(e) => setData('website', e.target.value)}
                                className={inputBase}
                                placeholder="https://contoh.com"
                            />
                        </div>

                        {/* Sosial Media */}
                        <div>
                            <label className={labelBase}>Sosial Media</label>
                            <div className="grid gap-4 md:grid-cols-3">
                                {['facebook', 'twitter', 'linkedin', 'youtube', 'instagram'].map((sosmed) => (
                                    <div key={sosmed}>
                                        <input
                                            type="text"
                                            value={data[sosmed as keyof typeof data] as string}
                                            onChange={(e) => setData(sosmed as keyof typeof data, e.target.value)}
                                            className={inputBase}
                                            placeholder={sosmed[0].toUpperCase() + sosmed.slice(1)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Detail */}
                        <div>
                            <label className={labelBase}>Detail</label>
                            <textarea
                                value={data.detail}
                                onChange={(e) => setData('detail', e.target.value)}
                                rows={5}
                                className={`${inputBase} resize-y`}
                                placeholder="Deskripsi singkat tentang anggota tim…"
                            />
                        </div>

                        {/* Submit */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-white transition active:scale-[0.99] disabled:opacity-60"
                                style={{
                                    background: ACCENT,
                                    boxShadow: '0 10px 24px -12px rgba(31,78,163,0.6)',
                                }}
                            >
                                {processing && <Loader2 className="h-4 w-4 animate-spin" />}
                                {processing ? 'Menyimpan...' : 'Simpan'}
                            </button>
                        </div>
                    </div>
                </form>

                {/* Footer tip */}
                <p className="mt-4 text-center text-xs text-slate-500">
                    Tip: pastikan link sosmed menggunakan URL lengkap agar mudah diklik.
                </p>
            </div>
        </div>
    );
}
