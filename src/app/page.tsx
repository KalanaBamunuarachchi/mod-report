import { ReportFormProvider } from "@/context/report-form-context";

import { getMinecraftVersions, getJavaVersions } from "@/lib/external-api";

import HomeContent from "@/components/layout/HomeContent";

export default async function Home() {

  const minecraftVersions = await getMinecraftVersions();
  const javaVersions = await getJavaVersions()

  return (
    <ReportFormProvider
    minecraftVersions={minecraftVersions}
    javaVersions={javaVersions}
    >
      <HomeContent />
    </ReportFormProvider>
  );
}



