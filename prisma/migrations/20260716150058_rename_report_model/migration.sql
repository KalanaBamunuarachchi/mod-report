/*
  Warnings:

  - You are about to drop the `report` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "report";

-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL,
    "modName" TEXT NOT NULL,
    "modVersion" TEXT NOT NULL,
    "modLoader" TEXT NOT NULL,
    "loaderVersion" TEXT,
    "minecraftVesrion" TEXT NOT NULL,
    "modList" TEXT,
    "operatingSystem" TEXT NOT NULL,
    "javaVersion" TEXT,
    "ram" TEXT,
    "occursOn" "OccursOn" NOT NULL,
    "issueTitle" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "logContent" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Report_expiresAt_idx" ON "Report"("expiresAt");
