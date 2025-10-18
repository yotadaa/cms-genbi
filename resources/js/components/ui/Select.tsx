// components/ui/Select.tsx
import * as React from 'react';
import { ChevronsUpDown, Check, X } from 'lucide-react';

type Option = { value: string | number; label: string };

export type SelectProps = {
    options: Option[];
    value?: string | number;
    onChange?: (value: string | number) => void;
    placeholder?: string;
    disabled?: boolean;
    name?: string;
    error?: string;
    className?: string;
    clearable?: boolean;
    ariaLabel?: string;
};

// const ACCENT = '#1f4ea3';

export default function Select({
    options,
    value,
    onChange,
    placeholder = 'Pilih…',
    disabled,
    name,
    error,
    className = '',
    clearable = true,
    ariaLabel,
}: SelectProps) {
    const [open, setOpen] = React.useState(false);
    const [hoverIndex, setHoverIndex] = React.useState<number>(-1);
    const ref = React.useRef<HTMLDivElement | null>(null);
    const btnRef = React.useRef<HTMLButtonElement | null>(null);
    const listRef = React.useRef<HTMLDivElement | null>(null);

    const selected = options.find((o) => String(o.value) === String(value)) ?? null;

    React.useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (!ref.current) return;
            if (!ref.current.contains(e.target as Node)) setOpen(false);
        }
        function onEsc(e: KeyboardEvent) {
            if (e.key === 'Escape') setOpen(false);
        }
        document.addEventListener('mousedown', onDocClick);
        document.addEventListener('keydown', onEsc);
        return () => {
            document.removeEventListener('mousedown', onDocClick);
            document.removeEventListener('keydown', onEsc);
        };
    }, []);

    function toggle() {
        if (disabled) return;
        setOpen((v) => !v);
    }

    function commit(val: string | number) {
        onChange?.(val);
        setOpen(false);
        btnRef.current?.focus();
    }

    function clear() {
        onChange?.(String(''));
        btnRef.current?.focus();
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement | HTMLDivElement>) {
        if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter')) {
            e.preventDefault();
            setOpen(true);
            setTimeout(() => setHoverIndex(Math.max(0, options.findIndex((o) => String(o.value) === String(value)))), 0);
            return;
        }
        if (!open) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHoverIndex((i) => (i + 1) % options.length);
            listRef.current?.scrollTo({ top: Math.max(0, (hoverIndex + 1) * 36 - 144), behavior: 'smooth' });
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHoverIndex((i) => (i - 1 + options.length) % options.length);
            listRef.current?.scrollTo({ top: Math.max(0, (hoverIndex - 1) * 36 - 144), behavior: 'smooth' });
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const opt = options[hoverIndex];
            if (opt) commit(opt.value);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            btnRef.current?.focus();
        }
    }

    return (
        <div className={`relative ${className}`} ref={ref}>
            <input type="hidden" name={name} value={selected ? String(selected.value) : ''} />
            <button
                ref={btnRef}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={ariaLabel}
                disabled={disabled}
                onClick={toggle}
                onKeyDown={onKeyDown}
                className={[
                    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-left',
                    'border-slate-200 shadow-sm/25 transition',
                    'focus:outline-none focus:ring-4',
                    disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
                    error ? 'border-red-400' : 'focus:ring-[color:rgba(31,78,163,0.15)] focus:border-[color:#1f4ea3]',
                ].join(' ')}
            >
                <div className="flex items-center justify-between gap-2">
                    <span className={selected ? 'text-slate-800' : 'text-slate-400'}>
                        {selected ? selected.label : placeholder}
                    </span>
                    <div className="flex items-center gap-1">
                        {clearable && selected && !disabled && (
                            <span
                                role="button"
                                aria-label="Hapus pilihan"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    clear();
                                }}
                                className="grid h-5 w-5 place-items-center rounded hover:bg-slate-100"
                                title="Hapus pilihan"
                            >
                                <X className="h-3.5 w-3.5 text-slate-500" />
                            </span>
                        )}
                        <ChevronsUpDown className="h-4 w-4 text-slate-500" />
                    </div>
                </div>
            </button>

            {/* Popover */}
            {open && (
                <div
                    role="listbox"
                    aria-activedescendant={hoverIndex >= 0 ? `opt-${hoverIndex}` : undefined}
                    tabIndex={-1}
                    onKeyDown={onKeyDown}
                    ref={listRef}
                    className="absolute z-[60] mt-2 max-h-60 w-full overflow-auto rounded-xl border border-[#1f4ea3] bg-white py-1 shadow-lg"
                    style={{ boxShadow: '0 14px 40px -18px rgba(31,78,163,0.25)' }}
                >
                    {options.length === 0 && (
                        <div className="px-3 py-2 text-sm text-slate-500">Tidak ada opsi</div>
                    )}
                    {options.map((opt, i) => {
                        const active = String(opt.value) === String(value);
                        const hovered = hoverIndex === i;
                        return (
                            <div
                                id={`opt-${i}`}
                                key={String(opt.value)}
                                role="option"
                                aria-selected={active}
                                onMouseEnter={() => setHoverIndex(i)}
                                onClick={() => commit(opt.value)}
                                className={[
                                    'flex h-9 items-center justify-between gap-2 px-3 text-[15px] transition',
                                    hovered ? 'text-white font-medium bg-[#1f4ea3]/50 ' : '',
                                    active ? 'text-white font-medium bg-[#1f4ea3] ' : '',
                                    'cursor-pointer',
                                ].join(' ')}
                            // style={active ? { color: ACCENT } : undefined}
                            >
                                <span className="truncate">{opt.label}</span>
                                {active && <Check className="h-4 w-4" />}
                            </div>
                        );
                    })}
                </div>
            )}

            {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
        </div>
    );
}
