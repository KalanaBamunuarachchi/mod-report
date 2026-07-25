import React from "react";
import { Input } from "@/components/input";
import { Combobox } from "@/components/combobox";
import { useReportForm } from "@/context/report-form-context";
import { NumberInput } from "@/components/number-input";

const osOptions = [
  { label: "Windows 11", value: "win11" },
  { label: "Windows 10", value: "win10" },
  { label: "Linux", value: "linux" },
  { label: "macOS", value: "macos" },
];

function Environement() {

  const { form, updateField, javaVersions, errors, } = useReportForm();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Combobox
        label="Operating System"
        name="operatingSystem"
        options={osOptions}
        placeholder="Select OS"
        value={form.operatingSystem}
        onChange={(e) => updateField("operatingSystem", e.target.value)}
        required
        error={errors.operatingSystem}
      />

      <Combobox
        label="Java Version"
        name="javaVersion"
        options={javaVersions}
        value={form.javaVersion}
        onChange={(e) => updateField("javaVersion", e.target.value)}
        placeholder="Select Java Version"
        error={errors.javaVersion}
      />

      <NumberInput
        label="RAM (GB)"
        name="ram"
        value={form.ram === "" ? "" : Number(form.ram)}
        onChange={(value) =>
          updateField("ram", value === "" ? "" : String(value))
        }
        min={1}
        error={errors.ram}
      />
    </div>
  );
}

export { Environement };