import prisma from "@/lib/prisma";

export async function GET(
    request: Request,
    context: { params: Promise<{ id:string }>}
) {
    const { id } = await context.params;

    const report = await prisma.report.findUnique({
        where: {
            id,
        },
    });

    if (!report) {
        return Response.json(
            { message: "Report not found" },
            { status: 404 }
        );
    }

    return Response.json(report);
    
}

