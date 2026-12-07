"use client";

import { useActionState } from "react";

import { saveVisitReport, type VisitReportState } from "@/app/restrooms/[id]/actions";

const initialState: VisitReportState = { status: "idle", message: "" };

type Option = { value: string; label: string };
function ReportChoice({ name, legend, options }: { name: string; legend: string; options: Option[] }) {
  return (
    <fieldset className="visit-report-question">
      <legend>{legend}</legend>
      <div className="visit-report-options">
        {options.map(({ value, label }) => <label key={value}><input type="radio" name={name} value={value} defaultChecked={value === "unknown"} /><span>{label}</span></label>)}
      </div>
    </fieldset>
  );
}

export function VisitReportForm({ restroomId }: { restroomId: string }) {
  const [state, action, pending] = useActionState(saveVisitReport.bind(null, restroomId), initialState);
  return (
    <form action={action} className="review-form visit-report-form">
      <p className="review-form-note">Tell the next visitor what you found today. Leave “Unsure” for anything you could not check.</p>
      <ReportChoice name="open_status" legend="Was it open?" options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }, { value: "unknown", label: "Unsure" }]} />
      <ReportChoice name="usable_status" legend="Was it usable?" options={[{ value: "yes", label: "Usable" }, { value: "no", label: "Out of order" }, { value: "unknown", label: "Unsure" }]} />
      <ReportChoice name="accessibility_status" legend="Accessibility observed" options={[{ value: "accessible", label: "Accessible" }, { value: "partly", label: "Partly" }, { value: "not_accessible", label: "Not accessible" }, { value: "unknown", label: "Unsure" }]} />
      <ReportChoice name="changing_table_status" legend="Changing table available?" options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }, { value: "unknown", label: "Unsure" }]} />
      {state.message ? <p aria-live="polite" className={state.status === "error" ? "form-message form-message-error" : "form-message form-message-success"}>{state.message}</p> : null}
      <button disabled={pending} type="submit">{pending ? "Saving…" : "Submit visit report"}</button>
    </form>
  );
}
