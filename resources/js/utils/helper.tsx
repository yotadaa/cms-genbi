import { YooEditor } from '@yoopta/editor';
import { html } from '@yoopta/exports';


export const deserializeHTML = ({ editor, htmlString }: { editor: YooEditor, htmlString: string }) => {
    const content = html.deserialize(editor, htmlString);

    editor.setEditorValue(content);
    return editor;
};

// from @yoopta content to html string
export const serializeHTML = ({ editor }: { editor: YooEditor }) => {
    const data = editor.getEditorValue();
    const htmlString = html.serialize(editor, data);
    return htmlString;
};

// contoh helper upload
function getCookie(name: string) {
    const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return m ? decodeURIComponent(m[2]) : '';
}

async function refreshCsrf() {
    await fetch('/sanctum/csrf-cookie', { credentials: 'include' });
}

export async function uploadImage(file: File, disk: string) {
    const fd = new FormData();
    fd.append('file', file);

    await refreshCsrf(); // penting!

    const xsrf = getCookie('XSRF-TOKEN');

    const res = await fetch('/uploads/' + disk, {
        method: 'POST',
        body: fd,
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            ...(xsrf && { 'X-XSRF-TOKEN': xsrf }),
        },
        credentials: 'include', // kirim cookie session + XSRF
    });

    if (!res.ok) throw new Error(`Upload failed (${res.status}): ${await res.text()}`);
    return res.json();
}
