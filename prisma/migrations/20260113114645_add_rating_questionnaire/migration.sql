/*
  Warnings:

  - You are about to drop the column `adaptationScore` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `comment` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `contentScore` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `innovationScore` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `overallScore` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `structureScore` on the `LessonRating` table. All the data in the column will be lost.
  - You are about to drop the column `usabilityScore` on the `LessonRating` table. All the data in the column will be lost.
  - Added the required column `q1StructureClarity` to the `LessonRating` table without a default value. This is not possible if the table is not empty.
  - Added the required column `q2AdaptiveVisible` to the `LessonRating` table without a default value. This is not possible if the table is not empty.
  - Added the required column `q3InteractionUseful` to the `LessonRating` table without a default value. This is not possible if the table is not empty.
  - Added the required column `q4OverallSatisfaction` to the `LessonRating` table without a default value. This is not possible if the table is not empty.
  - Added the required column `q5WouldUse` to the `LessonRating` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "NodeHtml" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "nodeId" TEXT NOT NULL,
    "htmlContent" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "NodeHtml_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "LessonPlan" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_LessonRating" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "raterId" TEXT,
    "userEmail" TEXT,
    "versionType" TEXT NOT NULL DEFAULT 'eduflow',
    "dslVersion" TEXT NOT NULL DEFAULT 'v2',
    "agentVersion" TEXT NOT NULL DEFAULT 'v2',
    "q1StructureClarity" INTEGER NOT NULL,
    "q1Comment" TEXT,
    "q2AdaptiveVisible" INTEGER NOT NULL,
    "q2Comment" TEXT,
    "q3InteractionUseful" INTEGER NOT NULL,
    "q3Comment" TEXT,
    "q4OverallSatisfaction" INTEGER NOT NULL,
    "q5WouldUse" TEXT NOT NULL,
    "q6GeneralFeedback" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LessonRating_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "LessonPlan" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LessonRating_raterId_fkey" FOREIGN KEY ("raterId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_LessonRating" ("createdAt", "id", "lessonId", "raterId", "updatedAt") SELECT "createdAt", "id", "lessonId", "raterId", "updatedAt" FROM "LessonRating";
DROP TABLE "LessonRating";
ALTER TABLE "new_LessonRating" RENAME TO "LessonRating";
CREATE INDEX "LessonRating_lessonId_idx" ON "LessonRating"("lessonId");
CREATE INDEX "LessonRating_raterId_idx" ON "LessonRating"("raterId");
CREATE INDEX "LessonRating_versionType_idx" ON "LessonRating"("versionType");
CREATE INDEX "LessonRating_q4OverallSatisfaction_idx" ON "LessonRating"("q4OverallSatisfaction" DESC);
CREATE INDEX "LessonRating_createdAt_idx" ON "LessonRating"("createdAt" DESC);
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "NodeHtml_lessonId_idx" ON "NodeHtml"("lessonId");

-- CreateIndex
CREATE UNIQUE INDEX "NodeHtml_lessonId_nodeId_key" ON "NodeHtml"("lessonId", "nodeId");
