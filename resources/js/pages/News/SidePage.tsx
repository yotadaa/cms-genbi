// src/components/news/SidebarRight.tsx
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import * as React from 'react';

export type CategoryItem = {
    category_id: number | string;
    category_name: string;
};

export type LatestItem = {
    news_id: number | string;
    news_title: string;
    news_date?: string; // ISO or yyyy-mm-dd
    photo?: string;     // relative path or absolute URL
};

export type SidebarRightProps = {
    className?: string;
    categories: CategoryItem[];
    latest: LatestItem[];
    imageBase?: string;        // e.g. "https://genbijambi.com/public/uploads"
    placeholderImage?: string; // e.g. "/img/placeholder-thumb.jpg"
};

function clsx(...parts: Array<string | false | null | undefined>) {
    return parts.filter(Boolean).join(' ');
}

function toIDShortDate(s?: string) {
    if (!s) return '';
    const d = new Date(s);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

function isAbsoluteUrl(u: string) {
    return /^https?:\/\//i.test(u);
}

function resolveImage({
    photo,
    imageBase,
    placeholderImage,
}: {
    photo?: string;
    imageBase?: string;
    placeholderImage?: string;
}) {
    if (photo && photo.trim().length) {
        return isAbsoluteUrl(photo)
            ? photo
            : `${(imageBase || '').replace(/\/$/, '')}/${photo.replace(/^\//, '')}`;
    }
    return placeholderImage || '/placeholder.jpg';
}

/**
 * Hook: bikin state "fixed" kalau #main-content terlihat >= 50% di viewport.
 * Width dikunci hanya saat status fixed agar tidak loncat.
 */
/**
 * Fixed kalau progress scroll di dalam #main-content < 75% tinggi konten.
 * - rootId: id elemen yang discroll. Kalau kosong/null, pakai window.
 * - contentId: id elemen #main-content.
 */
function useFixedByScrollProgress(
    rootId: string | null = null,
    contentId: string = 'main-content',
    thresholdPortion: number = 0.75
) {
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const [isFixed, setIsFixed] = React.useState(false);
    const [fixedWidth, setFixedWidth] = React.useState<number | null>(null);

    const measureWidth = React.useCallback(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setFixedWidth(rect.width);
    }, []);

    React.useEffect(() => {
        const rootEl = rootId ? document.getElementById(rootId) : null;
        const contentEl = document.getElementById(contentId);
        if (!contentEl) return;

        // helper: posisi top content relatif ke root scroller
        const getTopRelativeToRoot = () => {
            if (!rootEl) {
                // root = window (viewport)
                const docTop = contentEl.getBoundingClientRect().top; // relatif viewport
                const pageScrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
                const viewportTop = 0; // top viewport
                return docTop + pageScrollTop - viewportTop; // == offsetTop relatif dokumen
            } else {
                // root = elemen scroller
                const contentTop = contentEl.getBoundingClientRect().top;
                const rootTop = rootEl.getBoundingClientRect().top;
                return contentTop - rootTop + rootEl.scrollTop;
            }
        };

        const getRootScrollTop = () => (rootEl ? rootEl.scrollTop : (window.pageYOffset || document.documentElement.scrollTop || 0));

        const onScroll = () => {
            const contentTopRel = getTopRelativeToRoot();          // (2) posisi y #main-content relatif root
            const contentHeight = contentEl.offsetHeight || 1;     // (4) height #main-content
            const rootScrollTop = getRootScrollTop();              // (3) y atas screen view (scrolling)
            // progress: berapa jauh kita sudah masuk ke dalam main-content
            const progress = Math.max(0, Math.min(rootScrollTop - contentTopRel, contentHeight));
            const shouldFix = progress < contentHeight * thresholdPortion; // (5)
            setIsFixed(shouldFix);
        };

        // ukur width awal
        measureWidth();
        // initial compute
        requestAnimationFrame(onScroll);

        const target = rootEl || window;
        target.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            target.removeEventListener('scroll', onScroll as any);
        };
    }, [rootId, contentId, thresholdPortion, measureWidth]);

    // kunci width saat fixed supaya nggak loncat
    React.useEffect(() => {
        if (isFixed) {
            if (fixedWidth == null) requestAnimationFrame(measureWidth);
        } else {
            setFixedWidth(null);
        }
    }, [isFixed, fixedWidth, measureWidth]);

    return { containerRef, isFixed, fixedStyle: fixedWidth ? { width: `${fixedWidth}px` } : undefined };
}


export default function SidebarRight({
    className,
    categories,
    latest,
    imageBase = 'https://genbijambi.com/public/uploads',
    placeholderImage = '/placeholder.jpg',
}: SidebarRightProps) {
    const { containerRef, isFixed, fixedStyle } = useFixedByScrollProgress(null, 'main-content', 0.75);
    React.useEffect(() => {
        console.log(containerRef)
        console.log(isFixed)
        console.log(fixedStyle)

    }, [containerRef, isFixed, fixedStyle])

    return (
        <div
            // ref={containerRef}

            // className={clsx(
            //     'hidden lg:flex right-0 w-1/3 max-w-[300px] px-5 transition-all duration-500 ease-in-out',
            //     isFixed ? 'fixed top-36 left-3/4' : 'static',
            //     className
            // )}
            className={clsx(
                'hidden lg:flex right-0 w-1/3 max-w-[300px] px-5 transition-all duration-500 ease-in-out',
                className
            )}
        >
            <aside className="h-full">
                <div className={clsx(isFixed ? '' : 'sticky top-20', 'h-full')}>
                    <ul className={clsx("mt-4 space-y-4 h-full items-start flex-col justify-center", isFixed ? "hidden" : "flex")}>
                        {/* Kategori */}
                        <div className="flex flex-col gap-3 w-full">
                            <h3 className="text-lg font-serif font-semibold text-slate-800">Kategori</h3>
                            <hr className="border-slate-200" />

                            <ul className="mt-1 flex flex-col gap-2">
                                {categories.map((cat) => (
                                    <li key={cat.category_id}>
                                        <Link
                                            href={`/news/category/${cat.category_id}`}
                                            className="group flex items-center justify-between py-2 text-slate-700 transition-colors duration-200 hover:text-blue-600"
                                        >
                                            <span className="relative text-sm font-medium">
                                                {cat.category_name}
                                                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full" />
                                            </span>
                                            <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Popular */}
                        <h3 className="text-base font-serif font-semibold">Popular</h3>
                        <hr className="border-gray-200" />

                        {latest.slice(0, 3).map((item) => {
                            const imgSrc = resolveImage({ photo: item.photo, imageBase, placeholderImage });
                            return (
                                <li key={item.news_id} className="w-full">
                                    <Link href={`/news/${item.news_id}`} className="flex items-start gap-3 py-2 group">
                                        <div className="h-14 w-20 shrink-0 overflow-hidden rounded">
                                            <img
                                                src={imgSrc}
                                                alt={item.news_title}
                                                className="h-full w-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="text-[13px] leading-snug text-slate-800 group-hover:underline group-hover:text-blue-700 line-clamp-2">
                                                {item.news_title}
                                            </h4>
                                            <span className="mt-1 block text-[12px] text-slate-500">
                                                {toIDShortDate(item.news_date)}
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}

                        {/* Empty states */}
                        {categories.length === 0 && (
                            <li className="text-sm text-slate-500">Kategori belum tersedia.</li>
                        )}
                        {latest.length === 0 && (
                            <li className="text-sm text-slate-500">Belum ada berita populer.</li>
                        )}
                    </ul>
                    <ul
                        ref={containerRef}
                        style={fixedStyle}

                        // className={clsx(
                        //     'hidden lg:flex right-0 w-1/3 max-w-[300px] px-5 transition-all duration-500 ease-in-out',
                        //     isFixed ? 'fixed top-36 left-3/4' : 'static',
                        //     className
                        // )}
                        className={clsx(
                            'mt-4 space-y-4 h-full flex items-start flex-col justify-center',
                            isFixed ? 'fixed top-0 ' : 'static',

                        )}
                    >
                        {/* Kategori */}
                        <div className="flex flex-col gap-3 w-full">
                            <h3 className="text-lg font-serif font-semibold text-slate-800">Kategori</h3>
                            <hr className="border-slate-200" />

                            <ul className="mt-1 flex flex-col gap-2">
                                {categories.map((cat) => (
                                    <li key={cat.category_id}>
                                        <Link
                                            href={`/news/category/${cat.category_id}`}
                                            className="group flex items-center justify-between py-2 text-slate-700 transition-colors duration-200 hover:text-blue-600"
                                        >
                                            <span className="relative text-sm font-medium">
                                                {cat.category_name}
                                                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 group-hover:w-full" />
                                            </span>
                                            <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Popular */}
                        <h3 className="text-base font-serif font-semibold">Popular</h3>
                        <hr className="border-gray-200" />

                        {latest.slice(0, 3).map((item) => {
                            const imgSrc = resolveImage({ photo: item.photo, imageBase, placeholderImage });
                            return (
                                <li key={item.news_id} className="w-full">
                                    <Link href={`/news/${item.news_id}`} className="flex items-start gap-3 py-2 group">
                                        <div className="h-14 w-20 shrink-0 overflow-hidden rounded">
                                            <img
                                                src={imgSrc}
                                                alt={item.news_title}
                                                className="h-full w-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="text-[13px] leading-snug text-slate-800 group-hover:underline group-hover:text-blue-700 line-clamp-2">
                                                {item.news_title}
                                            </h4>
                                            <span className="mt-1 block text-[12px] text-slate-500">
                                                {toIDShortDate(item.news_date)}
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}

                        {/* Empty states */}
                        {categories.length === 0 && (
                            <li className="text-sm text-slate-500">Kategori belum tersedia.</li>
                        )}
                        {latest.length === 0 && (
                            <li className="text-sm text-slate-500">Belum ada berita populer.</li>
                        )}
                    </ul>
                </div>
            </aside>
        </div>
    );
}
