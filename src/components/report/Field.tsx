type FieldProps = {
    label: string;
    value: React.ReactNode;
};

export function Field({
    label,
    value,
}: Readonly<FieldProps>) {
    return (
        <div className="grid grid-cols-[180px_1fr] gap-4 py-2">
            <dt className="text-sm font-medium text-zinc-500">
                {label}
            </dt>

            <dd className="text-sm text-zinc-900 wrap-break-word">
                {value || (
                    <span className="text-zinc-400">
                        —
                    </span>
                )}
            </dd>
        </div>
    );
}