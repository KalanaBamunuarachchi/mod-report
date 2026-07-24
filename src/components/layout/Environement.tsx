import React from "react";
import { Input } from "@/components/input";
import { Combobox } from "@/components/combobox";
import { useReportForm } from "@/context/report-form-context";

const osOptions = [
  { label: "Windows 11", value: "win11" },
  { label: "Windows 10", value: "win10" },
  { label: "Linux", value: "linux" },
  { label: "macOS", value: "macos" },
];

function Environement() {
  const { form, updateField } = useReportForm();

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
      />

      <Input
        label="Java Version"
        name="javaVersion"
        value={form.javaVersion}
        onChange={(e) => updateField("javaVersion", e.target.value)}
        placeholder="Java 17"
      />

      <Input
        label="RAM"
        name="ram"
        value={form.ram}
        onChange={(e) => updateField("ram", e.target.value)}
        placeholder="8GB"
      />
    </div>
  );
}

export { Environement };