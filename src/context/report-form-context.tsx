"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode, } from "react";
import { toast } from "react-toastify";
import type { SelectOption, ReportForm } from "@/types/form";

type ReportFormContextType = {
    form: ReportForm;
    updateField: (name: keyof ReportForm, value: string) => void;
    resetForm: () => void;

    isSubmitting: boolean;
    generatedUrl: string | null;

    copied: boolean;

    submitReport: () => Promise<void>;
    copyLink: () => Promise<void>;

    minecraftVersions: SelectOption[];
    javaVersions: SelectOption[];
    errors: Partial<Record<keyof ReportForm, string>>;
};



const initialForm: ReportForm = {
    modName: "",
    modVersion: "",
    modLoader: "",
    loaderVersion: "",
    minecraftVersion: "",
    modList: "",

    operatingSystem: "",
    javaVersion: "",
    ram: "",

    occursOn: "",

    issueTitle: "",
    description: "",

    logContent: "",
};

const ReportFormContext = createContext<ReportFormContextType | undefined>(
    undefined
);

type ReportFormProviderProps = {
    children: ReactNode;
    minecraftVersions: SelectOption[];
    javaVersions: SelectOption[];
};

export function ReportFormProvider({
    children,
    minecraftVersions,
    javaVersions,
}: Readonly<ReportFormProviderProps>) {
    const [form, setForm] = useState<ReportForm>(initialForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof ReportForm, string>>>({});

    const updateField = useCallback(
        (name: keyof ReportForm, value: string) => {
            setForm((prev) => ({
                ...prev,
                [name]: value,
            }));

            setErrors((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        },
        []
    );

    const resetForm = useCallback(() => {
        setForm(initialForm);
        setGeneratedUrl(null);
        setCopied(false);
    }, []);

    const submitReport = useCallback(async () => {
        setIsSubmitting(true);
        setErrors({});

        try {
            const response = await fetch("/api/reports", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 400 && data.errors?.fieldErrors) {
                    const fieldErrors = Object.fromEntries(
                        Object.entries(data.errors.fieldErrors).map(
                            ([key, value]) => [
                                key,
                                Array.isArray(value) ? value[0] : "",
                            ]
                        )
                    );

                    setErrors(fieldErrors);

                    return;
                }

                toast.error(data.message ?? "Failed to create report.");
                return;
            }

            const fullUrl = new URL(data.url, window.location.origin).toString();

            setGeneratedUrl(fullUrl);
            toast.success("Report created successfully.");

            setCopied(false);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }, [form]);

    const copyLink = useCallback(async () => {
        if (!generatedUrl) return;

        await navigator.clipboard.writeText(generatedUrl);

        toast.success("Link copied to clipboard.");

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 2000);
    }, [generatedUrl]);

    const value = useMemo(
        () => ({
            form,
            updateField,
            resetForm,
            isSubmitting,
            generatedUrl,
            copied,
            submitReport,
            copyLink,

            minecraftVersions,
            javaVersions,
            errors,
        }),
        [
            form,
            updateField,
            resetForm,
            isSubmitting,
            generatedUrl,
            copied,
            submitReport,
            copyLink,

            minecraftVersions,
            javaVersions,

            errors,
        ]
    );

    return (
        <ReportFormContext.Provider value={value}>
            {children}
        </ReportFormContext.Provider>
    );
}

export function useReportForm() {
    const context = useContext(ReportFormContext);

    if (!context) {
        throw new Error(
            "useReportForm must be used inside ReportFormProvider."
        );
    }

    return context;
}