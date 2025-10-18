import YooptaEditor, {
    createYooptaEditor,
    YooptaContentValue
} from '@yoopta/editor';

import Paragraph from '@yoopta/paragraph';
import Blockquote from '@yoopta/blockquote';
import Embed from '@yoopta/embed';
import Image from '@yoopta/image';
import Link from '@yoopta/link';
import Callout from '@yoopta/callout';
import Video from '@yoopta/video';
import File from '@yoopta/file';
import Accordion from '@yoopta/accordion';
import { NumberedList, BulletedList, TodoList } from '@yoopta/lists';
import { Bold, Italic, CodeMark, Underline, Strike, Highlight } from '@yoopta/marks';
import { HeadingOne, HeadingThree, HeadingTwo } from '@yoopta/headings';
import Code from '@yoopta/code';
import Table from '@yoopta/table';
import Divider from '@yoopta/divider';
import ActionMenuList, { DefaultActionMenuRender } from '@yoopta/action-menu-list';
import Toolbar, { DefaultToolbarRender } from '@yoopta/toolbar';
import LinkTool, { DefaultLinkToolRender } from '@yoopta/link-tool';

import { useMemo, useRef, useState, useEffect } from 'react';

import { Menu, PanelRight, ChevronLeft } from "lucide-react";
import ArticleConfigPanel, { Member, ArticleConfig } from './article-panel';
import { TitleTextarea } from './TitleTextArea';
import { NewsShortContent } from './NewsShortContent';
import { deserializeHTML, serializeHTML, uploadImage } from '@/utils/helper';
import { NewsProps } from './type';

type SidebarState = {
    left: boolean;
    right: boolean;
};


const TEAM: Member[] = [
    { id: "1", name: "Mukhtada Billah Nst", role: "Reporter" },
    { id: "2", name: "Reni Aryani", role: "Editor" },
    { id: "3", name: "Edi Saputra", role: "Editor" },
    { id: "4", name: "Mutia F. Putri", role: "Reporter" },
    { id: "5", name: "Jefri Marzal", role: "Editor" },
];



function ActionButtons({
    toggleSidebar, sidebar, publicAction
}: {
    toggleSidebar: (side: keyof SidebarState) => void;
    sidebar: SidebarState;
    publicAction: () => void;
}) {
    return (
        <div className="flex gap-2">

            <div
                className="text-gray-700 p-2 rounded-sm hover:bg-gray-200 cursor-pointer select-none flex items-center justify-center"
                title="Toggle Left Sidebar"
                onClick={() => toggleSidebar("left")}
            >
                <Menu size={18} />
            </div>

            <div
                className={`text-gray-700 p-2 rounded-sm hover:bg-gray-200 cursor-pointer select-none flex items-center justify-center ${sidebar["right"] ? "bg-gray-300" : ""}`}
                title="Toggle Right Sidebar"
                onClick={() => toggleSidebar("right")}
            >
                <PanelRight size={18} />
            </div>

            <div className="text-white bg-sky-600 font-semibold p-2 rounded-sm px-3 hover:bg-sky-700 cursor-pointer select-none"
                onClick={publicAction}
            >
                Publish
            </div>
        </div >
    );
}

const plugins = [
    Paragraph.extend({
        elementProps: {
            paragraph: (props) => ({
                ...props,
                style: { textAlign: 'justify' },
            }),
        },
    }),
    Table,
    Divider.extend({
        elementProps: {
            divider: (props) => ({
                ...props,
                color: '#007aff',
            }),
        },
    }),
    Accordion,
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
    Image.extend({
        options: {
            async onUpload(file) {
                const data = await uploadImage(file, 'image');

                return {
                    src: data.secure_url,
                    alt: 'image',
                    sizes: {
                        width: data.width,
                        height: data.height,
                    },
                };
            },
        },
    }),
    Video.extend({
        options: {
            onUpload: async (file) => {
                const data = await uploadImage(file, 'video');
                return {
                    src: data.secure_url,
                    alt: 'image',
                    sizes: {
                        width: data.width,
                        height: data.height,
                    },
                };
            },
            onUploadPoster: async (file) => {
                const image = await uploadImage(file, 'image');
                return image.secure_url;
            },
        },
    }),
    File.extend({
        options: {
            onUpload: async (file) => {
                const response = await uploadImage(file, 'auto');
                return {
                    src: response.secure_url,
                    format: response.format,
                    name: response.name,
                    size: response.bytes,
                };
            },
        },
    }),
];

const TOOLS = {
    ActionMenu: { render: DefaultActionMenuRender, tool: ActionMenuList },
    Toolbar: { render: DefaultToolbarRender, tool: Toolbar },
    LinkTool: { render: DefaultLinkToolRender, tool: LinkTool },
};

const MARKS = [Bold, Italic, CodeMark, Underline, Strike, Highlight];

const LG_BREAKPOINT = 1024;
const getInitialRight = () => {
    if (typeof window === "undefined") return true; // default aman untuk SSR
    return window.matchMedia(`(min-width: ${LG_BREAKPOINT}px)`).matches; // true jika >= 1024px
};

type CategoryProps = {
    category_banner: string;
    category_id: number;
    category_name: string;
    meta_description: string;
    meta_keyword: string;
    meta_title: string;
}


function WithStyledArticle({
    categories,
    news
}: {
    categories: CategoryProps[];
    news: NewsProps;
    // [key: string]: any; // untuk sisanya (rest props)
}) {

    console.log(categories);
    const [value, setValue] = useState({
        '9d98408d-b990-4ffc-a1d7-387084291b00': {
            id: '9d98408d-b990-4ffc-a1d7-387084291b00',
            value: [
                {
                    id: '0508777e-52a4-4168-87a0-bc7661e57aab',
                    type: 'paragraph',
                    children: [
                        {
                            text: '',
                        },
                    ],
                    props: {
                        nodeType: 'block',
                    },
                },
            ],
            type: 'Paragraph',
            meta: {
                order: 0,
                depth: 0,
            },
        },
    });
    const editor = useMemo(() => createYooptaEditor(), []);
    const selectionRef = useRef(null);

    const onChange = (newValue: YooptaContentValue) => {
        setValue(newValue);
    };

    const [config, setConfig] = useState<ArticleConfig>({
        reporter: TEAM[0],
        editor: TEAM[2],
        seo: { metaTitle: "", metaDesc: "", metaKeywords: [] },
        options: { featured: false, allowComments: true, canonicalUrl: "", publishAt: "" },
        visibility: false,
    });

    const [sidebar, setSidebar] = useState<SidebarState>({
        left: true,
        right: getInitialRight(), // false saat layar < 1024px
    });

    useEffect(() => {
        const mql = window.matchMedia(`(min-width: ${LG_BREAKPOINT}px)`);
        setSidebar(prev => ({ ...prev, right: mql.matches }));
    }, []);

    function toggleSidebar(side: keyof SidebarState) {
        setSidebar(prev => ({ ...prev, [side]: !prev[side] }));
    }

    useEffect(() => {
        if (news) {
            setConfig((p: ArticleConfig) => ({
                ...p,
                seo: {
                    ...p.seo,
                    metaTitle: news.meta_title,
                    metaDesc: news.meta_description,
                    metaKeywords: news.meta_keyword.split(","),

                },
                options: {
                    ...p.options,
                    publishAt: news.news_date
                }
            }));
        }
    }, [news])

    useEffect(() => {
        // console.log();
        if (news !== null) {
            // console.log(news)
            deserializeHTML({ editor, htmlString: news?.news_content })
        }
    }, [news, editor])

    return (
        <div className="flex justify-center w-full bg-gray-50 py-10 min-h-screen">
            <div className='fixed top-0 left-0 h-12 bg-white shadow w-full z-[999] flex items-center justify-between px-10'>
                <div className='bg-red-500 flex gap-2 items-center px-3 p-2 rounded-sm shadow font-bold text-white select-none hover:bg-red-500/80 transition-all duration-300 ease-in-out cursor-pointer'>
                    <ChevronLeft size={18} /> Back
                </div>
                <ActionButtons
                    toggleSidebar={toggleSidebar}
                    sidebar={sidebar}
                    publicAction={() => {
                        console.log(serializeHTML({ editor }))
                    }}
                />
            </div>
            {/* LEFT: Article */}
            <div className="mt-12 max-w-[750px] w-full bg-white p-6 rounded-xl shadow-sm" ref={selectionRef}>
                <TitleTextarea titleString={news ? news.news_title : ""} />
                <NewsShortContent content={news ? news.news_content_short : ""} />


                {/* <ArticleActions /> */}

                <div className="relative mt-10 text-justify border-t border-b border-gray-200 py-6">
                    <YooptaEditor
                        editor={editor}
                        plugins={plugins}
                        tools={TOOLS}
                        marks={MARKS}
                        selectionBoxRoot={selectionRef}
                        value={value}
                        onChange={onChange}
                        autoFocus
                        className="relative z-10"
                    />
                </div>
            </div>

            {/* RIGHT: Config */}
            <ArticleConfigPanel
                className={`mt-12 ${sidebar.right ? "mr-0" : "mr-[-340px]"} w-[340px] top-0 fixed h-full right-0 shadow z-[99] transition-all duration-300 ease-in-out`}
                members={TEAM}
                value={config}
                onChange={setConfig}
                categories={categories}
                config={config}
                news={news}
            />
        </div >
    );
}

export default WithStyledArticle;
