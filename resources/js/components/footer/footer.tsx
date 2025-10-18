import { MapPin, Phone, Mail, Send, ArrowRight, Facebook, Twitter, Instagram, Youtube, Share2, Mail as MailIcon, MessageCircle } from "lucide-react";
import React from "react";

/**
 * ContactSection
 * - Modern, comfy layout inspired by the screenshot
 * - Fixed social media rail on the left
 * - Responsive and accessible
 *
 * Requirements: Tailwind CSS + lucide-react
 */
export default function FooterSection() {
    return (
        <section className="relative w-full bg-white text-slate-800">
            {/* Fixed Social Rail */}
            <aside
                aria-label="Social media links"
                className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 flex-row md:flex-col gap-3"
            >
                <SocialPill href="#" label="Facebook" className="bg-[#1877F2] text-white h-10 w-10">
                    <Facebook className="h-4 w-4" />
                </SocialPill>

                <SocialPill href="#" label="X / Twitter" className="bg-black text-white h-10 w-10">
                    <Twitter className="h-4 w-4" />
                </SocialPill>

                <SocialPill href="#" label="Instagram" className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white h-10 w-10">
                    <Instagram className="h-4 w-4" />
                </SocialPill>

                <SocialPill href="mailto:genbijambibi@gmail.com" label="Email" className="bg-[#EA4335] text-white h-10 w-10">
                    <MailIcon className="h-4 w-4" />
                </SocialPill>

                <SocialPill href="#" label="Share" className="bg-[#25D366] text-white h-10 w-10">
                    <Share2 className="h-4 w-4" />
                </SocialPill>
            </aside>
            <aside
                aria-label="Social media links"
                className="md:hidden flex flex-row fixed bottom-0 left-0 w-full z-50"
            >
                <section className="flex justify-center w-full">
                    <SocialPill href="#" className="bg-[#1877F2] text-white rounded-none w-full h-10">
                        <Facebook className="h-4 w-4" />
                    </SocialPill>

                    <SocialPill href="#" className="bg-black text-white rounded-none w-full h-10">
                        <Twitter className="h-4 w-4" />
                    </SocialPill>

                    <SocialPill href="#" className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-none w-full h-10">
                        <Instagram className="h-4 w-4" />
                    </SocialPill>

                    <SocialPill href="mailto:genbijambibi@gmail.com" className="bg-[#EA4335] text-white rounded-none w-full h-10">
                        <MailIcon className="h-4 w-4" />
                    </SocialPill>

                    <SocialPill href="#" className="bg-[#25D366] text-white rounded-none w-full h-10">
                        <Share2 className="h-4 w-4" />
                    </SocialPill>
                </section>
            </aside>


            {/* CTA band */}
            <div className="relative isolate overflow-hidden">
                <div className="bg-gradient-to-b from-sky-600 to-sky-700 text-white">
                    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
                        <div className="flex flex-col gap-2 items-center">
                            <h2 className="text-2xl font-semibold leading-snug md:text-3xl lg:text-4xl">
                                Mau lebih tau tentang GenBI Jambi? Hubungi saja kontak kami
                            </h2>
                            <div>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-5 py-3 text-slate-800 shadow/30 shadow-lg ring-1 ring-black/5 transition hover:bg-white hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    CONTACT US <ArrowRight className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content block */}
            <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                    {/* Left: org copy & subscribe */}
                    <div>
                        <Header title="GENBI PROVINSI JAMBI" />

                        <p className="mt-4 max-w-prose leading-relaxed  text-slate-600">
                            GenBI Provinsi Jambi Luar Biasa — Together We Are Stronger
                        </p>

                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="mt-8 flex w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ring-1 ring-black/0 focus-within:ring-2 focus-within:ring-[#2f5da1]"
                        >
                            <input
                                type="email"
                                required
                                aria-label="Email address"
                                placeholder="Email Address"
                                className="w-full px-4 py-3 outline-none placeholder:text-slate-400"
                            />
                            <button
                                type="submit"
                                className="grid place-items-center bg-[#2f5da1] px-4 text-white transition hover:bg-[#244a87]"
                                title="Subscribe"
                                aria-label="Subscribe"
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </div>

                    {/* Right: address & contacts */}
                    <div id="contact">
                        <Header title="ADDRESS" />

                        <ul className="mt-4 space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 text-[#2f5da1]"><MapPin className="h-5 w-5" /></span>
                                <p className="leading-relaxed text-slate-600">
                                    Jl. A Yani No.14, Telanaipura, Kec. Telanaipura, Kota Jambi, Jambi 36361
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 text-[#2f5da1]"><Phone className="h-5 w-5" /></span>
                                <p className="leading-relaxed text-slate-600">
                                    Support: 082280226716
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 text-[#2f5da1]"><Mail className="h-5 w-5" /></span>
                                <p className="leading-relaxed text-slate-600">
                                    genbijambibi@gmail.com
                                </p>
                            </li>
                        </ul>

                        <div className="mt-6 flex items-center gap-3">
                            <IconButton
                                label="Pinterest"
                                href="#"
                                className="bg-[#E60023] text-white hover:bg-[#c7011c]"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M12.04 2C6.57 2 3 5.77 3 9.74c0 1.89 1.05 4.26 2.73 5.02.26.12.4.07.46-.18.04-.19.28-1.13.38-1.57.04-.15.02-.27-.1-.41-.55-.67-.98-1.9-.98-3.04 0-2.94 2.36-5.79 6.36-5.79 3.46 0 5.95 2.19 5.95 5.34 0 3.68-1.83 6.23-4.2 6.23-1.31 0-2.3-1.08-1.98-2.41.38-1.6 1.11-3.33 1.11-4.49 0-1.04-.56-1.9-1.7-1.9-1.35 0-2.43 1.4-2.43 3.28 0 1.2.41 2.01.41 2.01l-1.66 7.01c-.49 2.07-.07 4.61-.04 4.86.02.06.03.06.08.03.03-.04.45-1.15.61-1.76.22-.83 1.4-5.54 1.4-5.54.69 1.31 2.7 2.46 4.83 2.46 3.18 0 5.63-2.83 5.63-6.95C21 6.14 17.4 2 12.04 2z"
                                    />
                                </svg>
                            </IconButton>

                            <IconButton
                                label="YouTube"
                                href="#"
                                className="bg-[#FF0000] text-white hover:bg-[#cc0000]"
                            >
                                <Youtube className="h-4 w-4" />
                            </IconButton>

                            <IconButton
                                label="Instagram"
                                href="#"
                                className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white"
                            >
                                <Instagram className="h-4 w-4" />
                            </IconButton>

                            <IconButton
                                label="WhatsApp"
                                href="#"
                                className="bg-[#25D366] text-white hover:bg-[#1da851]"
                            >
                                <MessageCircle className="h-4 w-4" />
                            </IconButton>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

function Header({ title }: { title: string }) {
    return (
        <div>
            <h3 className="font-serif text-xl font-semibold tracking-wide text-slate-900 md:text-2xl">
                {title}
            </h3>
            <div className="mt-2 h-1 w-24 rounded-full bg-[#2f5da1]" />
        </div>
    );
}

function IconButton({
    children,
    href,
    label,
    className = "",
}: {
    children: React.ReactNode;
    href: string;
    label: string;
    className?: string;
}) {
    return (
        <a
            href={href}
            aria-label={label}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shadow-sm transition hover:-translate-y-0.5 ${className}`}
        >
            {children}
        </a>
    );
}

function SocialPill({
    children,
    href,
    label,
    className = "h-10 w-10",
}: {
    children: React.ReactNode;
    href: string;
    label?: string;
    className?: string;
}) {
    return (
        <a
            href={href}
            {...(label ? { "aria-label": label } : {})}
            className={`group relative grid  place-items-center rounded-full shadow-md ring-1 ring-black/5 transition hover:-translate-y-0.5 ${className}`}
        >
            {children}
            <span className="pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 select-none rounded-md bg-slate-900/90 px-2 py-1 text-xs text-white opacity-0 shadow-md transition group-hover:opacity-100">
                {label}
            </span>
        </a>
    );
}
