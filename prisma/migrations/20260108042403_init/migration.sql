-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "nickname" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'teacher',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "LessonPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "subjectTags" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "creatorNickname" TEXT NOT NULL,
    "learnerProfile" TEXT NOT NULL,
    "nodeCount" INTEGER NOT NULL DEFAULT 3,
    "durationMinutes" INTEGER NOT NULL DEFAULT 30,
    "teachingStyle" TEXT,
    "eduflowSpec" TEXT NOT NULL,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "ratingAvg" REAL,
    "ratingCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LessonPlan_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LessonRating" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "raterId" TEXT NOT NULL,
    "structureScore" INTEGER NOT NULL,
    "contentScore" INTEGER NOT NULL,
    "adaptationScore" INTEGER NOT NULL,
    "innovationScore" INTEGER NOT NULL,
    "usabilityScore" INTEGER NOT NULL,
    "overallScore" REAL NOT NULL,
    "comment" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LessonRating_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "LessonPlan" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LessonRating_raterId_fkey" FOREIGN KEY ("raterId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "GenerationLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT,
    "userId" TEXT NOT NULL,
    "inputParams" TEXT NOT NULL,
    "generationDurationSecs" INTEGER,
    "llmModel" TEXT,
    "promptTokens" INTEGER,
    "completionTokens" INTEGER,
    "status" TEXT NOT NULL,
    "errorMessage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GenerationLog_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "LessonPlan" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "GenerationLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "LessonRating_lessonId_idx" ON "LessonRating"("lessonId");

-- CreateIndex
CREATE INDEX "LessonRating_raterId_idx" ON "LessonRating"("raterId");

-- CreateIndex
CREATE INDEX "LessonRating_overallScore_idx" ON "LessonRating"("overallScore" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "LessonRating_lessonId_raterId_key" ON "LessonRating"("lessonId", "raterId");

-- CreateIndex
CREATE INDEX "GenerationLog_userId_idx" ON "GenerationLog"("userId");

-- CreateIndex
CREATE INDEX "GenerationLog_status_idx" ON "GenerationLog"("status");

-- CreateIndex
CREATE INDEX "GenerationLog_createdAt_idx" ON "GenerationLog"("createdAt" DESC);
