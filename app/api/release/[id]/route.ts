import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/lib/generated/prisma/client";
import { getReleaseStatus } from "@/lib/releaseStatus";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const release = await prisma.release.findUnique({
            where: { id },
        });
        if (!release) {
            return Response.json({ error: "Release not found" }, { status: 404 });
        }
        return Response.json(release);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to fetch release";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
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

        // Check if the release exists
        const existing = await prisma.release.findUnique({
            where: { id },
        });
        if (!existing) {
            return Response.json({ error: "Release not found" }, { status: 404 });
        }

        const releaseSteps = {
            githubPrsMerged: githubPrsMerged !== undefined ? Boolean(githubPrsMerged) : existing.githubPrsMerged,
            changelogUpdated: changelogUpdated !== undefined ? Boolean(changelogUpdated) : existing.changelogUpdated,
            testsPassing: testsPassing !== undefined ? Boolean(testsPassing) : existing.testsPassing,
            githubReleaseCreated: githubReleaseCreated !== undefined ? Boolean(githubReleaseCreated) : existing.githubReleaseCreated,
            deployedDemo: deployedDemo !== undefined ? Boolean(deployedDemo) : existing.deployedDemo,
            testedDemo: testedDemo !== undefined ? Boolean(testedDemo) : existing.testedDemo,
            deployedProduction: deployedProduction !== undefined ? Boolean(deployedProduction) : existing.deployedProduction,
        };

        // Build update data object
        const updateData: Prisma.ReleaseUpdateInput = {};
        if (name !== undefined) updateData.name = name;
        if (date !== undefined) {
            const parsedDate = new Date(date);
            if (isNaN(parsedDate.getTime())) {
                return Response.json({ error: "Invalid date format" }, { status: 400 });
            }
            updateData.date = parsedDate;
        }
        updateData.status = getReleaseStatus(releaseSteps);
        if (githubPrsMerged !== undefined) updateData.githubPrsMerged = Boolean(githubPrsMerged);
        if (changelogUpdated !== undefined) updateData.changelogUpdated = Boolean(changelogUpdated);
        if (testsPassing !== undefined) updateData.testsPassing = Boolean(testsPassing);
        if (githubReleaseCreated !== undefined) updateData.githubReleaseCreated = Boolean(githubReleaseCreated);
        if (deployedDemo !== undefined) updateData.deployedDemo = Boolean(deployedDemo);
        if (testedDemo !== undefined) updateData.testedDemo = Boolean(testedDemo);
        if (deployedProduction !== undefined) updateData.deployedProduction = Boolean(deployedProduction);
        if (remarks !== undefined) updateData.remarks = remarks || null;

        const updatedRelease = await prisma.release.update({
            where: { id },
            data: updateData,
        });

        return Response.json(updatedRelease);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to update release";
        return Response.json({ error: message }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const existing = await prisma.release.findUnique({
            where: { id },
        });
        if (!existing) {
            return Response.json({ error: "Release not found" }, { status: 404 });
        }

        await prisma.release.delete({
            where: { id },
        });

        return Response.json({ success: true, message: "Release deleted successfully" });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to delete release";
        return Response.json({ error: message }, { status: 500 });
    }
}
