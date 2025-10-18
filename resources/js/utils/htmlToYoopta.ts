// htmlToYoopta.ts

type Txt = {
  text: string;
  bold?: boolean; italic?: boolean; underline?: boolean;
  strike?: boolean; code?: boolean; highlight?: boolean;
};

type InlineLink = { type: 'link'; url: string; children: Inline[] };
type Inline = Txt | InlineLink;

type BlockType = 'paragraph' | 'heading-one' | 'heading-two' | 'heading-three' | 'blockquote' | 'span';

type PluginName = 'Paragraph' | 'HeadingOne' | 'HeadingTwo' | 'HeadingThree' | 'Blockquote' | 'Span';

type BlockNode = {
  id: string;
  type: BlockType;
  children: Inline[];
  props?: { nodeType: 'block'; align?: 'left' | 'center' | 'right' | 'justify';[k: string]: any };
};

type ValueItem = {
  id: string;
  value: BlockNode[]; // biasanya 1 node/block per item
  type: PluginName;   // harus cocok dengan plugin yang kamu register
  meta: { order: number; depth: number };
};

export type YooptaValueMap = Record<string, ValueItem>;

const uid = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2));

const cleanMSO = (html: string) =>
  html
    .replace(/<o:p>.*?<\/o:p>/gi, '')
    .replace(/\sclass="Mso[^"]*"/gi, '')
    .replace(/\sstyle="[^"]*mso-[^"]*"/gi, '')
    .replace(/<font[^>]*>/gi, '')   // hapus font
    .replace(/<\/font>/gi, '')      // tutup font
    .replace(/<span[^>]*>/gi, '')   // hapus span
    .replace(/<\/span>/gi, '')      // tutup span
    .replace(/<p>\s*<\/p>/gi, '');  // kosong → buang

const getAlign = (style?: string | null) => {
  if (!style) return undefined;
  const m = style.match(/text-align:\s*(left|center|right|justify)/i);
  return (m?.[1]?.toLowerCase() as 'left' | 'center' | 'right' | 'justify') || undefined;
};

// const cleanMSO = (html: string) =>
//   html
//     .replace(/<o:p>.*?<\/o:p>/gi, '')
//     .replace(/\sclass="Mso[^"]*"/gi, '')
//     .replace(/\sstyle="[^"]*mso-[^"]*"/gi, '')
//     .replace(/<font[^>]*>/gi, '')   // hapus font
//     .replace(/<\/font>/gi, '')      // tutup font
//     .replace(/<span[^>]*>/gi, '')   // hapus span
//     .replace(/<\/span>/gi, '')      // tutup span
//     .replace(/<p>\s*<\/p>/gi, '');  // kosong → buang


const pluginByTag = (tag: string): { plugin: PluginName; blockType: BlockType } => {
  switch (tag) {
    case 'h1':
      return { plugin: 'HeadingOne', blockType: 'heading-one' };
    case 'h2':
      return { plugin: 'HeadingTwo', blockType: 'heading-two' };
    case 'h3':
      return { plugin: 'HeadingThree', blockType: 'heading-three' };
    case 'blockquote':
      return { plugin: 'Blockquote', blockType: 'blockquote' };
    case 'p':
    case 'div':
      return { plugin: 'Paragraph', blockType: 'paragraph' };
    default:
      // semua tag lain fallback ke paragraph
      return { plugin: 'Paragraph', blockType: 'paragraph' };
  }
};

function inlineWalk(node: ChildNode, marks: Partial<Txt> = {}): Inline[] {
  if (node.nodeType === Node.TEXT_NODE) {
    // jangan trim habis—biar spasi di HTML gak hilang total
    const text = (node.textContent ?? '').replace(/\u00A0/g, ' ');
    return [{ text, ...marks }];
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return [];
  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();

  const next = { ...marks };
  if (tag === 'b' || tag === 'strong') next.bold = true;
  if (tag === 'i' || tag === 'em') next.italic = true;
  if (tag === 'u') next.underline = true;
  if (tag === 's' || tag === 'del' || tag === 'strike') next.strike = true;
  if (tag === 'code') next.code = true;
  if (tag === 'mark') next.highlight = true;

  if (tag === 'br') return [{ text: '\n', ...marks }];

  if (tag === 'a') {
    const href = el.getAttribute('href') || '';
    const children = Array.from(el.childNodes).flatMap((n) => inlineWalk(n, next));
    return [{ type: 'link', url: href, children }];
  }

  // span dan inline lainnya: teruskan ke anak
  return Array.from(el.childNodes).flatMap((n) => inlineWalk(n, next));
}

export function htmlToYoopta(htmlRaw: string): YooptaValueMap {
  const html = cleanMSO(htmlRaw || '');

  // SSR guard
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    const itemId = uid();
    const nodeId = uid();
    return {
      [itemId]: {
        id: itemId,
        value: [{ id: nodeId, type: 'paragraph', children: [{ text: '' }], props: { nodeType: 'block' } }],
        type: 'Paragraph',
        meta: { order: 0, depth: 0 },
      },
    };
  }

  const container = document.createElement('div');
  container.innerHTML = html;

  let order = 0;
  const result: YooptaValueMap = {};

  const pushItem = (plugin: PluginName, blockType: BlockType, align?: 'left' | 'center' | 'right' | 'justify', children?: Inline[]) => {
    const itemId = uid();
    const nodeId = uid();
    const node: BlockNode = {
      id: nodeId,
      type: blockType,
      children: (children && children.length ? children : [{ text: '' }]),
      props: { nodeType: 'block', ...(align ? { align } : {}) },
    };
    result[itemId] = {
      id: itemId,
      value: [node],
      type: plugin,
      meta: { order: order++, depth: 0 },
    };
  };

  const toChildren = (el: HTMLElement) => Array.from(el.childNodes).flatMap((n) => inlineWalk(n));

  // jalan: baca child level teratas
  Array.from(container.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const txt = (node.textContent ?? '').trim();
      if (txt) pushItem('Paragraph', 'paragraph', undefined, [{ text: txt }]);
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();
      const align = getAlign(el.getAttribute('style'));
      const { plugin, blockType } = pluginByTag(tag);
      pushItem(plugin, blockType, align, toChildren(el));
      return;
    }
  });

  // kalau kosong, kasih 1 paragraph kosong
  if (!Object.keys(result).length) {
    pushItem('Paragraph', 'paragraph', undefined, [{ text: '' }]);
  }

  return result;
}
