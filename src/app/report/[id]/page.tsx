import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ReportSection } from "@/components/report/ReportSection";
import { Field } from "@/components/report/Field";
import { Badge } from "@/components/badge";


const osLabels = {
  win11: "Windows 11",
  win10: "Windows 10",
  linux: "Linux",
  macos: "macOS",
} as const;

const loaderLabels = {
  fabric: "Fabric",
  forge: "Forge",
  neoforge: "NeoForge",
  quilt: "Quilt",
} as const;

const occursOnLabels = {
  SINGLEPLAYER: "Singleplayer",
  SERVER: "Server",
  BOTH: "Both",
} as const;


type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ReportPage({
  params,
}: Readonly<PageProps>) {
  const { id } = await params;

  const report = await prisma.report.findUnique({
    where: {
      id,
    },
  });

  if (!report) {
    notFound();
  }

  if (report.expiresAt < new Date()) {
    notFound();
  }
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Mod Issue Report
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-950">
          {report.issueTitle}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
          <span>
            Created {report.createdAt.toLocaleDateString()}
          </span>

          <span>•</span>

          <span>
            Expires {report.expiresAt.toLocaleDateString()}
          </span>

          <Badge>
            {loaderLabels[report.modLoader as keyof typeof loaderLabels]}
          </Badge>

          <Badge>
            {occursOnLabels[report.occursOn]}
          </Badge>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">

        <ReportSection title="Environment">
          <dl>
            <Field
              label="Operating System"
              value={osLabels[report.operatingSystem as keyof typeof osLabels]}
            />

            <Field
              label="Java Version"
              value={report.javaVersion}
            />

            <Field
              label="RAM"
              value={report.ram}
            />
          </dl>
        </ReportSection>

        <ReportSection title="Mod Information">
          <dl>
            <Field
              label="Mod Name"
              value={report.modName}
            />

            <Field
              label="Mod Version"
              value={report.modVersion}
            />

            <Field
              label="Minecraft Version"
              value={report.minecraftVersion}
            />

            <Field
              label="Loader Version"
              value={report.loaderVersion}
            />
          </dl>
        </ReportSection>

      </div>

      <div className="mt-6 space-y-6">

        <ReportSection title="Description">
          <p className="whitespace-pre-wrap leading-7 text-zinc-800">
            {report.description}
          </p>
        </ReportSection>

        <ReportSection title="Installed Mods">
          <pre className="overflow-auto rounded-lg bg-zinc-100 p-4 text-sm whitespace-pre-wrap">
            {report.modList}
          </pre>
        </ReportSection>

        <ReportSection title="Log">
          <pre className="max-h-150 overflow-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-6 text-zinc-100 whitespace-pre-wrap">
            {report.logContent}
          </pre>
        </ReportSection>

      </div>
    </main>
  );
}