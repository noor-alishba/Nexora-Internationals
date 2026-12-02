"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Send, ChevronDown } from "lucide-react";
import { contactFields, validateContact, serviceOptions } from "@/data/contact-form";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const params = useSearchParams();
  const initial = Object.fromEntries(contactFields.map((f) => [f.name, ""])) as Record<string, string>;
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    const s = params.get("service");
    if (s) {
      const match = serviceOptions.find((o) => o.toLowerCase() === s.toLowerCase() || o.toLowerCase().startsWith(s.toLowerCase()));
      if (match) setValues((v) => ({ ...v, service: match }));
    }
  }, [params]);

  const update = (name: string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateContact(next).errors);
  };

  const blur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateContact(values).errors);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { ok, errors: errs } = validateContact(values);
    setErrors(errs);
    setTouched(Object.fromEntries(contactFields.map((f) => [f.name, true])));
    if (!ok) {
      playSound("error");
      const first = contactFields.find((f) => errs[f.name]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const hp = (formRef.current?.elements.namedItem("company_website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company_website: hp, elapsed: Date.now() - startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string> };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Something went wrong. Please try again.");
      }
      setStatus("success");
      setMessage(data.message || "Thank you! Your message has been sent. We'll get back to you shortly.");
      setValues(initial);
      setTouched({});
      playSound("success");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      playSound("error");
    }
  };

  const inputBase =
    "peer w-full rounded-2xl border bg-white/[0.04] px-5 pb-3 pt-7 text-white outline-none transition placeholder:text-transparent focus:bg-white/[0.07]";

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative" aria-describedby="form-status">
      {/* honeypot — hidden from people, catches bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {contactFields.map((f) => {
          const err = touched[f.name] ? errors[f.name] : undefined;
          const id = `cf-${f.name}`;
          const cls = cn(inputBase, err ? "border-red-500 focus:border-red-500" : "border-white/15 focus:border-red");
          const common = {
            id,
            name: f.name,
            required: f.required,
            "aria-required": f.required,
            "aria-invalid": !!err,
            "aria-describedby": err ? `${id}-err` : undefined,
            value: values[f.name],
            onBlur: () => blur(f.name),
            maxLength: f.maxLength,
          };
          return (
            <div key={f.name} className={cn("relative", !f.half && "md:col-span-2")}>
              {f.type === "textarea" ? (
                <textarea {...common} rows={6} placeholder={f.placeholder} onChange={(e) => update(f.name, e.target.value)} className={cn(cls, "resize-y")} />
              ) : f.type === "select" ? (
                <>
                  <select {...common} onChange={(e) => update(f.name, e.target.value)} className={cn(cls, "appearance-none pr-12 [&>option]:bg-navy-900", !values[f.name] && "text-white/40")}>
                    <option value="" disabled>Select a service</option>
                    {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                </>
              ) : (
                <input {...common} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} onChange={(e) => update(f.name, e.target.value)} className={cls} />
              )}
              <label htmlFor={id} className="pointer-events-none absolute left-5 top-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                {f.label} {f.required ? <span className="text-red">*</span> : <span className="normal-case tracking-normal text-white/35">(optional)</span>}
              </label>
              <AnimatePresence>
                {err && (
                  <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 flex items-center gap-1.5 text-sm text-red-300">
                    <AlertCircle className="h-3.5 w-3.5" /> {err}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/50"><span className="text-red">*</span> Required fields. We never share your details.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          data-sound="cta"
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-red px-8 py-4 font-display font-semibold text-white shadow-[0_10px_40px_-10px_rgba(139,30,45,.8)] transition hover:bg-red-700 disabled:opacity-70"
        >
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></>}
        </button>
      </div>

      <div id="form-status" aria-live="polite">
        <AnimatePresence>
          {(status === "success" || status === "error") && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn("mt-6 flex items-start gap-3 rounded-2xl border p-5", status === "success" ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100" : "border-red/40 bg-red/10 text-red-100")}
            >
              {status === "success" ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" /> : <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />}
              <p>{message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
