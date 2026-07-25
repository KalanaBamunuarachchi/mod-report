type RadioOption = {
  label: string;
  value: string;
};

type RadioGroupProps = {
  label?: string;
  name: string;
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
};

export function RadioGroup({ label, name, value, options, onChange, required = false, error }: Readonly<RadioGroupProps>) {
  return (
    <div>
      {label && (
        <p className="mb-3 text-sm font-medium text-zinc-900">
          {label} {required && <span className="text-red-500">*</span>}
        </p>
      )}

      <div className="flex flex-wrap gap-6">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 accent-zinc-900"
            />
            {option.label}
          </label>
        ))}
        {error && (
          <p className="mt-2 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}