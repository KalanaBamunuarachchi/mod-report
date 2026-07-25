import { z } from "zod";
import { OccursOn } from "@/generated/prisma/enums";

export const createReportSchema = z.object({
    modName: z.string().min(1, "Mod name is required."),

    modVersion: z.string().min(1, "Mod version is required."),

    modLoader: z.string().min(1, "Please select a mod loader."),

    loaderVersion: z.string().optional(),

    minecraftVersion: z
        .string()
        .min(1, "Please select a Minecraft version."),

    modList: z.string().optional(),

    operatingSystem: z
        .string()
        .min(1, "Please select an operating system."),

    javaVersion: z.string().optional(),

    ram: z.coerce
        .number()
        .int()
        .positive("RAM must be at least 1 GB.")
        .optional(),

    occursOn: z.enum(OccursOn, {
        error: "Please select where the issue occurs.",
    }),

    issueTitle: z.string().min(1, "Issue title is required."),

    description: z.string().min(1, "Description is required."),

    logContent: z.string().min(1, "Log content is required."),
});

export type CreateReportInput = z.infer<typeof createReportSchema>;