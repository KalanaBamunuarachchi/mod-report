import { z } from "zod";
import { OccursOn } from "@/generated/prisma/enums";

export const createReportSchema = z.object({
    modName: z.string().min(1),
    modVersion: z.string().min(1),
    modLoader: z.string().min(1),

    loaderVersion: z.string().optional(),

    minecraftVersion: z.string().min(1),

    modList: z.string().optional(),

    operatingSystem: z.string().min(1),

    javaVersion: z.string().optional(),

    ram: z.string().optional(),

    occursOn: z.enum(OccursOn),             

    issueTitle: z.string().min(1),

    description: z.string().min(1),

    logContent: z.string().min(1),
});

export type CreateReportInput = z.infer<typeof createReportSchema>