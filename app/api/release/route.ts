import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getReleaseStatus } from "@/lib/releaseStatus";

export const runtime = "nodejs";

export async function GET() {
    try {
        const releases = await prisma.release.findMany({
            orderBy: {
                date: "asc",
            },
        });
        return Response.json(releases);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to fetch releases";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            name,
            date,
            githubPrsMerged,
            changelogUpdated,
            testsPassing,
            githubReleaseCreated,
            deployedDemo,
            testedDemo,
            deployedProduction,
            remarks,
        } = body;

        if (!name) {
            return Response.json({ error: "Release name/version is required" }, { status: 400 });
        }
        if (!date) {
            return Response.json({ error: "Release date is required" }, { status: 400 });
        }

        const parsedDate = new Date(date);
        if (isNaN(parsedDate.getTime())) {
            return Response.json({ error: "Invalid date format" }, { status: 400 });
        }

        const releaseSteps = {
            githubPrsMerged: Boolean(githubPrsMerged),
            changelogUpdated: Boolean(changelogUpdated),
            testsPassing: Boolean(testsPassing),
            githubReleaseCreated: Boolean(githubReleaseCreated),
            deployedDemo: Boolean(deployedDemo),
            testedDemo: Boolean(testedDemo),
            deployedProduction: Boolean(deployedProduction),
        };

        const newRelease = await prisma.release.create({
            data: {
                name,
                date: parsedDate,
                status: getReleaseStatus(releaseSteps),
                ...releaseSteps,
                remarks: remarks || null,
            },
        });

        return Response.json(newRelease, { status: 201 });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to create release";
        return Response.json({ error: message }, { status: 500 });
    }
}


