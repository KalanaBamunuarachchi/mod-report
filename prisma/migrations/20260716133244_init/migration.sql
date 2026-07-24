/*
  Warnings:

  - You are about to drop the `Post` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "OccursOn" AS ENUM ('SINGLEPLAYER', 'SERVER', 'BOTH');

-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_authorId_fkey";

-- DropTable
DROP TABLE "Post";

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "report" (
    "id" TEXT NOT NULL,
    "modName" TEXT NOT NULL,
    "modVersion" TEXT NOT NULL,
    "modLoader" TEXT NOT NULL,
    "loaderVersion" TEXT,
    "minecraftVesrion" TEXT NOT NULL,
    "modList" TEXT NOT NULL,
    "operatingSystem" TEXT NOT NULL,
    "javaVersion" TEXT,
    "ram" TEXT,
    "occursOn" "OccursOn" NOT NULL,
    "issueTitle" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "logContent" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "report_expiresAt_idx" ON "report"("expiresAt");
