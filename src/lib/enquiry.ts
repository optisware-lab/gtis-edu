/** Shared validation for admissions and contact enquiries (client + server). */

export const DEPARTMENT_OPTIONS = ["Preschool", "Primary School", "Junior High School", "Not sure yet"] as const;

export type EnquiryKind = "admissions" | "contact";

export type EnquiryInput = {
  kind: EnquiryKind;
  parentName: string;
  phone: string;
  email: string;
  studentName?: string;
  department?: string;
  subject?: string;
  message: string;
  consent?: boolean;
  website?: string; // honeypot, must stay empty
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Ghana and international numbers: digits, spaces, +, -, (), 9–15 digits total.
const PHONE_RE = /^\+?[\d\s\-()]{9,20}$/;

export function clean(s: unknown, max = 2000) {
  return typeof s === "string" ? s.trim().slice(0, max) : "";
}

export function validateEnquiry(raw: Partial<EnquiryInput>): { data: EnquiryInput; errors: FieldErrors } {
  const kind: EnquiryKind = raw.kind === "contact" ? "contact" : "admissions";
  const data: EnquiryInput = {
    kind,
    parentName: clean(raw.parentName, 120),
    phone: clean(raw.phone, 30),
    email: clean(raw.email, 160),
    studentName: clean(raw.studentName, 120),
    department: clean(raw.department, 60),
    subject: clean(raw.subject, 160),
    message: clean(raw.message, 3000),
    consent: raw.consent === true,
    website: clean(raw.website, 200),
  };
  const errors: FieldErrors = {};
  const nameLabel = kind === "admissions" ? "parent or guardian’s" : "";

  if (data.parentName.length < 2) errors.parentName = `Please enter your ${nameLabel} name.`.replace("  ", " ");
  const digits = data.phone.replace(/\D/g, "");
  if (!PHONE_RE.test(data.phone) || digits.length < 9 || digits.length > 15)
    errors.phone = "Please enter a valid telephone number, e.g. 026 620 0616.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (kind === "admissions") {
    if (!data.studentName || data.studentName.length < 2) errors.studentName = "Please enter your child’s name.";
    if (!data.department || !(DEPARTMENT_OPTIONS as readonly string[]).includes(data.department))
      errors.department = "Please choose a department.";
  }
  if (data.message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (!data.consent) errors.consent = "Please confirm we may contact you about your enquiry.";

  return { data, errors };
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
