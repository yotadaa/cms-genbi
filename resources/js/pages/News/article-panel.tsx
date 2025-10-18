import { useEffect, useState } from "react";
import {
    X,
    CalendarClock,
    ClipboardListIcon, MessageCircleWarning
} from "lucide-react";
import Select from "@/components/ui/Select";
import { NewsProps } from "./type";

export type Member = { id: string; name: string; role?: string; avatar?: string };


export type ArticleConfig = {
    // reporter: any;
    seo: { metaTitle: string; metaDesc: string; metaKeywords: string[] };
    options: { featured: boolean; allowComments: boolean; canonicalUrl?: string; publishAt?: string };
    visibility: boolean;
    image: string;
    html: string;
    yoopta: object;
    short: string;
    category: number;
    commentar: boolean;
    // keep both: File for upload, string for preview/url if needed
    imageFile: File | null;     // ⬅️ new: the actual file to upload
    imageUrl?: string;          // optional preview/path

};

const MAX_TITLE = 60;
const MAX_DESC = 160;



function KeywordInput({
    value, onChange, placeholder = "Press Enter or comma to add",
}: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
    const [draft, setDraft] = useState("");
    const add = (t: string) => {
        const v = t.trim();
        if (!v) return;
        if (value.includes(v)) return;
        onChange([...value, v]);
        setDraft("");
    };
    return (
        <div className="w-full border border-gray-200 rounded-lg p-2 flex flex-wrap gap-2">
            {value.map(k => (
                <span key={k} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-100 text-sm">
                    {k}
                    <button type="button" onClick={() => onChange(value.filter(x => x !== k))} aria-label={`remove ${k}`}>
                        <X size={14} />
                    </button>
                </span>
            ))}
            <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        add(draft);
                    }
                    if (e.key === "Backspace" && !draft && value.length) {
                        onChange(value.slice(0, -1));
                    }
                }}
                placeholder={placeholder}
                className="flex-1 min-w-[120px] outline-none text-sm"
            />
        </div>
    );
}

type CategoryProps = {
    category_id: number;
    category_name: string;
}

export default function ArticleConfigPanel({
    className = "", value, onChange, categories, config, news
}: {
    className?: string;
    members: Member[];
    value: ArticleConfig;
    onChange: (v: ArticleConfig) => void;
    categories: CategoryProps[];
    config: ArticleConfig;
    news: NewsProps;
}) {

    // helpers
    const set = (patch: Partial<ArticleConfig>) => onChange({ ...value, ...patch });
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // buat URL lokal untuk preview
        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);

        set({
            imageFile: file,
            imageUrl: file ? URL.createObjectURL(file) : config.imageUrl,
        });
    };

    const [cat, setCat] = useState<number>(-1);

    const [acceptComments, setAcceptComments] = useState(true);

    const toggleComments = () => {
        setAcceptComments((prev) => !prev);
        set({ commentar: config.commentar ? !config.commentar : false })
    }

    useEffect(() => {
        if (news) {
            setPreview(news?.photo);
            setCat(news.category_id);

        }
    }, [news])


    return (
        <aside className={`bg-white shadow-sm p-4 overflow-y-auto py-10 ${className}`}>
            <header className="font-bold mb-3">Konfigurasi</header>

            {/* Tabs */}

            {/* Panels */}

            <div className="space-y-4 ">
                {/* Meta Title */} {/* Publish At */}
                <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                        Featured Image
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="border w-fit flex text-sm max-w-20 p-1 rounded-md shadow hover:bg-black/5 cursor-pointer "
                        />
                    </label>

                    {/* tampilkan preview */}
                    {preview && (
                        <div className="mt-2">
                            <img
                                src={(!news?.migrated ? "https://genbijambi.com/public/uploads/" : "") + preview}
                                alt="Preview"
                                className="w-full max-w-[300px] rounded-md shadow-md object-cover aspect-[16/9]"
                            />
                        </div>
                    )}
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium flex items-center gap-1">
                        <CalendarClock size={16} /> Publish at
                    </label>

                    <input
                        type="date"
                        value={config.options?.publishAt?.split("T")[0]}
                        onChange={(e) => {
                            set({ options: { ...value.options, publishAt: e.target.value } });
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-gray-400"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium flex items-center gap-1">
                        <ClipboardListIcon size={16} /> Kategori
                    </label>
                    <div>
                        <Select
                            options={categories.map((d: CategoryProps) => ({ value: d?.category_id, label: d?.category_name }))}
                            value={cat}
                            onChange={(v: string | number): void => {
                                const num = Number(v); // ubah ke number kalau kamu butuh angka
                                setCat(num);
                                set({ category: num });
                            }}
                            placeholder="-- Pilih Kategori --"
                            name="category_id"
                            ariaLabel="Pilih kategori"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium flex items-center gap-1">
                        <MessageCircleWarning size={16} /> Komentar
                    </label>

                    <div className="flex items-center justify-between border p-2 rounded-md">
                        <span className="text-sm text-gray-700">
                            {acceptComments ? "Menerima komentar" : "Komentar dinonaktifkan"}
                        </span>

                        <button
                            onClick={toggleComments}
                            className={`w-10 h-5 flex items-center rounded-full p-[2px] transition-all ${acceptComments ? "bg-sky-500" : "bg-gray-400"
                                }`}
                        >
                            <div
                                className={`w-4 h-4 bg-white rounded-full shadow transform transition-transform ${acceptComments ? "translate-x-5" : "translate-x-0"
                                    }`}
                            />
                        </button>
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium">Meta Title</label>
                    <input
                        value={value.seo.metaTitle}
                        onChange={(e) => set({ seo: { ...value.seo, metaTitle: e.target.value } })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-gray-400"
                        placeholder="Idealnya ≤ 60 karakter"
                    />
                    <div className={`text-xs ${value.seo.metaTitle.length > MAX_TITLE ? "text-red-600" : "text-gray-500"}`}>
                        {value.seo.metaTitle.length}/{MAX_TITLE}
                    </div>
                </div>

                {/* Meta Description */}
                <div className="space-y-1">
                    <label className="text-sm font-medium">Meta Description</label>
                    <textarea
                        value={value.seo.metaDesc}
                        onChange={(e) => set({ seo: { ...value.seo, metaDesc: e.target.value } })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-gray-400 resize-none"
                        rows={3}
                        placeholder="Ringkas & informatif (≤ 160 karakter)"
                    />
                    <div className={`text-xs ${value.seo.metaDesc.length > MAX_DESC ? "text-red-600" : "text-gray-500"}`}>
                        {value.seo.metaDesc.length}/{MAX_DESC}
                    </div>
                </div>

                {/* Meta Keywords */}
                <div className="space-y-1 pb-10">
                    <label className="text-sm font-medium">Meta Keywords</label>
                    <KeywordInput
                        value={value.seo.metaKeywords}
                        onChange={(v) => set({ seo: { ...value.seo, metaKeywords: v } })}
                    />
                </div>
            </div>


        </aside>
    );
}
