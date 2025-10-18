// src/components/news/CommentsBox.tsx
import * as React from 'react';
import { format } from 'date-fns';
import { id as localeID } from 'date-fns/locale';
import { SendHorizonal, MessageSquare, X } from 'lucide-react';

export type CommentItem = {
    id: string;
    name?: string;
    text: string;
    createdAt: string;
    pinned?: boolean;
};

export type CommentsBoxProps = {
    initialComments?: CommentItem[];
    onCountChange?: (count: number) => void;
    className?: string;
};

function clsx(...xs: Array<string | false | null | undefined>) {
    return xs.filter(Boolean).join(' ');
}

const MAX_LEN = 1000;
const TABS = [
    { key: 'latest', label: 'Terbaru' },
    { key: 'picked', label: 'Terpilih' },
    { key: 'top', label: 'Terpopuler' },
    { key: 'busy', label: 'Teramai' },
    { key: 'pinned', label: 'Komentar yang disematkan' },
] as const;
type TabKey = typeof TABS[number]['key'];

// ===== Identity helpers =====
type Identity = { name: string; email: string };
const LS_KEY = 'comments.identity.v1';
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function readIdentity(): Identity | null {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return null;
        const obj = JSON.parse(raw) as Identity;
        if (!obj?.name || !obj?.email) return null;
        return obj;
    } catch {
        return null;
    }
}
function saveIdentity(id: Identity) {
    localStorage.setItem(LS_KEY, JSON.stringify(id));
}

export default function CommentsBox({
    initialComments = [],
    onCountChange,
    className,
}: CommentsBoxProps) {
    const [comments, setComments] = React.useState<CommentItem[]>(() =>
        [...initialComments].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    );
    const [text, setText] = React.useState('');
    const [submitting, setSubmitting] = React.useState(false);
    const [activeTab, setActiveTab] = React.useState<TabKey>('latest');

    // identity & modal
    const [identity, setIdentity] = React.useState<Identity | null>(null);
    const [showModal, setShowModal] = React.useState(false);
    const [nickInput, setNickInput] = React.useState('');
    const [emailInput, setEmailInput] = React.useState('');
    const [idErr, setIdErr] = React.useState<string | null>(null);

    React.useEffect(() => {
        setIdentity(readIdentity());
    }, []);

    React.useEffect(() => {
        onCountChange?.(comments.length);
    }, [comments.length, onCountChange]);

    // submit that really pushes comment
    function actuallySubmit() {
        const name = identity?.name?.trim() || 'Anonim';
        const item: CommentItem = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name,
            text: text.trim().slice(0, MAX_LEN),
            createdAt: new Date().toISOString(),
        };
        setComments((prev) => [item, ...prev]);
        setText('');
    }

    // click send from form
    function prepareSubmit(e: React.FormEvent) {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;

        // if no identity, open modal
        if (!identity) {
            setNickInput('');
            setEmailInput('');
            setIdErr(null);
            setShowModal(true);
            return;
        }

        setSubmitting(true);
        actuallySubmit();
        setSubmitting(false);
    }

    // confirm identity from modal
    function confirmIdentity(e: React.FormEvent) {
        e.preventDefault();
        const name = nickInput.trim();
        const email = emailInput.trim();
        if (name.length < 2) {
            setIdErr('Nama minimal 2 karakter.');
            return;
        }
        if (!emailRe.test(email)) {
            setIdErr('Email tidak valid.');
            return;
        }
        const id: Identity = { name, email };
        saveIdentity(id);
        setIdentity(id);
        setShowModal(false);

        // langsung post komentar yang sedang ditulis
        setSubmitting(true);
        actuallySubmit();
        setSubmitting(false);
    }

    // sort/filter “dummy” agar tab terasa hidup
    const visibleComments = React.useMemo(() => {
        switch (activeTab) {
            case 'pinned':
                return comments.filter((c) => c.pinned);
            case 'top':
                return [...comments].sort((a, b) => b.text.length - a.text.length);
            case 'busy':
                return comments;
            case 'picked':
                return comments.filter((c) => c.pinned);
            case 'latest':
            default:
                return comments;
        }
    }, [activeTab, comments]);

    return (
        <section className={clsx('w-full flex flex-col items-center px-10', className)}>
            <section className="w-full max-w-5xl">
                <h3 className="text-lg font-semibold tracking-tight">Komentar</h3>

                {/* Input + tombol */}
                <form onSubmit={prepareSubmit} className="mt-4 lg:w-2/3">
                    <div className="relative rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value.slice(0, MAX_LEN))}
                            rows={3}
                            placeholder="Tulis Komentar"
                            className="w-full resize-none rounded-2xl px-5 py-4 pr-28 text-sm leading-6 text-slate-800 outline-none"
                        />
                        <div className="flex w-full items-center justify-between px-3 pb-3">
                            {/* <button
                                type="button"
                                onClick={() => setShowModal(true)}
                                className="text-xs text-slate-500 underline underline-offset-4"
                            >
                                {identity ? `Ubah identitas (${identity.name})` : 'Atur identitas'}
                            </button> */}
                            <button
                                type="submit"
                                disabled={submitting || text.trim().length === 0}
                                className={clsx(
                                    'flex items-center gap-2 rounded-md bg-[#1f4ea3] px-4 py-2 text-sm font-medium text-white',
                                    'disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110',
                                )}
                                aria-label="Kirim komentar"
                            >
                                Kirim <SendHorizonal className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </form>

                {/* Tabs */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {TABS.map((t) => {
                        const active = activeTab === t.key;
                        return (
                            <button
                                key={t.key}
                                onClick={() => setActiveTab(t.key)}
                                className={clsx(
                                    'rounded-full border px-4 py-2 text-sm transition',
                                    active
                                        ? 'bg-[#1f4ea3] border-[#1f4ea3] text-white'
                                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50',
                                )}
                            >
                                {t.label}
                            </button>
                        );
                    })}
                </div>

                {/* List komentar */}
                <ul className="mt-6 space-y-4 mb-10">
                    {visibleComments.map((c) => (
                        <li key={c.id} className="border border-[#1f4ea3] shadow-md  shadow-[#1f4ea3]/50 w-fit p-3 rounded-2xl max-w-2xl rounded-bl-none">
                            <div className="flex items-center gap-2 mb-2  ">
                                <div className='h-8 w-8 rounded-full bg-[#1f4ea3]/50 border-[#1f4ea3] border'></div>
                                <div className="text-base font-medium text-slate-800">{c.name || 'Anonim'}</div>
                                <time className="text-xs text-slate-500">
                                    {format(new Date(c.createdAt), 'dd MMM yy', { locale: localeID })}
                                </time>
                            </div>
                            <p className="whitespace-pre-line font-normal leading-6 tracking-wide text-slate-800">{c.text}</p>
                        </li>
                    ))}

                    {visibleComments.length === 0 && (
                        <li className="rounded-xl bg-white p-10 text-center">
                            <div className="mx-auto grid place-items-center">
                                <div className="grid h-16 w-16 place-items-center rounded-full bg-slate-100">
                                    <MessageSquare className="h-8 w-8 text-slate-400" />
                                </div>
                            </div>
                            <p className="mt-6 text-base font-semibold text-slate-800">Belum ada komentar.</p>
                            <p className="mt-1 text-sm text-slate-500">Jadilah yang pertama berkomentar di sini</p>
                        </li>
                    )}
                </ul>
            </section>

            {/* ===== Modal: Identity ===== */}
            {showModal && (
                <div
                    className="fixed inset-0 z-[100] grid place-items-center bg-black/40 p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
                        <div className="flex items-center justify-between">
                            <h4 className="text-base font-semibold text-slate-900">Identitas Komentar</h4>
                            <button
                                className="rounded p-1 hover:bg-slate-100"
                                onClick={() => setShowModal(false)}
                                aria-label="Tutup"
                            >
                                <X className="h-5 w-5 text-slate-500" />
                            </button>
                        </div>

                        <form onSubmit={confirmIdentity} className="mt-4 space-y-3">
                            <div>
                                <label className="mb-1 block text-sm text-slate-700">Nickname</label>
                                <input
                                    type="text"
                                    value={nickInput}
                                    onChange={(e) => setNickInput(e.target.value)}
                                    placeholder="mis. Nelam"
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm text-slate-700">Email</label>
                                <input
                                    type="email"
                                    value={emailInput}
                                    onChange={(e) => setEmailInput(e.target.value)}
                                    placeholder="nama@contoh.com"
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-400"
                                />
                            </div>

                            {idErr && <p className="text-sm text-red-600">{idErr}</p>}

                            <div className="mt-2 flex items-center justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="rounded-md border border-slate-300 px-4 py-2 text-sm"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-md bg-[#1f4ea3] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
                                >
                                    Kirim komentar
                                </button>
                            </div>
                        </form>

                        <p className="mt-3 text-xs text-slate-500">
                            Kami menyimpan nickname & email di perangkatmu (localStorage) agar tidak perlu mengisi ulang.
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
