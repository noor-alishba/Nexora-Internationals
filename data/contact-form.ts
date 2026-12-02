/**
 * CONTACT FORM SCHEMA — single source of truth for the form AND the API.
 *
 * NOTE: The reference site (therealminternational.com) loads its contact form
 * with JavaScript, so its exact fields could not be inspected automatically.
 * These are the standard enquiry fields. To match the reference exactly, edit
 * this array (add/remove/reorder fields, change labels, required flags or
 * dropdown options) — the form UI and the server-side validation both update.
 */

export type FieldType = "text" | "email" | "tel" | "select" | "textarea";

export type FormField = {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  options?: string[];
  autoComplete?: string;
  maxLength: number;
  minLength?: number;
  half?: boolean; // render at half width on desktop
};

export const serviceOptions = [
  "AI Development & AI Solutions",
  "Intelligent Automation",
  "Software Development",
  "Web Development",
  "Custom Technology Solutions",
  "IT Solutions",
  "Business Process Automation",
  "Digital Transformation",
  "Technical Support",
  "Other",
];

export const contactFields: FormField[] = [
  { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "Jane Smith", autoComplete: "name", maxLength: 100, minLength: 2, half: true },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "jane@company.com", autoComplete: "email", maxLength: 150, half: true },
  { name: "phone", label: "Phone Number", type: "tel", required: false, placeholder: "+1 (555) 000-0000", autoComplete: "tel", maxLength: 30, half: true },
  { name: "service", label: "Service Interested In", type: "select", required: true, options: serviceOptions, maxLength: 100, half: true },
  { name: "message", label: "Project Details", type: "textarea", required: true, placeholder: "Tell us about your goals, timeline and anything we should know…", maxLength: 3000, minLength: 10 },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,30}$/;

/** Shared validation used on the client and on the server. */
export function validateContact(values: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const clean: Record<string, string> = {};
  for (const f of contactFields) {
    const raw = values[f.name];
    const v = typeof raw === "string" ? raw.trim() : "";
    clean[f.name] = v;
    if (f.required && !v) {
      errors[f.name] = `${f.label} is required.`;
      continue;
    }
    if (!v) continue;
    if (v.length > f.maxLength) errors[f.name] = `${f.label} must be under ${f.maxLength} characters.`;
    else if (f.minLength && v.length < f.minLength) errors[f.name] = `${f.label} must be at least ${f.minLength} characters.`;
    else if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.name] = "Please enter a valid email address.";
    else if (f.type === "tel" && !PHONE_RE.test(v)) errors[f.name] = "Please enter a valid phone number.";
    else if (f.type === "select" && f.options && !f.options.includes(v)) errors[f.name] = "Please choose an option.";
  }
  return { ok: Object.keys(errors).length === 0, errors, clean };
}
