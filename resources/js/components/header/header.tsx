import React, { useState, useEffect } from "react";
import {
    Mail,
    Phone,
    Search,
    Menu,
    X,
    Youtube,
    Instagram,
    MessageCircle,
} from "lucide-react";

/**
 * SiteHeader
 * - Top blue info bar (socials left, email & phone right)
 * - Main nav with centered menu, left logo, right search (visual expand)
 * - Responsive: collapses into mobile sheet
 *
 * Requirements: Tailwind CSS + lucide-react
 */

import crown from "./crown.png";

export default function SiteHeader() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const nav = [
        { label: "HOME", href: "https://genbijambi.com" },
        { label: "ABOUT", href: "https://genbijambi.com/about" },
        { label: "TEAM", href: "https://genbijambi.com/team" },
        { label: "PRESTASI", href: "/prestasi" },
        { label: "PAGE", href: "#" },
        { label: "NEWS", href: "/news" },
        { label: "CONTACT", href: "https://genbijambi.com/contact" },
    ];

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/70 shadow-sm">
            {/* Top Bar */}
            <div className="bg-[#1f4ea3] text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
                    {/* Socials left */}
                    <div className="hidden md:flex items-center gap-3">
                        <SocialDot ariaLabel="Pinterest" className="bg-[#E60023]">
                            {/* Pinterest logo (inline path) */}
                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.57 2 3 5.77 3 9.74c0 1.89 1.05 4.26 2.73 5.02.26.12.4.07.46-.18.04-.19.28-1.13.38-1.57.04-.15.02-.27-.1-.41-.55-.67-.98-1.9-.98-3.04 0-2.94 2.36-5.79 6.36-5.79 3.46 0 5.95 2.19 5.95 5.34 0 3.68-1.83 6.23-4.2 6.23-1.31 0-2.3-1.08-1.98-2.41.38-1.6 1.11-3.33 1.11-4.49 0-1.04-.56-1.9-1.7-1.9-1.35 0-2.43 1.4-2.43 3.28 0 1.2.41 2.01.41 2.01l-1.66 7.01c-.49 2.07-.07 4.61-.04 4.86.02.06.03.06.08.03.03-.04.45-1.15.61-1.76.22-.83 1.4-5.54 1.4-5.54.69 1.31 2.7 2.46 4.83 2.46 3.18 0 5.63-2.83 5.63-6.95C21 6.14 17.4 2 12.04 2z" /></svg>
                        </SocialDot>
                        <SocialDot ariaLabel="YouTube" className="bg-[#FF0000]"><Youtube className="h-3.5 w-3.5" /></SocialDot>
                        <SocialDot ariaLabel="Instagram" className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"><Instagram className="h-3.5 w-3.5" /></SocialDot>
                        <SocialDot ariaLabel="WhatsApp" className="bg-[#25D366]"><MessageCircle className="h-3.5 w-3.5" /></SocialDot>
                    </div>

                    {/* Email & phone right */}
                    <div className="ml-auto flex items-center gap-4 text-sm">
                        <a href="mailto:genbijambibi@gmail.com" className="inline-flex items-center gap-2 text-white/95 hover:text-white">
                            <Mail className="h-4 w-4" /> genbijambibi@gmail.com
                        </a>
                        <span className="hidden h-4 w-px bg-white/40 md:block" />
                        <a href="tel:082280226716" className="hidden md:inline-flex items-center gap-2 text-white/95 hover:text-white">
                            <Phone className="h-4 w-4" /> 082280226716
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Nav */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3">
                        <img
                            src="https://genbijambi.com/public/uploads/logo.png"
                            alt="GenBI Provinsi Jambi"
                            className="h-10 w-auto"
                            loading="eager"
                            decoding="async"
                        />
                    </a>

                    {/* Desktop nav center */}
                    <nav className="hidden md:flex items-center gap-7">
                        {nav.map((item) => {
                            if (item.label.toLowerCase() === "prestasi") {
                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className="text-[13px] flex items-center gap-1 font-semibold tracking-wide text-slate-800 hover:text-[#1f4ea3]"
                                    >
                                        {item.label} <img src={crown} className="h-6 w-6" alt="crown-logo" />
                                    </a>
                                )
                            }
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="text-[13px] font-semibold tracking-wide text-slate-800 hover:text-[#1f4ea3]"
                                >
                                    {item.label}
                                </a>
                            )
                        })}
                    </nav>

                    {/* Right: search + mobile menu */}
                    <div className="relative flex items-center gap-2">
                        {/* Search trigger */}
                        <button
                            aria-label="Search"
                            aria-expanded={searchOpen}
                            onClick={() => setSearchOpen((v) => !v)}
                            className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:text-[#1f4ea3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4ea3]/50 ${searchOpen ? 'bg-slate-100' : ''}`}
                        >
                            <Search className="h-5 w-5" />
                        </button>

                        {/* Expanding search panel (visual only) */}
                        <div
                            className={`absolute right-12 top-1/2 -translate-y-1/2 origin-right transition-all duration-200 ${searchOpen ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-95'
                                }`}
                        >
                            <form
                                onSubmit={(e) => e.preventDefault()}
                                className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
                            >
                                <input
                                    autoFocus
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search..."
                                    className="w-56 px-3 py-2 text-sm outline-none placeholder:text-slate-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                                    aria-label="Close search"
                                    className="grid h-9 w-9 place-items-center text-slate-500 hover:text-slate-700"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </form>
                        </div>

                        {/* Mobile menu toggle */}
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 md:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile sheet */}
            <div
                className={`fixed inset-0 z-[99999] h-screen w-screen top-0 transform transition-all duration-300 ease-in-out ${mobileOpen ? "left-0" : "-left-full"} `}
                role="dialog"
                aria-modal
            >
                {/* Overlay */}
                <div
                    className={`absolute z-[99999] bg-black/40 transition-opacity duration-300`}
                    onClick={() => setMobileOpen(false)}
                />

                {/* Panel kiri (slide-in) */}
                <div
                    className={`absolute left-0 top-0 h-full w-[280px] max-w-[85%] bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out`}
                >
                    {/* Header panel */}
                    <div className="flex items-center justify-between border-b px-4 py-3">
                        <a href="/" className="flex items-center gap-2">
                            <img
                                src="https://genbijambi.com/public/uploads/logo.png"
                                alt="GenBI Provinsi Jambi"
                                className="h-8 w-auto"
                            />
                        </a>
                        <button
                            onClick={() => setMobileOpen(false)}
                            aria-label="Close navigation"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-slate-100"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Nav list */}
                    <nav className="flex flex-col gap-1 p-3 bg-white">
                        {nav.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

        </header >
    );
}

function SocialDot({ children, className = "", ariaLabel }: { children: React.ReactNode; className?: string; ariaLabel: string }) {
    return (
        <span
            aria-label={ariaLabel}
            className={`inline-grid h-7 w-7 place-items-center rounded-full text-white shadow-sm ring-1 ring-black/5 ${className}`}
        >
            {children}
        </span>
    );
}
