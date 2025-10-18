// utils/remapYooptaTypes.ts
const TYPE_MAP: Record<string, string> = {
    'paragraph': 'Paragraph',
    'heading-one': 'HeadingOne',
    'heading-two': 'HeadingTwo',
    'heading-three': 'HeadingThree',
    'blockquote': 'Blockquote',
    'link': 'Link',
    'bulleted-list': 'BulletedList',
    'numbered-list': 'NumberedList',
    'list-item': 'ListItem',
    'image': 'Image',
};

export function remapTypes(nodes: any[]): any[] {
    return nodes.map((n) => {
        const type = n?.type ? (TYPE_MAP[n.type] ?? n.type) : n.type;
        const children = Array.isArray(n?.children) ? remapTypes(n.children) : n.children;
        return { ...n, ...(type ? { type } : {}), children };
    });
}
