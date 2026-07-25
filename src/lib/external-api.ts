type MinecraftVersionResponse = {
  versions: {
    id: string;
    type: string;
  }[];
}

type JavaVersionsResponse = {
  items: {
    jdkVersion: string;
    latestReleaseVersion: string;
    isLts: boolean;
  }[];
}






export async function getMinecraftVersions() {
  const response = await fetch("https://launchermeta.mojang.com/mc/game/version_manifest.json");

  if (!response.ok) {
    throw new Error("Failed to Fetch Minecraft Versions");
  }

  const data: MinecraftVersionResponse = await response.json();

  return data.versions
    .filter((version) => version.type === "release")
    .map((version) => ({
      label: version.id,
      value: version.id,
    }));

}

export async function getJavaVersions() {
  const response = await fetch("https://java.oraclecloud.com/javaVersions");

  if(!response.ok) {
    throw new Error("Failed to fetch java versions");
  }

  const data: JavaVersionsResponse = await response.json();

  return data.items.map((version) => ({
    label: version.isLts
    ? `Java ${version.jdkVersion} (LTS)`
    : `Java ${version.jdkVersion}`,
    value: version.jdkVersion 
  }));



}