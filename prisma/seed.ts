import { PrismaClient, Prisma, OccursOn } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const reportData: Prisma.ReportCreateInput[] = [
  {
    id: "demo-report-001",

    modName: "Sodium",
    modVersion: "0.6.13",
    modLoader: "Fabric",
    loaderVersion: "0.16.10",
    minecraftVersion: "1.21.1",

    modList: `Fabric API
Lithium
Indium
Iris
ModernFix`,

    operatingSystem: "Windows 11",
    javaVersion: "Java 21",
    ram: "8 GB",

    occursOn: OccursOn.SINGLEPLAYER,

    issueTitle: "Game crashes when opening inventory",

    description:
      "Whenever I press E to open my inventory, the game immediately crashes. The issue started after updating Sodium.",

    logContent: `---- Minecraft Crash Report ----

java.lang.NullPointerException

at net.minecraft.client.MinecraftClient.tick(MinecraftClient.java:1234)

...`,

    expiresAt: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    ),
  },

  {
    id: "demo-report-002",

    modName: "Create",
    modVersion: "6.0.4",
    modLoader: "Forge",
    loaderVersion: "47.3.12",
    minecraftVersion: "1.20.1",

    operatingSystem: "Windows 10",
    javaVersion: "Java 17",
    ram: "12 GB",

    occursOn: OccursOn.SERVER,

    issueTitle: "Server crashes while generating chunks",

    description:
      "The dedicated server crashes whenever a player explores new terrain. Singleplayer works correctly.",

    logContent: `---- Server Crash ----

java.lang.IllegalStateException

at com.simibubi.create...

...`,

    expiresAt: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    ),
  },
];

export async function main() {
  for (const report of reportData) {
    await prisma.report.create({
      data: report,
    });
  }
}

main();