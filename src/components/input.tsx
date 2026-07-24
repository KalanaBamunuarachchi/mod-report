import type { InputHTMLAttributes } from "react";
import type { BaseFieldProps } from "@/types/form";

type InputProps =
  InputHTMLAttributes<HTMLInputElement> &
  BaseFieldProps;

export function Input({
  label,
  required,
  helperText,
  error,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-zinc-900"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <input
        id={inputId}
        className={`w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900 ${className}`}
        {...props}
      />

      {helperText && !error && (
        <p className="text-xs text-zinc-500">{helperText}</p>
      )}

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}