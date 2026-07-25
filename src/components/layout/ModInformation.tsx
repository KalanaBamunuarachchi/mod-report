import React from "react";
import { Input } from "@/components/input";
import { Textarea } from "@/components/textarea";
import { Combobox } from "@/components/combobox";
import { useReportForm } from "@/context/report-form-context";

const modloaderOptions = [
  { label: "Fabric", value: "fabric" },
  { label: "Forge", value: "forge" },
  { label: "NeoForge", value: "neoforge" },
  { label: "Quilt", value: "quilt" },
];



function ModInformation() {
  const { form, updateField, minecraftVersions, errors, } = useReportForm();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Input
          label="Mod Name"
          name="modName"
          value={form.modName}
          onChange={(e) => updateField("modName", e.target.value)}
          placeholder="Sodium"
          required
          error={errors.modName}
        />

        <Input
          label="Mod Version"
          name="modVersion"
          value={form.modVersion}
          onChange={(e) => updateField("modVersion", e.target.value)}
          placeholder="0.6.13"
          required
          error={errors.modVersion}
        />

        <Combobox
          label="Mod Loader"
          name="modLoader"
          options={modloaderOptions}
          placeholder="Select mod loader"
          value={form.modLoader}
          onChange={(e) => updateField("modLoader", e.target.value)}
          required
          error={errors.modLoader}
        />

        <Input
          label="Loader Version"
          name="loaderVersion"
          value={form.loaderVersion}
          onChange={(e) => updateField("loaderVersion", e.target.value)}
          placeholder="0.16.10"
          error={errors.loaderVersion}
        />
        <Combobox
          label="Minecraft Version"
          name="minecraftVersion"
          value={form.minecraftVersion}
          options={minecraftVersions}
          onChange={(e) => updateField("minecraftVersion", e.target.value)}
          placeholder="1.21.1"
          className="lg:col-span-2"
          required
          error={errors.minecraftVersion}
        />
      </div>

      <Textarea
        label="Mod List"
        name="modList"
        value={form.modList}
        onChange={(e) => updateField("modList", e.target.value)}
        placeholder="Paste installed mods or modpack name here"
        className="min-h-32"
        error={errors.modList}
      />
    </div>
  );
}

export { ModInformation };