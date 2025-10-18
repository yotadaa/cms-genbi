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

import { ThumbsUp, MessageSquare, Bookmark, PlayCircle, Share2, MoreHorizontal } from "lucide-react";
import ArticleConfigPanel, { Member, ArticleConfig } from './News/article-panel';
import { Avatar } from './avatar';

const TEAM: Member[] = [
    { id: "1", name: "Mukhtada Billah Nst", role: "Reporter" },
    { id: "2", name: "Reni Aryani", role: "Editor" },
    { id: "3", name: "Edi Saputra", role: "Editor" },
    { id: "4", name: "Mutia F. Putri", role: "Reporter" },
    { id: "5", name: "Jefri Marzal", role: "Editor" },
];

function TitleTextarea() {
    const [title, setTitle] = useState(
        "The $300K Product Manager Interview Question That Kills 90% of Candidates"
    );

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const parentRef = useRef<HTMLDivElement>(null);

    // auto-size both grow & shrink + consider parentWidth - 50
    const measure = () => {
        const ta = textareaRef.current;
        const parent = parentRef.current;
        if (!ta || !parent) return;

        // reset FIRST so shrink works
        ta.rows = 1;
        ta.style.height = "auto";

        // compute line-height accurately
        const cs = window.getComputedStyle(ta);
        const lh =
            cs.lineHeight === "normal"
                ? parseFloat(cs.fontSize) * 1.2
                : parseFloat(cs.lineHeight) || 40;

        // base height by content
        const contentHeight = ta.scrollHeight;

        // width rule: if content needs more width than (parent - 50), add rows
        const parentWidth = parent.offsetWidth;
        const padding = 50;
        const needsWrap = ta.scrollWidth > parentWidth - padding;

        // convert height to rows, clamp at min 1
        let rows = Math.max(1, Math.round(contentHeight / lh));

        if (needsWrap) {
            // nudge at least +1 row when width is tight
            rows = Math.max(rows, 2);
        }

        ta.rows = rows;
        // set explicit height to avoid jank
        ta.style.height = `${Math.ceil(rows * lh)}px`;
    };

    useEffect(() => {
        measure();
    }, [title]);

    // re-measure when parent width changes
    useEffect(() => {
        if (!parentRef.current) return;
        const ro = new ResizeObserver(() => measure());
        ro.observe(parentRef.current);
        return () => ro.disconnect();
    }, []);

    return (
        <div ref={parentRef} className="max-w-[700px] w-full">
            <textarea
                ref={textareaRef}
                className="text-3xl md:text-4xl font-bold mb-3 outline-none w-full resize-none leading-tight overflow-hidden"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                rows={1}
                placeholder="Write a dazzling title…"
            />
        </div>
    );
}



function ArticleActions() {
    return (
        <div className="flex items-center justify-between w-full border-t-[1px] border-gray-300 pt-4 mt-8 text-gray-600">
            {/* Left Actions */}
            <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 hover:text-black">
                    <ThumbsUp size={18} /> <span className="text-sm">265</span>
                </button>
                <button className="flex items-center gap-2 hover:text-black">
                    <MessageSquare size={18} /> <span className="text-sm">8</span>
                </button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5">
                <button className="hover:text-black">
                    <Bookmark size={18} />
                </button>
                <button className="hover:text-black">
                    <PlayCircle size={20} />
                </button>
                <button className="hover:text-black">
                    <Share2 size={18} />
                </button>
                <button className="hover:text-black">
                    <MoreHorizontal size={18} />
                </button>
            </div>
        </div>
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
                const url = URL.createObjectURL(file);
                return {
                    src: url,
                    alt: file.name || 'dummy-image',
                    sizes: { width: 600, height: 400 },
                };
            },
        },
    }),
    Video.extend({
        options: {
            onUpload: async (file) => {
                const url = URL.createObjectURL(file);
                return {
                    src: url,
                    alt: file.name || 'dummy-video',
                    sizes: { width: 640, height: 360 },
                };
            },
            onUploadPoster: async () =>
                'https://dummyimage.com/640x360/000/fff&text=Dummy+Poster',
        },
    }),
    File.extend({
        options: {
            onUpload: async (file) => {
                return {
                    src: URL.createObjectURL(file),
                    format: file.type,
                    name: file.name,
                    size: file.size,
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

function WithStyledArticle() {
    const [value, setValue] = useState({});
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
    });

    return (
        <div className="flex justify-center w-full bg-gray-50 py-10 min-h-screen">
            {/* LEFT: Article */}
            <div className="max-w-[750px] w-full bg-white p-6 rounded-xl shadow-sm" ref={selectionRef}>
                <TitleTextarea />
                {/* Meta Info */}
                <div className="flex items-start justify-between gap-6 text-sm text-gray-500 my-6">
                    <div className='flex items-center gap-4'>
                        <div className='flex items-center'>
                            <Avatar name={config.reporter.name} src={config.reporter?.avatar} />
                            <div className='flex flex-col ml-3'>
                                <span className="font-medium">{config.reporter.name}</span>
                                <span className='font-light'>Pewarta</span>
                            </div>
                        </div>
                        <div className='flex items-center'>
                            <Avatar name={config.editor.name} src={config.editor?.avatar} />
                            <div className='flex flex-col ml-3'>
                                <span className="font-medium">{config.editor.name}</span>
                                <span className='font-light'>Editor</span>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center gap-4 text-sm text-gray-500'>
                        <span>· 7 min read</span>
                        <span>· Aug 29, 2025</span>
                    </div>
                </div>


                <ArticleActions />

                <div className="relative mt-10 text-justify">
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
                className="w-[340px] top-0  fixed h-full right-[0px] shadow z-[9999]"
                members={TEAM}
                value={config}
                onChange={setConfig}
            />
        </div >
    );
}

export default WithStyledArticle;
