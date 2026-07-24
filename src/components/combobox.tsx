import React from "react";
import { cn } from "@/lib/utils";
import type { BaseFieldProps } from "@/types/form";

type SelectOption = {
    label: string;
    value: string;
};

type ComboboxProps =
    React.ComponentProps<"select"> &
    BaseFieldProps & {
        options: SelectOption[];
        placeholder?: string;
    };

function Combobox({
    className,
    options,
    placeholder = "Select an option",
    label,
    required,
    helperText,
    error,
    id,
    ...props
}: ComboboxProps) {

    const selectId = id ?? props.name;

    return (
        <div className="space-y-2">

            {label && (
                <label
                    htmlFor={selectId}
                    className="text-sm font-medium text-gray-900"
                >
                    {label}
                    {required && (
                        <span className="ml-1 text-red-500">*</span>
                    )}
                </label>
            )}

            <select
                id={selectId}
                data-slot="combobox"
                className={cn(
                    "h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-black focus:border-blue-500 focus:outline-none",
                    className
                )}
                {...props}
            >
                <option value="" disabled>
                    {placeholder}
                </option>

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {helperText && !error && (
                <p className="text-xs text-gray-500">{helperText}</p>
            )}

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}

        </div>
    );
}

export { Combobox };