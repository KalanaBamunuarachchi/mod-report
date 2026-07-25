import React from "react";
import { cn } from "@/lib/utils";
import type { BaseFieldProps } from "@/types/form";

type NumberInputProps =
  Omit<React.ComponentProps<"input">, "type" | "value" | "onChange"> &
  BaseFieldProps & {
    value: number | "";
    onChange: (value: number | "") => void;
    min?: number;
    max?: number;
    step?: number;
  };

function NumberInput({
  className,
  label,
  required,
  helperText,
  error,
  id,
  value,
  onChange,
  min = 1,
  max,
  step = 1,
  ...props
}: NumberInputProps) {
  const inputId = id ?? props.name;

  const increase = () => {
    const current = value === "" ? min : value;
    const next = current + step;

    if (max !== undefined && next > max) return;

    onChange(next);
  };

  const decrease = () => {
    if (value === "") return;

    const next = value - step;

    if (next < min) return;

    onChange(next);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-900"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="flex h-10 overflow-hidden rounded-lg border border-gray-300 bg-white">
        <button
          type="button"
          onClick={decrease}
          className="w-10 border-r border-gray-300 text-lg hover:bg-gray-100"
        >
          −
        </button>

        <input
          id={inputId}
          type="number"
          className={cn(
            "flex-1 border-0 text-center outline-none",
            className
          )}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) =>
            onChange(
              e.target.value === ""
                ? ""
                : Number(e.target.value)
            )
          }
          {...props}
        />

        <button
          type="button"
          onClick={increase}
          className="w-10 border-l border-gray-300 text-lg hover:bg-gray-100"
        >
          +
        </button>
      </div>

      {helperText && !error && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

export { NumberInput };