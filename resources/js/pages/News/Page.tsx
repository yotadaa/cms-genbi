// resources/js/Pages/News/Show.tsx
import { useEffect, useMemo, useState } from 'react';
import { format } from "date-fns";
import { id } from "date-fns/locale"; // kalau mau pakai bahasa Indonesia
import YooptaEditor, { createYooptaEditor, SlateElement, YooptaContentValue, YooptaPlugin } from '@yoopta/editor';

// Yoopta plugins
import Paragraph from '@yoopta/paragraph';
import Blockquote from '@yoopta/blockquote';
import Embed from '@yoopta/embed';
import Image from '@yoopta/image';
import Link from '@yoopta/link';
import Callout from '@yoopta/callout';
import Video from '@yoopta/video';
import File from '@yoopta/file';
// import Accordion from '@yoopta/accordion';
import { NumberedList, BulletedList, TodoList } from '@yoopta/lists';
import { HeadingOne, HeadingThree, HeadingTwo } from '@yoopta/headings';

import { Bold, Italic, CodeMark, Underline, Strike, Highlight } from '@yoopta/marks';

import Code from '@yoopta/code';
// import Table from '@yoopta/table';
import Divider from '@yoopta/divider';

// Icons
import { Share2, Heart, MessageCircle } from 'lucide-react';

import { htmlToYoopta } from '@/utils/htmlToYoopta';
import TemplatePage from '@/components/template/page';
import NewsSEO from '@/components/SeoHead';
import SidebarRight, { CategoryItem } from './SidePage';
import CommentsBox from '@/components/Commentar';
import { deserializeHTML } from '@/utils/helper';

const MARKS = [Bold, Italic, CodeMark, Underline, Strike, Highlight];


type News = {
    news_id: number;
    news_title: string;
    news_content: string;
    news_content_short: string; // standfirst/subtitle
    news_date: string;
    photo: string;
    banner: string;
    category_id: number;
    comment: string;
    meta_title: string;
    meta_keyword: string;
    meta_description: string;
    tags?: string[];       // contoh: ["ESSAY","CLIMATE CRISIS"]
    author_name?: string;  // contoh: "Bentley Allan"
    category_name: string;
    author_pic?: string;   // contoh: "https://dummyimage.com/40x40/ccc/fff&text=A"
};

type SiteSEO = {
    baseUrl: string;         // ex: "https://domainmu.com"
    siteName: string;        // ex: "Nama Media"
    logoUrl: string;         // absolute URL ke logo
    twitterSite?: string;    // ex: "@namamedia"
    twitterCreator?: string; // optional
    locale?: string;         // ex: "id_ID" (OG pakai underscore)
};

type Props = {
    news: News;
    // site: SiteSEO;
    // canonical?: string;
    category: Category[];
    latest: LatestItem[]; // <<===
};


type Category = {
    category_id: number;
    category_name: string;
    category_banner: string | null;
    meta_title: string | null;
    meta_keyword: string | null;
    meta_description: string | null;
};

type LatestItem = Pick<News, 'news_id' | 'news_title' | 'news_date' | 'photo' | 'banner' | 'category_id'>;


const plugins: YooptaPlugin<Record<string, SlateElement>, Record<string, unknown>>[] = [
    Paragraph,
    // Table,
    Divider,
    // Accordion,
    HeadingOne,
    HeadingTwo,
    HeadingThree,
    Blockquote,
    Callout,
    NumberedList,
    BulletedList,
    TodoList,
    Code,
    Link,
    Embed,
    Image,
    Video,
    File,
];

// Fallback dummy images
export default function Page({ news, category, latest }: Props) {
    const site: SiteSEO = {
        baseUrl: "https://official.genbijambi.com",      // ex: "https://domainmu.com"
        siteName: "GenBI Jambi",        // ex: "Nama Media"
        logoUrl: "https://official.genbijambi.com/favicon.svg",   // absolute URL ke logo
        locale: "id_ID",        // ex: "id_ID" (OG pakai underscore)

    }
    const editor = useMemo(() => createYooptaEditor(), []);

    // htmlToYoopta mengembalikan {blocks: [...]}; cast ke YooptaContentValue untuk viewer read-only
    const initialValue = useMemo<YooptaContentValue>(() => {
        const v = htmlToYoopta(news.news_content || '');
        return v as unknown as YooptaContentValue;
    }, [news.news_content]);

    const [value, setValue] = useState<YooptaContentValue>(initialValue);
    const [commentCount, setCommentCount] = useState(0);

    useEffect(() => {
        if (news) {
            console.log(news)
            deserializeHTML({ editor, htmlString: news.news_content })
        }
    }, [news, editor])

    return (
        <TemplatePage>
            <div className="w-full">
                {/* Title & Canonical */}
                <NewsSEO
                    site={site}
                    news={news}
                    canonicalUrl={`/news/${news.news_id}`}
                    fallbackImage={`${site.baseUrl.replace(/\/$/, '')}/img/placeholder-news.jpg`}
                />

                <section className='md:flex justify-center items-end mb-0 ' id="main-content">

                    <section className="px-8 lg:px-0 lg:w-2/3 max-w-2xl sm:flex flex-col justify-center items-center ">

                        <div className="relative w-full aspect-[16/9] overflow-hidden rounded my-2 shadow">
                            <img
                                src={`https://genbijambi.com/public/uploads/${news.photo}`}
                                alt={news.news_title}
                                className="absolute inset-0 h-full w-full object-cover"
                                loading="lazy"
                            />
                        </div>

                        {/* Article header */}
                        <section className="md:flex flex-col items-start pt-8 pb-4">
                            {/* Tags */}

                            <div className="flex flex-wrap gap-4 text-xs tracking-widest text-gray-600 uppercase">
                                <span>BERITA</span>
                                <span>{news.category_name}</span>
                                {/* Date */}
                                <span className="">
                                    {format(new Date(news.news_date), "dd MMM yyyy", { locale: id })}
                                </span>

                            </div>



                            {/* Title */}
                            <h1 className="mt-3 font-serif text-4xl md:text-6xl leading-tight tracking-tight">
                                {news.news_title}
                            </h1>

                            {/* Standfirst */}
                            {(news.news_content_short || '').trim() !== '' && (
                                <p className="mt-2 text-base text-gray-700 leading-relaxed max-w-2xl">
                                    {news.news_content_short}
                                </p>
                            )}


                            <div className="mt-6 flex items-start gap-4">
                                {/* Like */}
                                <div className="flex flex-col items-center gap-2 ">
                                    <a
                                        href="#"
                                        aria-label="Like"
                                        className="bg-white border border-gray-400 shadow inline-flex h-10 w-10 items-center justify-center rounded-full  hover:bg-gray-200 transition"
                                    >
                                        <Heart fill='currentColor' className="h-5 w-5 text-sky-600" />
                                    </a>
                                    <span className="text-sm text-gray-600">120</span>
                                </div>

                                {/* Comment */}
                                <div className="flex flex-col items-center gap-2">
                                    <a
                                        href="#"
                                        aria-label="Comment"
                                        className="bg-white border border-gray-400 shadow inline-flex h-10 w-10 items-center justify-center rounded-full  hover:bg-gray-200 transition"
                                    >
                                        <MessageCircle fill='currentColor' className="h-5 w-5 text-sky-600" />
                                    </a>
                                    <span className="text-sm text-gray-600">45</span>
                                </div>

                                {/* Share */}
                                <div className="flex flex-col items-center gap-2">
                                    <a
                                        href="#"
                                        aria-label="Share"
                                        className="bg-white border border-gray-400 shadow inline-flex h-10 w-10 items-center justify-center rounded-full  hover:bg-gray-200 transition"
                                    >
                                        <Share2 fill='currentColor' className="h-5 w-5 text-sky-600" />
                                    </a>
                                </div>
                            </div>
                        </section>

                        <div
                            className="mt-8 flex justify-center"
                            onFocusCapture={(e) => {
                                // cegah keyboard muncul jika ada fokus ke contenteditable
                                const el = e.target as HTMLElement;
                                if (el && (el.isContentEditable || el.getAttribute('contenteditable') === 'true')) {
                                    el.blur();
                                }
                            }}
                        >
                            <YooptaEditor
                                editor={editor}
                                // value={value}
                                marks={MARKS}
                                onChange={setValue}
                                readOnly
                                autoFocus={false}            // penting
                                plugins={plugins}            // cukup plugins
                                className="yoopta-view prose prose-lg max-w-none prose-p:leading-8 prose-img:rounded-xl prose-headings:font-serif"
                            />
                        </div>

                    </section>

                    <SidebarRight
                        categories={category as CategoryItem[]}
                        latest={latest as LatestItem[]}
                        imageBase="https://genbijambi.com/public/uploads"
                        placeholderImage="/img/placeholder-thumb.jpg"
                    />
                </section>
                <CommentsBox onCountChange={setCommentCount} />

                {/* More from section */}
                <section className="mx-auto max-w-5xl px-4 pt-0 pb-20">
                    <h2 className="text-center text-sm tracking-widest text-gray-600 uppercase">
                        Lebih banyak dari GENBI Jambi
                    </h2>

                    <div className="mt-6 grid gap-8 md:grid-cols-3">
                        {latest.map((item) => (
                            <article key={item.news_id} className="group">
                                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border">
                                    <img
                                        src={"https://genbijambi.com/public/uploads/" + item.photo || "/placeholder.jpg"}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                        alt={item.news_title}
                                        loading="lazy"
                                    />
                                </div>

                                <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-widest text-gray-600">
                                    <span>{news.category_name}</span>
                                    <span>{new Date(item.news_date).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>
                                </div>

                                <h3 className="mt-2 font-serif text-xl leading-snug group-hover:underline">
                                    <a href={`/news/${item.news_id}`}>{item.news_title}</a>
                                </h3>
                            </article>
                        ))}
                    </div>


                </section>
                <footer>

                </footer>
            </div>
        </TemplatePage>
    );
}
