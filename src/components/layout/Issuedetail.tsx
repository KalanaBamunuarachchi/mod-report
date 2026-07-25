import { Input } from "@/components/input";
import { RadioGroup } from "@/components/radiogroup";
import { Textarea } from "@/components/textarea";
import { useReportForm } from "@/context/report-form-context";

const occursOnOptions = [
  { label: "Singleplayer", value: "SINGLEPLAYER" },
  { label: "Server", value: "SERVER" },
  { label: "Both", value: "BOTH" },
];

function Issuedetail() {
  const { form, updateField, errors } = useReportForm();

  return (
    <div className="space-y-6">
      <RadioGroup
        label="Where does the issue occur?"
        name="occursOn"
        value={form.occursOn}
        options={occursOnOptions}
        onChange={(value) => updateField("occursOn", value)}
        required
        error={errors.occursOn}
      />

      <Input
        label="Issue Title"
        name="issueTitle"
        value={form.issueTitle}
        onChange={(e) => updateField("issueTitle", e.target.value)}
        placeholder="Game crashes when opening the trading stall"
        required
        error={errors.issueTitle}
      />

      <Textarea
        label="Description"
        name="description"
        value={form.description}
        onChange={(e) => updateField("description", e.target.value)}
        placeholder="Describe what happened, what you expected, and how to reproduce the issue."
        className="min-h-40"
        required
        error={errors.description}
      />
    </div>
  );
}

export { Issuedetail };