import prisma from "@/lib/prisma";
import { createReportSchema } from "@/lib/validations/report";
import { flattenError } from "zod/v4/core";
import { nanoid } from "nanoid";


function getReportExpiryDate() {
    return new Date(
        Date.now() + 5 * 24 * 60 * 60 * 1000
    );
}

export async function POST(request: Request) {
    const body = await request.json();

    const result = createReportSchema.safeParse(body);

    if (!result.success) {
        return Response.json(
            {
                errors: flattenError(result.error),
            },
            {
                status: 400,
            }
        );
    }



    const report = result.data;

    const id = nanoid();

    const expiresAt = getReportExpiryDate();


    try {
        await prisma.report.create({
            data: {
                id,
                modName: report.modName,
                modVersion: report.modVersion,
                modLoader: report.modLoader,
                loaderVersion: report.loaderVersion,
                minecraftVersion: report.minecraftVersion,
                modList: report.modList,
                operatingSystem: report.operatingSystem,
                javaVersion: report.javaVersion,
                ram: report.ram,
                occursOn: report.occursOn,
                issueTitle: report.issueTitle,
                description: report.description,
                logContent: report.logContent,
                expiresAt,

            },

        });
        return Response.json(
            {
                id,
                url: `/report/${id}`,
            },
            {
                status: 201,
            }
        );

    } catch (error) {
        console.error("Create report error:", error);

        return Response.json(
            {
                message: error instanceof Error ? error.message : "Failed to create report",
            },
            {
                status: 500,
            }
        );
    }

}