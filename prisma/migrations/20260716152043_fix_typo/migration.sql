/*
  Warnings:

  - You are about to drop the column `minecraftVesrion` on the `Report` table. All the data in the column will be lost.
  - Added the required column `minecraftVersion` to the `Report` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Report" DROP COLUMN "minecraftVesrion",
ADD COLUMN     "minecraftVersion" TEXT NOT NULL;
