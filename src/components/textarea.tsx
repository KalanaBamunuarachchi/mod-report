import React from "react";
import { cn } from "@/lib/utils";
import type { BaseFieldProps } from "@/types/form";

type TextareaProps = React.ComponentProps<"textarea"> &
    BaseFieldProps;

function Textarea({
    className,
    label,
    required,
    helperText,
    error,
    id,
    ...props
}: TextareaProps) {

    const textareaId = id ?? props.name;

    return (
        <div className="space-y-2">

            {label && (
                <label
                    htmlFor={textareaId}
                    className="text-sm font-medium text-gray-900"
                >
                    {label}
                    {required && (
                        <span className="ml-1 text-red-500">*</span>
                    )}
                </label>
            )}

            <textarea
                id={textareaId}
                data-slot="textarea"
                className={cn(
                    "flex field-sizing-content min-h-32 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-black placeholder:text-gray-400 focus:border-blue-500 focus:outline-none",
                    className
                )}
                {...props}
            />

            {helperText && !error && (
                <p className="text-xs text-gray-500">{helperText}</p>
            )}

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}

        </div>
    );
}

export { Textarea };