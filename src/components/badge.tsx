type BadgeProps = {
    children: React.ReactNode;
};

export function Badge({
    children,
}: Readonly<BadgeProps>) {
    return (
        <span className="inline-flex items-center rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-800">
            {children}
        </span>
    );
}