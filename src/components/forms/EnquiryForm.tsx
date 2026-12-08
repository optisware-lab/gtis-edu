"use client";

import { cloneElement, useId, useRef, useState, type FormEvent, type ReactElement } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { DEPARTMENT_OPTIONS, validateEnquiry, type EnquiryInput, type EnquiryKind, type FieldErrors } from "@/lib/enquiry";
import site from "@content/site.json";

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm({ kind = "admissions", defaultDepartment }: { kind?: EnquiryKind; defaultDepartment?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<{ message: string; notConfigured?: boolean } | null>(null);
  const isAdmissions = kind === "admissions";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Partial<EnquiryInput> = {
      kind,
      parentName: String(fd.get("parentName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      studentName: String(fd.get("studentName") ?? ""),
      department: String(fd.get("department") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
    };

    const { errors: v } = validateEnquiry(payload);
    setErrors(v);
    setServerError(null);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        notConfigured?: boolean;
      };
      if (res.ok && json.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (json.fieldErrors) setErrors(json.fieldErrors);
      setServerError({ message: json.error ?? "Something went wrong.", notConfigured: json.notConfigured });
      setStatus("error");
    } catch {
      setServerError({ message: "We could not reach the server. Please check your connection and try again." });
      setStatus("error");
    }
  }

  const id = (n: string) => `${uid}-${n}`;

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="rounded-[var(--radius-card)] border border-teal-500/30 bg-white p-10 text-center shadow-soft"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-teal-600" aria-hidden="true" />
        <h3 className="mt-5 text-3xl font-medium text-navy-900">Thank you. Your message has been sent.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Our {isAdmissions ? "admissions office" : "team"} will be in touch soon. For anything urgent, call us on{" "}
          <a className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4" href={`tel:${site.phones[0].tel}`}>
            {site.phones[0].display}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-navy-900/20 px-6 font-semibold text-navy-900 hover:bg-navy-900 hover:text-ivory-50"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-describedby={id("req")}
      className="rounded-[var(--radius-card)] bg-white p-6 shadow-soft ring-1 ring-navy-900/5 sm:p-10"
    >
      <p id={id("req")} className="text-sm text-muted">
        Fields marked <span className="text-[#b42318]">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id={id("parentName")} label={isAdmissions ? "Parent/Guardian name" : "Your name"} error={errors.parentName} required>
          <input name="parentName" autoComplete="name" className="field" />
        </Field>
        <Field id={id("phone")} label="Telephone number" error={errors.phone} required>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="e.g. 026 620 0616" className="field" />
        </Field>
        <Field id={id("email")} label="Email address" error={errors.email} required className="sm:col-span-2">
          <input name="email" type="email" autoComplete="email" className="field" />
        </Field>

        {isAdmissions ? (
          <>
            <Field id={id("studentName")} label="Student’s name" error={errors.studentName} required>
              <input name="studentName" autoComplete="off" className="field" />
            </Field>
            <Field id={id("department")} label="Desired department" error={errors.department} required>
              <select name="department" defaultValue={defaultDepartment ?? ""} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230c1d3c%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10">
                <option value="" disabled>
                  Choose a department
                </option>
                {DEPARTMENT_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </Field>
          </>
        ) : (
          <Field id={id("subject")} label="Subject" error={errors.subject} className="sm:col-span-2">
            <input name="subject" className="field" />
          </Field>
        )}

        <Field id={id("message")} label="Message" error={errors.message} required className="sm:col-span-2">
          <textarea
            name="message"
            rows={5}
            className="field resize-y"
            placeholder={isAdmissions ? "Tell us your child’s age and current class, and any questions you have." : "How can we help?"}
          />
        </Field>

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>Leave this field empty</label>
          <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id={id("consent")}
              name="consent"
              type="checkbox"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? id("consent-err") : undefined}
              className="mt-1 h-5 w-5 shrink-0 rounded border-navy-900/30 accent-navy-900"
            />
            <label htmlFor={id("consent")} className="text-sm leading-relaxed text-muted">
              I agree that GTIS may use these details to respond to my enquiry. See our{" "}
              <a href="/privacy" className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4">
                privacy notice
              </a>
              . <span className="text-[#b42318]">*</span>
            </label>
          </div>
          {errors.consent && (
            <p id={id("consent-err")} className="mt-2 flex items-center gap-1.5 text-sm text-[#b42318]">
              <AlertCircle className="h-4 w-4" aria-hidden="true" /> {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div aria-live="polite" className="mt-6">
        <AnimatePresence>
          {serverError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="rounded-xl border border-[#b42318]/25 bg-[#fef3f2] p-4 text-sm text-[#7a271a]"
            >
              <p className="flex items-center gap-2 font-semibold">
                <AlertCircle className="h-4 w-4" aria-hidden="true" /> {serverError.message}
              </p>
              <p className="mt-1.5 leading-relaxed">
                Please contact us directly on{" "}
                <a className="font-semibold underline" href={`tel:${site.phones[0].tel}`}>
                  {site.phones[0].display}
                </a>{" "}
                or email{" "}
                <a className="font-semibold underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-8 py-4 font-semibold text-ivory-50 transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            {isAdmissions ? "Send admissions enquiry" : "Send message"}
            <Send className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactElement<Record<string, unknown>>;
}) {
  const errId = `${id}-err`;
  // Inject id / aria props into the single child control.
  const control = cloneElement(children, {
    id,
    required,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
  });
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy-900">
        {label} {required && <span className="text-[#b42318]">*</span>}
      </label>
      {control}
      {error && (
        <p id={errId} className="mt-2 flex items-center gap-1.5 text-sm text-[#b42318]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}
