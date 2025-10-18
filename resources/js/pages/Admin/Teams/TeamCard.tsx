import { MapPin, LayoutGrid, ExternalLink, MoreVertical, Pencil, Info } from 'lucide-react';
import { route } from 'ziggy-js';
import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

export type TeamItem = {
    id: number;
    name: string;
    designation: string | null;
    photo: string | null;
    komsat_id: number | null;
    divisi_id: number | null;
    komsat_relation?: { id: number; nama: string };
    divisi?: { id: number; nama: string };
    facebook?: string | null;
    twitter?: string | null;
    linkedin?: string | null;
    youtube?: string | null;
    instagram?: string | null;
};



export default function TeamCard({ item }: { item: TeamItem }) {
    const socials = [
        { key: 'facebook', url: item.facebook },
        { key: 'twitter', url: item.twitter },
        { key: 'linkedin', url: item.linkedin },
        { key: 'youtube', url: item.youtube },
        { key: 'instagram', url: item.instagram },
    ].filter((s) => !!s.url) as { key: string; url: string }[];

    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const btnRef = useRef<HTMLButtonElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);
    // const ACCENT = '#1f4ea3';

    useEffect(() => {
        function onDoc(e: MouseEvent) {
            if (!menuRef.current) return;
            if (!menuRef.current.contains(e.target as Node)) setOpen(false);
        }
        function onEsc(e: KeyboardEvent) {
            if (e.key === 'Escape') setOpen(false);
        }
        document.addEventListener('mousedown', onDoc);
        document.addEventListener('keydown', onEsc);
        return () => {
            document.removeEventListener('mousedown', onDoc);
            document.removeEventListener('keydown', onEsc);
        };
    }, []);

    function toggleMenu() {
        setOpen((v) => !v);
        requestAnimationFrame(() => listRef.current?.focus());
    }

    function onKeyDown(e: KeyboardEvent<HTMLDivElementlement>) {
        const focusables = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]') ?? []);
        const idx = focusables.indexOf(document.activeElement as HTMLElement);
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            (focusables[idx + 1] ?? focusables[0])?.focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            (focusables[idx - 1] ?? focusables[focusables.length - 1])?.focus();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            btnRef.current?.focus();
        }
    }

    return (
        <div
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:scale-[1.02]"
            style={{ boxShadow: '0 6px 18px -8px rgba(31,78,163,0.2), 0 2px 6px rgba(0,0,0,0.04)' }}
        >
            {/* glow */}
            <div
                className="absolute inset-0 z-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: 'linear-gradient(135deg, rgba(31,78,163,0.15), rgba(255,255,255,0))' }}
            />

            <div className="relative z-10">
                <div className="aspect-[4/3] w-full bg-slate-100">
                    {item.photo ? (
                        <img
                            src={route('home') + '/uploads/' + item.photo}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="grid h-full w-full place-items-center text-slate-400">
                            <LayoutGrid className="h-6 w-6" />
                        </div>
                    )}
                </div>

                <div className="p-4">
                    {/* Title row + kebab menu */}
                    <div className="mb-1 flex items-start justify-between gap-3">
                        <h3 className="truncate text-base font-semibold text-slate-900">{item.name}</h3>

                        {/* Menu */}
                        <div className="relative" ref={menuRef}>
                            <button
                                ref={btnRef}
                                type="button"
                                aria-haspopup="menu"
                                aria-expanded={open}
                                onClick={toggleMenu}
                                className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
                            >
                                <MoreVertical className="h-4.5 w-4.5" />
                            </button>

                            {open && (
                                <div
                                    ref={listRef}
                                    role="menu"
                                    tabIndex={-1}
                                    onKeyDown={onKeyDown}
                                    className="absolute right-0 z-[70] mt-2 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-sm shadow-lg"
                                    style={{ boxShadow: '0 14px 40px -18px rgba(31,78,163,0.25)' }}
                                >
                                    <Link
                                        href={route('teams.show', item.id)} // sesuaikan dengan route detail kamu
                                        role="menuitem"
                                        data-menu-item
                                        className="flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                                    >
                                        <Info className="h-4 w-4 text-slate-500" />
                                        Detail
                                    </Link>
                                    <Link
                                        href={route('teams.edit', item.id)} // sesuaikan dengan route edit kamu
                                        role="menuitem"
                                        data-menu-item
                                        className="flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                                    >
                                        <Pencil className="h-4 w-4" />
                                        Edit
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* subtitle */}
                    <p className="line-clamp-1 text-sm text-slate-600">{item.designation || '—'}</p>

                    {/* chips */}
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                        {item.komsat_relation?.nama && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-50 px-2 py-0.5">
                                <MapPin className="h-3.5 w-3.5" />
                                {item.komsat_relation.nama} {item?.divisi?.nama}
                            </span>
                        )}
                        {item.divisi?.nama && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-50 px-2 py-0.5">
                                {item.divisi.nama}
                            </span>
                        )}
                    </div>

                    {/* socials */}
                    {socials.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.key}
                                    href={s.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-700 transition hover:bg-[rgba(31,78,163,0.05)] hover:text-[color:#1f4ea3]"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    {s.key}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
