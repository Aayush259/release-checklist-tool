-- CreateEnum
CREATE TYPE "release_status" AS ENUM ('planned', 'ongoing', 'done');

-- CreateTable
CREATE TABLE "releases" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "status" "release_status" NOT NULL DEFAULT 'planned',
    "github_prs_merged" BOOLEAN NOT NULL DEFAULT false,
    "changelog_updated" BOOLEAN NOT NULL DEFAULT false,
    "tests_passing" BOOLEAN NOT NULL DEFAULT false,
    "github_release_created" BOOLEAN NOT NULL DEFAULT false,
    "deployed_demo" BOOLEAN NOT NULL DEFAULT false,
    "tested_demo" BOOLEAN NOT NULL DEFAULT false,
    "deployed_production" BOOLEAN NOT NULL DEFAULT false,
    "remarks" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "releases_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "releases_date_idx" ON "releases"("date");

-- CreateIndex
CREATE INDEX "releases_status_idx" ON "releases"("status");
