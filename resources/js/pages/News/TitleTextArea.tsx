import { useEffect, useRef, useState } from "react";

export function TitleTextarea({ titleString }: { titleString: string }) {
    const [title, setTitle] = useState(
        ""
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
            rows = Math.max(rows, 1);
        }

        ta.rows = rows;
        // set explicit height to avoid jank
        ta.style.height = `${Math.ceil(rows * lh)}px`;
    };

    useEffect(() => {
        measure();
    }, [title]);

    useEffect(() => {
        setTitle(titleString);
    }, [titleString]);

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
                onChange={(e) => {
                    // hapus enter ganda jadi satu
                    const cleaned = e.target.value.replace(/\n{2,}/g, "\n");
                    setTitle(cleaned);
                }}

                rows={1}
                placeholder="Write a dazzling title…"
            />
        </div>
    );
}
