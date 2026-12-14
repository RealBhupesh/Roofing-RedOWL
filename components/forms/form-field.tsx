import type { ReactNode } from "react";

/** Wires label, hint and error to a control. Spread the result of fieldIds() onto the input. */
export const fieldIds = (name: string, error?: string, hint?: boolean) => ({
  id: name,
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined,
});

export function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-2 flex items-start gap-2 text-[0.9375rem] leading-snug font-[500] text-danger">
      <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="8" cy="8" r="7" /><path d="M8 4.200v4.600M8 11v.8" /></svg>
      {error}
    </p>
  );
}

export function FormField({ name, label, optional, hint, error, children }: { name: string; label: string; optional?: boolean; hint?: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-[550]">
        {label}{optional && <span className="font-[400] text-moss"> (optional)</span>}
      </label>
      {children}
      {hint && <div id={`${name}-hint`} className="small mt-2 text-moss">{hint}</div>}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function ChoiceGroup({ name, legend, error, columns, children }: { name: string; legend: string; error?: string; columns: string; children: ReactNode }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined} className={error ? "choices-invalid" : ""}>
      <legend className="mb-2 font-[550]">{legend}</legend>
      <div className={`grid gap-2.5 ${columns}`}>{children}</div>
      <FieldError name={name} error={error} />
    </fieldset>
  );
}
