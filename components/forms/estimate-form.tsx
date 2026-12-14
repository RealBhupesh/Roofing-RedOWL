"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/shared/button";
import type { SiteMode } from "@/config/schema";
import { getEstimateAdapter } from "@/lib/estimate-adapter";
import { contactOptions, emptyDraft, estimateSchema, NOTES_LIMIT, parseServiceParam, propertyOptions, sampleDraft, serviceOptions, stepFields, timeframeOptions, type EstimateDraft, type EstimateRequest } from "@/lib/estimate-schema";
import { EstimateConfirmation, type EstimateSummary } from "./estimate-confirmation";
import { ChoiceGroup, FieldError, fieldIds, FormField } from "./form-field";

const stepTitles = ["About the project", "Contact details"];

export function EstimateForm({ mode }: { mode: SiteMode }) {
  const [step, setStep] = useState(0);
  const [summary, setSummary] = useState<EstimateSummary | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [fromArea, setFromArea] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  const { register: registerField, handleSubmit, trigger, reset, setValue, getValues, control, formState } = useForm<EstimateDraft, unknown, EstimateRequest>({
    resolver: zodResolver(estimateSchema) as never,
    defaultValues: emptyDraft,
    mode: "onSubmit",
  });
  const { errors, isSubmitting } = formState;
  // A shown error is rechecked on every change, so it clears as soon as the value is valid.
  // Never on blur: removing a message there would shift the layout under the next click.
  const register = (name: keyof EstimateDraft) =>
    registerField(name, {
      onChange: () => {
        const affected = name === "contactMethod" ? (["contactMethod", "phone"] as const) : ([name] as const);
        const shown = affected.filter((field) => errors[field]);
        if (shown.length) void trigger([...shown]);
      },
    });
  const error = (name: keyof EstimateDraft) => errors[name]?.message as string | undefined;
  const notes = useWatch({ control, name: "notes" }) ?? "";
  const contactMethod = useWatch({ control, name: "contactMethod" });

  // The page is static, so the query string is read after load.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = parseServiceParam(params.get("service"));
    if (service && !getValues("service")) setValue("service", service);
    if (params.get("from") === "service-area") queueMicrotask(() => setFromArea(true));
  }, [getValues, setValue]);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    stepHeading.current?.focus();
  }, [step, summary]);

  const goTo = (next: number) => {
    moveFocus.current = true;
    setStep(next);
    setAnnouncement(`Step ${next + 1} of 2: ${stepTitles[next]}`);
  };

  const onContinue = async () => {
    if (await trigger([...stepFields[0]], { shouldFocus: true })) goTo(1);
    else setAnnouncement("Some answers are missing or need a fix.");
  };

  const onSubmit = handleSubmit(
    async (request) => {
      setAnnouncement("Completing the demo request");
      await getEstimateAdapter(mode).submit(request);
      const { service, property, zip, timeframe } = request;
      setSummary({ service, property, zip, timeframe });
      reset(emptyDraft);
      setAnnouncement("Demo request complete. No information was sent to a contractor.");
    },
    () => setAnnouncement("Some answers are missing or need a fix."),
  );

  const fillSample = () => {
    reset({ ...sampleDraft, service: getValues("service") || sampleDraft.service });
    setAnnouncement("Sample details added to both steps.");
  };

  const startAgain = () => {
    reset(emptyDraft);
    setSummary(null);
    goTo(0);
  };

  return (
    <div>
      <p role="status" className="sr-only">{announcement}</p>
      {summary ? (
        <EstimateConfirmation summary={summary} onReset={startAgain} />
      ) : (
        <form
          noValidate
          aria-label="Estimate request (demonstration)"
          onSubmit={(event) => {
            event.preventDefault();
            void (step === 0 ? onContinue() : onSubmit());
          }}
        >
          <div className="flex flex-col gap-4 rounded-xl bg-[#fdf1e6] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
            <p className="leading-snug"><strong className="font-[600]">This is a demo. Use sample details only.</strong> Nothing you enter will be sent or stored.</p>
            <Button tone="outline" onClick={fillSample} className="min-h-12! shrink-0">Fill with sample details</Button>
          </div>

          <ol aria-label="Progress" className="mt-10 grid grid-cols-2 gap-3">
            {stepTitles.map((title, i) => (
              <li key={title} aria-current={i === step ? "step" : undefined} className={`border-t-4 pt-3 leading-snug ${i <= step ? "border-rust" : "border-forest/20 text-moss"}`}>
                <span className="small block">Step {i + 1} of 2{i < step && <span className="sr-only">, completed</span>}</span>
                <span className={i === step ? "font-[550]" : ""}>{title}</span>
              </li>
            ))}
          </ol>

          <h2 ref={stepHeading} tabIndex={-1} className="heading mt-12 outline-none">{step === 0 ? "Tell us about the roof." : "How should we reach you?"}</h2>

          {/* Keyed, so React never turns "Back" into the submit button halfway through a click. */}
          {step === 0 ? (
            <div key="project" className="mt-8 grid gap-9">
              <ChoiceGroup name="service" legend="Service needed" error={error("service")} columns="sm:grid-cols-2">
                {serviceOptions.map((o) => (
                  <label key={o.value} className="choice"><input type="radio" value={o.value} {...register("service")} />{o.label}</label>
                ))}
              </ChoiceGroup>
              <ChoiceGroup name="property" legend="Property type" error={error("property")} columns="sm:grid-cols-3">
                {propertyOptions.map((o) => (
                  <label key={o.value} className="choice"><input type="radio" value={o.value} {...register("property")} />{o.label}</label>
                ))}
              </ChoiceGroup>
              <div className="grid items-start gap-9 sm:grid-cols-2 sm:gap-6">
                <FormField name="zip" label="ZIP code" error={error("zip")} hint={fromArea ? "A contractor would use this to confirm whether they cover the property." : undefined}>
                  <input type="text" inputMode="numeric" autoComplete="off" maxLength={10} className="control" {...fieldIds("zip", error("zip"), fromArea)} {...register("zip")} />
                </FormField>
                <FormField name="timeframe" label="Timeframe" error={error("timeframe")}>
                  <select className="control" {...fieldIds("timeframe", error("timeframe"))} {...register("timeframe")}>
                    <option value="" disabled>Choose one</option>
                    {timeframeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </FormField>
              </div>
              <FormField name="notes" label="Project notes" optional error={error("notes")} hint={<span className="flex justify-between gap-6"><span>Please leave out anything sensitive, such as access codes or account numbers.</span><span className={`shrink-0 ${notes.length > NOTES_LIMIT ? "font-[600] text-danger" : ""}`}>{notes.length} / {NOTES_LIMIT}</span></span>}>
                <textarea rows={4} autoComplete="off" className="control resize-y" {...fieldIds("notes", error("notes"), true)} {...register("notes")} />
              </FormField>
              <div><Button type="submit" className="w-full sm:w-auto">Continue to contact details</Button></div>
            </div>
          ) : (
            <div key="contact" className="mt-8 grid gap-9">
              <FormField name="name" label="Name" error={error("name")}>
                <input type="text" autoComplete="off" className="control" {...fieldIds("name", error("name"))} {...register("name")} />
              </FormField>
              <div className="grid items-start gap-9 sm:grid-cols-2 sm:gap-6">
                <FormField name="email" label="Email" error={error("email")}>
                  <input type="email" autoComplete="off" spellCheck={false} className="control" {...fieldIds("email", error("email"))} {...register("email")} />
                </FormField>
                <FormField name="phone" label="Phone" optional={contactMethod !== "phone"} error={error("phone")}>
                  <input type="tel" autoComplete="off" className="control" {...fieldIds("phone", error("phone"))} {...register("phone")} />
                </FormField>
              </div>
              <ChoiceGroup name="contactMethod" legend="Preferred contact method" error={error("contactMethod")} columns="grid-cols-2">
                {contactOptions.map((o) => (
                  <label key={o.value} className="choice"><input type="radio" value={o.value} {...register("contactMethod")} />{o.label}</label>
                ))}
              </ChoiceGroup>
              <div>
                <label className="flex cursor-pointer items-start gap-3.5 py-1">
                  <input type="checkbox" className="mt-0.5 size-6 shrink-0 accent-rust" aria-invalid={error("acknowledged") ? true : undefined} aria-describedby={error("acknowledged") ? "acknowledged-error" : undefined} {...register("acknowledged")} />
                  <span>I understand this is a demonstration and no real request will be sent.</span>
                </label>
                <FieldError name="acknowledged" error={error("acknowledged")} />
              </div>
              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <Button tone="outline" onClick={() => goTo(0)} disabled={isSubmitting}>Back</Button>
                <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Completing…" : "Submit demo request"}</Button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
