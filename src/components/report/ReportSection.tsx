import type { ReactNode } from "react";

type ReportSectionProps = {
    title: string;
    children: ReactNode;
};

export function ReportSection({
    title,
    children,
}: Readonly<ReportSectionProps>) {
    return (
        <section className="rounded-xl border border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 px-6 py-4">
                <h2 className="text-sm font-semibold tracking-wide text-zinc-900 uppercase">
                    {title}
                </h2>
            </div>

            <div className="p-6">
                {children}
            </div>
        </section>
    );
}