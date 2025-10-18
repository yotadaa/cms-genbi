export function Avatar({ name, src }: { name: string; src?: string }) {
    const initial = name?.trim()?.[0]?.toUpperCase() ?? "?";
    return src ? (
        <img src={src} alt={name} className="w-9 h-9 rounded-full object-cover" />
    ) : (
        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
            {initial}
        </div>
    );
}