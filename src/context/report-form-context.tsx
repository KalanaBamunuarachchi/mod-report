"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode, } from "react";
import { toast } from "react-toastify";

import type { ReportForm } from "@/types/form";

type ReportFormContextType = {
    form: ReportForm;
    updateField: (name: keyof ReportForm, value: string) => void;
    resetForm: () => void;

    isSubmitting: boolean;
    generatedUrl: string | null;

    copied: boolean;

    submitReport: () => Promise<void>;
    copyLink: () => Promise<void>;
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
};

export function ReportFormProvider({
    children,
}: Readonly<ReportFormProviderProps>) {
    const [form, setForm] = useState<ReportForm>(initialForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const updateField = useCallback(
        (name: keyof ReportForm, value: string) => {
            setForm((prev) => ({
                ...prev,
                [name]: value,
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
                toast.error(data.message ?? "Failed to create report.");
                console.error(data);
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