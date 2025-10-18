import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Search, Users, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import Select from '@/components/ui/Select';
import { route } from 'ziggy-js';
import TeamCard, { TeamItem } from './TeamCard';

type Komsat = { id: number; nama: string };
type Divisi = { id: number; nama: string };

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PageProps = {
    items: {
        data: TeamItem[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        q: string;
        komsat_id: string | number | '';
        divisi_id: string | number | '';
        per_page: number;
    };
    komsats: Komsat[];
    divisis: Divisi[];
};

const ACCENT = '#1f4ea3';

export default function TeamIndex() {
    const { items, filters, komsats, divisis } = usePage<PageProps>().props;

    const [q, setQ] = React.useState(filters.q ?? '');
    const [komsatId, setKomsatId] = React.useState<string | number | ''>(filters.komsat_id ?? '');
    const [divisiId, setDivisiId] = React.useState<string | number | ''>(filters.divisi_id ?? '');
    const [perPage, setPerPage] = React.useState<number>(filters.per_page ?? 12);

    // debounce search
    React.useEffect(() => {
        const t = setTimeout(() => {
            submit();
        }, 400);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [q]);

    function submit(extra?: Record<string, any>) {
        const params = {
            q,
            komsat_id: komsatId || '',
            divisi_id: divisiId || '',
            per_page: perPage,
            ...extra,
        };
        router.get(route('teams.index'), params, { preserveState: true, replace: true });
    }

    function resetFilters() {
        setQ('');
        setKomsatId('');
        setDivisiId('');
        setPerPage(12);
        submit({ q: '', komsat_id: '', divisi_id: '', per_page: 12 });
    }

    return (
        <>
            <Head title="Daftar Team" />
            <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 to-white">
                <div className="mx-auto max-w-6xl px-4 py-8 shadow-xl ">
                    {/* Header */}
                    <div
                        className="mb-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-[#1f4ea3] to-sky-600 p-5 shadow-[#1f4ea3] shadow-sm md:flex-row md:items-center md:justify-between"
                        style={{ boxShadow: '0 8px 26px -12px rgba(31,78,163,0.12)' }}
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className="bg-white grid h-10 w-10 place-items-center rounded-xl text-[#1f4ea3]"
                                style={{ boxShadow: '0 10px 24px -14px rgba(31,78,163,0.6)' }}
                            >
                                <Users className="h-5 w-5" />
                            </div>
                            <div>
                                <h1 className="text-xl font-semibold text-white">Teams</h1>
                                <p className="text-sm text-white">Kelola dan cari anggota tim.</p>
                            </div>
                        </div>

                        {/* Search + Button */}
                        <div className="flex w-full items-center gap-3 md:w-auto">
                            <div className="relative w-full md:w-80 ">
                                <input
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                    placeholder="Cari nama atau jabatan…"
                                    className="w-full rounded-xl border  bg-white px-10 py-2.5 text-[15px] shadow-sm/25 placeholder:text-slate-400 focus:border-[color:#1f4ea3] focus:outline-none focus:ring-4 focus:ring-[color:rgba(31,78,163,0.15)]"
                                    style={{ borderColor: ACCENT }}
                                />
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#1f4ea3]" />
                            </div>

                            <Link
                                href={route('teams.create')} // NOTE: gunakan 'teams.create' sesuai rute kamu
                                className="inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#1f4ea3] active:scale-[0.99] bg-white hover:bg-white/70  transition-all duration-500 ease-in-out"
                                style={{ boxShadow: '0 10px 24px -12px rgba(31,78,163,0.6)' }}
                            >
                                <Plus className="h-4 w-4" />
                                Tambah Member
                            </Link>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="mb-6 grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]">
                        <Select
                            options={komsats.map((k) => ({ value: k.id, label: k.nama }))}
                            value={komsatId}
                            onChange={(v) => {
                                setKomsatId(v);
                                submit({ komsat_id: v });
                            }}
                            placeholder="Filter Komsat"
                            ariaLabel="Filter berdasarkan komsat"
                        />
                        <Select
                            options={divisis.map((d) => ({ value: d.id, label: d.nama }))}
                            value={divisiId}
                            onChange={(v) => {
                                setDivisiId(v);
                                submit({ divisi_id: v });
                            }}
                            placeholder="Filter Divisi"
                            ariaLabel="Filter berdasarkan divisi"
                        />
                        {/* Per page */}
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-600">Tampilkan</span>
                            <Select
                                options={[6, 12, 24, 48].map((n) => ({ value: n, label: `${n}` }))}
                                value={perPage}
                                onChange={(v) => {
                                    const vv = Number(v);
                                    setPerPage(vv);
                                    submit({ per_page: vv });
                                }}
                                placeholder="Per halaman"
                                ariaLabel="Jumlah item per halaman"
                            />
                        </div>
                        <button
                            onClick={resetFilters}
                            className="rounded-xl border px-3.5 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                            style={{ borderColor: '#d2d8e1' }}
                        >
                            Reset
                        </button>
                    </div>

                    {/* Grid */}
                    {items.data.length === 0 ? (
                        <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                            Tidak ada data yang cocok dengan filter.
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {items.data.map((t) => (
                                <TeamCard key={t.id} item={t} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <div className="text-sm text-slate-500">
                            Halaman {items.current_page} dari {items.last_page} • Total {items.total}
                        </div>
                        <div className="flex items-center gap-2">
                            <PaginationLinkEl link={items.links.find((l) => l.label.includes('Prev'))} icon="prev" />
                            {/* nomor */}
                            <div className="hidden gap-1 md:flex">
                                {items.links
                                    .filter((l) => /^\d+$/.test(l.label))
                                    .map((l, i) => (
                                        <Link
                                            key={i}
                                            href={l.url ?? '#'}
                                            className={[
                                                'grid h-9 w-9 place-items-center rounded-md border text-sm',
                                                l.active
                                                    ? 'border-transparent text-white'
                                                    : 'border-slate-300 text-slate-800 hover:bg-slate-50',
                                            ].join(' ')}
                                            style={l.active ? { background: ACCENT, boxShadow: '0 10px 22px -12px rgba(31,78,163,0.45)' } : {}}
                                            dangerouslySetInnerHTML={{ __html: l.label }}
                                        />
                                    ))}
                            </div>
                            <PaginationLinkEl link={items.links.find((l) => l.label.includes('Next'))} icon="next" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}


function PaginationLinkEl({ link, icon }: { link?: PaginationLink; icon: 'prev' | 'next' }) {
    const disabled = !link?.url;
    const Icon = icon === 'prev' ? ChevronLeft : ChevronRight;
    return (
        <Link
            href={link?.url ?? '#'}
            className={[
                'grid h-9 w-9 place-items-center rounded-md border',
                disabled
                    ? 'pointer-events-none border-slate-200 text-slate-300'
                    : 'border-slate-300 text-slate-800 hover:bg-slate-50',
            ].join(' ')}
            aria-disabled={disabled}
        >
            <Icon className="h-5 w-5" />
        </Link>
    );
}
