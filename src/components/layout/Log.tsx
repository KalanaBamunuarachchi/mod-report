import { Textarea } from "@/components/textarea";
import { useReportForm } from "@/context/report-form-context";

function Log() {
  const { form, updateField, errors} = useReportForm();

  return (
    <Textarea
      label="Log File Content"
      name="logContent"
      value={form.logContent}
      onChange={(e) => updateField("logContent", e.target.value)}
      placeholder="Paste crash reports, latest.log, or related error output here..."
      className="min-h-64 font-mono text-xs"
      error={errors.logContent}
    />
  );
}

export { Log };