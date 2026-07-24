"use client";

import { ReportFormProvider, useReportForm } from "@/context/report-form-context";
import { ModInformation } from "@/components/layout/ModInformation";
import { Environement } from "@/components/layout/Environement";
import { Issuedetail } from "@/components/layout/Issuedetail";
import { Log } from "@/components/layout/Log";

export default function Home() {
  return (
    <ReportFormProvider>
      <HomeContent />
    </ReportFormProvider>
  );
}

function HomeContent() {
  const {
    submitReport,
    isSubmitting,
    generatedUrl,
    copied,
    copyLink,
  } = useReportForm();

  return (
    <main className="min-h-screen bg-zinc-50 pb-28">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Create a mod issue report
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Fill in the details below to generate a clean report that mod
            developers can quickly understand.
          </p>
        </div>

        <form
          id="report-form"
          onSubmit={async (e) => {
            e.preventDefault();
            await submitReport();
          }}
          className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
        >
          <section className="border-b border-zinc-200 p-6">
            <SectionHeader
              title="Mod Information"
              description="Basic details about the mod, loader, and Minecraft version."
            />

            <ModInformation />
          </section>

          <section className="border-b border-zinc-200 p-6">
            <SectionHeader
              title="Environment"
              description="System details that may affect the issue."
            />

            <Environement />
          </section>

          <section className="border-b border-zinc-200 p-6">
            <SectionHeader
              title="Issue Details"
              description="Explain where the issue happens and what went wrong."
            />

            <Issuedetail />
          </section>

          <section className="p-6">
            <SectionHeader
              title="Log File Content"
              description="Paste crash reports, latest.log, or related error output."
            />

            <Log />
          </section>
        </form>
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-zinc-200 bg-white/95 shadow-[0_-8px_24px_rgba(0,0,0,0.04)] backdrop-blur">
        <div className="mx-auto max-w-4xl px-6 py-4">

          {generatedUrl ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3">
                <p className="truncate font-mono text-sm text-zinc-700">
                  {generatedUrl}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">

                <button
                  type="button"
                  onClick={copyLink}
                  className="rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
                >
                  {copied ? "Copied!" : "Copy Link"}
                </button>

                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-sm transition hover:bg-zinc-100"
                >
                  View Report
                </a>

              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-sm text-zinc-500">
                Ready to share? Generate a clean issue report link.
              </p>

              <button
                type="submit"
                form="report-form"
                disabled={isSubmitting}
                className="rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Generating..." : "Generate Shareable Link"}
              </button>

            </div>
          )}

        </div>
      </div>
    </main>
  );
}

function SectionHeader({
  title,
  description,
}: Readonly<{
  title: string;
  description: string;
}>) {
  return (
    <div className="mb-5">
      <h2 className="text-base font-semibold text-zinc-950">{title}</h2>
      <p className="mt-1 text-sm text-zinc-500">{description}</p>
    </div>
  );
}