import TemplatePage from '@/components/template/page';
import { Head, Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { Grid3X3, LayoutList, ChevronLeft, ChevronRight } from 'lucide-react';
import { route } from 'ziggy-js';

type NewsItem = {
    news_id: number;
    news_title: string;
    news_date: string;
    photo: string;
    category_id: number;
    // optional kalau nanti ada
    news_content_short?: string;
    category_name?: string;
};

type Pagination<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
};

type Props = { items: Pagination<NewsItem> };

// === view modes ===
type ViewMode = 1 | 2 | 3 | 4;

const PLACEHOLDER_CARD = 'https://picsum.photos/640/360';

export default function Index({ items }: Props) {
    const [view, setView] = useState<ViewMode>(2);

    // remember choice
    useEffect(() => {
        const saved = localStorage.getItem('news.view');
        if (saved && ['1', '2', '3', '4'].includes(saved)) {
            setView(parseInt(saved, 10) as ViewMode);
        }
    }, []);
    useEffect(() => {
        localStorage.setItem('news.view', String(view));
    }, [view]);

    const gridCols = useMemo(() => {
        if (view === 2) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'; // overlay cards 3 kolom
        if (view === 4) return 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'; // padat
        return 'grid-cols-1';
    }, [view]);

    return (
        <TemplatePage>
            <div className="px-4 sm:px-6 lg:px-8 py-8 lg:max-w-7xl w-full mx-auto">
                <Head title="Berita GenBI - Official GenBI Jambi" />

                {/* Header + view switcher */}
                <div className="mb-6 relative flex items-center justify-center">
                    {/* Judul */}
                    <h1 className="text-3xl font-serif leading-tight tracking-tight font-bold">Berita GenBI</h1>

                    {/* Tombol di kanan */}
                    <div className="absolute right-0 inline-flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                        <SwitchBtn
                            onClick={() => setView(1)}
                            active={view === 1}
                            title="List 2 kolom (gambar kiri)"
                        >
                            <LayoutList className="h-4 w-4" />
                        </SwitchBtn>
                        <SwitchBtn
                            onClick={() => setView(2)}
                            active={view === 2}
                            title="Overlay Cards (3 kolom)"
                        >
                            <Grid3X3 className="h-4 w-4" />
                        </SwitchBtn>
                    </div>
                </div>


                {/* VIEW RENDER */}
                {view === 1 && (
                    // LIST 2 kolom: gambar kiri, teks kanan (max width fokus)
                    <ul className="mx-auto space-y-8">
                        {items.data.map((it) => (
                            <li key={it.news_id} className="group">
                                <Link href={route('news.show', { id: it.news_id })} className="block">
                                    <div className="flex gap-4 border-b border-slate-300 bg-white p-4 transition hover:shadow-md">
                                        <div className="w-1/2 lg:w-[500px] md:w-1/3 h-[300px]">
                                            <img
                                                src={"https://genbijambi.com/public/uploads/" + it.photo}
                                                alt={it.news_title}
                                                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="w-1/2 lg:w-[500px] md:w-2/3 flex flex-col justify-start">
                                            <div className="text-base uppercase tracking-wide text-slate-500">
                                                <span className='border border-blue-400 text-blue-500 font-bold rounded px-2 py-1'>{it.category_name}</span> {formatDate(it.news_date)}
                                            </div>
                                            <h2 className="mt-1 text-2xl font-semibold font-serif leading-tight tracking-tight text-slate-900 group-hover:text-indigo-700">
                                                {it.news_title}
                                            </h2>
                                            <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                                                {it.news_content_short ?? 'Deskripsi singkat dummy untuk berita ini.'}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                {view === 2 && (
                    // GRID overlay cards 3 kolom
                    <div className={`flex flex-wrap gap-2 justify-center `}>
                        {items.data.map((it) => (
                            <CardOverlay key={it.news_id} item={it} />
                        ))}
                    </div>
                )}

                {view === 3 && (
                    // LIST vertikal: [gambar kecil, judul, short]
                    <ul className="space-y-6">
                        {items.data.map((it) => (
                            <ListVerticalItem key={it.news_id} item={it} />
                        ))}
                    </ul>
                )}

                {view === 4 && (
                    // GRID padat
                    <div className={`grid ${gridCols} gap-x-8 gap-y-12`}>
                        {items.data.map((it) => (
                            <CardCompact key={it.news_id} item={it} dense />
                        ))}
                    </div>
                )}

                {/* Pagination — ala kotak-kotak */}
                <div className="mt-12 flex items-center justify-center gap-3">
                    {items.links.map((l, i) => {
                        const disabled = !l.url;
                        const active = l.active;

                        // cek apakah label berupa prev/next
                        const isPrev = l.label.includes("«") || l.label.toLowerCase().includes("previous");
                        const isNext = l.label.includes("»") || l.label.toLowerCase().includes("next");

                        return (
                            <Link
                                key={i}
                                href={l.url ?? "#"}
                                className={[
                                    "border border-sky-600 w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition",
                                    active ? "bg-gradient-to-b from-sky-500 to-blue-700 text-white font-bold" : "border-slate-900 text-slate-900 hover:bg-slate-900/5",
                                    disabled ? "pointer-events-none opacity-40" : "",
                                ].join(" ")}
                            >
                                {isPrev ? (
                                    <ChevronLeft className="h-4 w-4" />
                                ) : isNext ? (
                                    <ChevronRight className="h-4 w-4" />
                                ) : (
                                    <span dangerouslySetInnerHTML={{ __html: l.label }} />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </TemplatePage>
    );
}

/* ---------------- components ---------------- */

function CardOverlay({ item }: { item: NewsItem }) {
    return (
        <Link href={route('news.show', { id: item.news_id })} className="h-[400px] w-[400px]">
            <article className="group relative w-full h-full overflow-hidden rounded shadow-sm py-5">
                {/* image */}
                <img
                    src={"https://genbijambi.com/public/uploads/" + item.photo}
                    alt={item.news_title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                />

                {/* gradient overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/100 via-black/50 to-transparent" />

                {/* text overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white h-2/5 flex flex-col justify-between transition-all duration-300 ease-in-out group-hover:h-2/4">
                    <div>
                        <h3 className="font-serif text-lg font-semibold leading-tight tracking-tight ">
                            {item.news_title}
                        </h3>
                        <p className="mt-1 text-sm text-white/90 line-clamp-2 group-hover:line-clamp-none drop-shadow transition-all duration-300 ease-in-out">
                            {item.news_content_short ?? "Short deskripsi singkat berita…"}
                        </p>
                    </div>

                    <div className=''>
                        <span className="font-extrabold text-sm border border-white inline-block px-2 py-1 rounded bg-black/50 group-hover:bg-white/20">
                            {item.category_name}
                        </span>
                    </div>
                </div>
            </article>
        </Link>

    );
}

function ListVerticalItem({ item }: { item: NewsItem }) {
    return (
        <Link href={route('news.show', { id: item.news_id })} className="block group">
            <article className="grid grid-cols-[96px,1fr] gap-4 border-b border-slate-200 pb-4">
                <div className="h-24 w-24 overflow-hidden rounded bg-slate-200">
                    <img
                        src={PLACEHOLDER_CARD}
                        alt={item.news_title}
                        className="h-full w-full object-cover transition group-hover:scale-[1.03]"
                        loading="lazy"
                    />
                </div>
                <div>
                    <div className="text-[11px] uppercase tracking-wide text-slate-500">
                        {formatDate(item.news_date)}
                    </div>
                    <h3 className="mt-1 text-[17px] font-semibold leading-snug text-slate-900 group-hover:text-indigo-700">
                        {item.news_title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                        {item.news_content_short ?? 'Short deskripsi singkat berita…'}
                    </p>
                </div>
            </article>
        </Link>
    );
}

function CardCompact({ item, dense }: { item: NewsItem; dense?: boolean }) {
    return (
        <Link href={route('news.show', { id: item.news_id })} className="block group">
            <article className="w-full">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className={`${dense ? 'aspect-[4/3]' : 'aspect-[16/10]'} w-full bg-slate-100`}>
                        <img
                            src={PLACEHOLDER_CARD}
                            alt={item.news_title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                            loading="lazy"
                        />
                    </div>
                </div>
                <div className="mt-3">
                    <div className="text-[10px] uppercase tracking-wide text-slate-500">{formatDate(item.news_date)}</div>
                    <h3 className="mt-1 text-[17px] font-semibold leading-snug text-slate-900 group-hover:text-indigo-700">
                        {item.news_title}
                    </h3>
                </div>
            </article>
        </Link>
    );
}

function SwitchBtn({
    children,
    active,
    onClick,
    title,
}: {
    children: React.ReactNode;
    active?: boolean;
    onClick: () => void;
    title?: string;
}) {
    return (
        <button
            type="button"
            title={title}
            onClick={onClick}
            className={[
                'inline-flex h-9 min-w-9 items-center justify-center px-3 text-sm',
                active ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50',
            ].join(' ')}
        >
            {children}
        </button>
    );
}

function formatDate(d: string) {
    try {
        const date = new Date(d);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
        return d;
    }
}
