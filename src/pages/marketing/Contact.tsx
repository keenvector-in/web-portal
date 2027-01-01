import { BookOpen, Check, Link, Mail, MessageCircle, Phone } from "@keenvector/kvcl";
import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Seo } from "../../components/Seo";
import { PageHero } from "../../components/site/PageHero";
import { Btn, Display, Eyebrow, Lead, Wrap } from "../../components/site/ui";
import { submitContact, type ContactResult } from "../../services/api/contact";
import { directContacts, phoneUrl, site, whatsappUrl } from "../../config/site";
import { env } from "../../config/env";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
}

const emptyForm: FormState = { name: "", businessName: "", email: "", phone: "", message: "" };

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.businessName.trim()) errors.businessName = "Enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email address.";
  if (!form.message.trim()) errors.message = "Tell us what you need help with.";
  return errors;
}

const fieldCls = (bad?: string) => `w-full rounded-[14px] border bg-white px-4 py-3 text-base text-kv-ink outline-none focus:border-kv-brand ${bad ? "border-red-500" : "border-kv-line"}`;

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      {label}
      {children}
      {error ? <span className="text-[13px] font-normal text-red-600">{error}</span> : null}
    </label>
  );
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [result, setResult] = useState<ContactResult>({});
  const [failure, setFailure] = useState("");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  const update = (key: keyof FormState) => (e: { target: { value: string } }) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus("submitting");
    try {
      setResult(await submitContact(form));
      setSentTo({ name: form.name.split(" ")[0], email: form.email });
      setStatus("sent");
      setForm(emptyForm);
    } catch (error) {
      // A missing VITE_CHAT_API_BASE_URL and a dead network look identical to the
      // visitor. Keep the friendly line for them, show the cause while developing.
      setFailure(error instanceof Error ? error.message : String(error));
      setStatus("error");
    }
  }

  const side: [typeof Mail, string, string, string][] = [
    [MessageCircle, "WhatsApp us", site.whatsappDisplay, whatsappUrl],
    [Phone, "Call us", site.whatsappDisplay, phoneUrl],
    [Mail, "Email", site.supportEmail, `mailto:${site.supportEmail}`],
    ...directContacts.map((c) => [Mail, c.label, c.email, `mailto:${c.email}`] as [typeof Mail, string, string, string]),
  ];

  return (
    <>
      <Seo title="Contact" description={`Get in touch with the ${site.name} team.`} />
      <PageHero scene="reply" lines={["Talk to a person,", "not a ticket queue."]} text="Questions about the product, pricing or connecting WhatsApp? Write to us here or message us on WhatsApp." />
      <section className="py-16 md:py-24">
        <Wrap className="grid items-start gap-10 md:grid-cols-[1.3fr_.7fr] md:gap-12">
          <div className="min-h-[460px] rounded-[28px] bg-white p-6 shadow-[0_1px_2px_rgba(18,19,23,.06)] md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div key="ok" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="py-12 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }} className="mx-auto mb-6 grid h-[72px] w-[72px] place-items-center rounded-full bg-kv-brand">
                    <Check size={36} color="#fff" />
                  </motion.div>
                  <Display size="md">Thanks, {sentTo.name}.</Display>
                  <Lead className="mx-auto mt-4">We'll reply to {sentTo.email}.</Lead>
                  {result.verify_code ? (
                    <p className="mx-auto mt-6 max-w-md rounded-xl border border-kv-line bg-kv-ground px-4 py-3 text-sm text-kv-muted">
                      Already talking to us on WhatsApp? Send the code <strong className="font-mono text-base text-kv-ink">{result.verify_code}</strong> from {result.claim_address} and we'll link this message to that chat.
                    </p>
                  ) : null}
                  <div className="mt-8"><Btn kind="ghost" onClick={() => setStatus("idle")}>Send another</Btn></div>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={handleSubmit} exit={{ opacity: 0, y: -16 }} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" error={errors.name}><input className={fieldCls(errors.name)} value={form.name} onChange={update("name")} autoComplete="name" /></Field>
                    <Field label="Business name" error={errors.businessName}><input className={fieldCls(errors.businessName)} value={form.businessName} onChange={update("businessName")} autoComplete="organization" /></Field>
                    <Field label="Work email" error={errors.email}><input className={fieldCls(errors.email)} type="email" value={form.email} onChange={update("email")} autoComplete="email" /></Field>
                    <Field label="Phone (optional)"><input className={fieldCls()} type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" /></Field>
                  </div>
                  <Field label="Message" error={errors.message}><textarea className={fieldCls(errors.message)} rows={5} value={form.message} onChange={update("message")} /></Field>
                  {status === "error" ? (
                    <div role="alert" className="grid gap-1">
                      <p className="text-sm text-red-600">Something went wrong sending your message. Try again in a moment, or message us on WhatsApp.</p>
                      {env.isDev && failure ? <p className="font-mono text-xs text-red-500">{failure}</p> : null}
                    </div>
                  ) : null}
                  <div><Btn type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Send message"}</Btn></div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
          <div className="grid gap-4">
            {side.map(([I, t, v, href]) => (
              <a key={t + v} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-[20px] bg-white p-5 text-kv-ink no-underline shadow-[0_1px_2px_rgba(18,19,23,.06)] hover:shadow-[0_2px_8px_rgba(18,19,23,.10)]">
                <span className={`grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] ${I === MessageCircle ? "bg-[#25D366] text-white" : "bg-kv-brand-soft text-kv-brand"}`}><I size={21} aria-hidden /></span>
                <span className="min-w-0"><b className="block">{t}</b><span className="block truncate text-[14.5px] text-kv-muted">{v}</span></span>
              </a>
            ))}
            <Link to="/developers" className="flex items-center gap-4 rounded-[20px] bg-white p-5 text-kv-ink no-underline shadow-[0_1px_2px_rgba(18,19,23,.06)] hover:shadow-[0_2px_8px_rgba(18,19,23,.10)]">
              <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] bg-kv-brand-soft text-kv-brand"><BookOpen size={21} aria-hidden /></span>
              <span><b className="block">Developer docs</b><span className="block text-[14.5px] text-kv-muted">docs.keenvector.in</span></span>
            </Link>
            <div className="mt-1 rounded-[20px] bg-kv-ink p-6 text-white">
              <Eyebrow light>Already a customer?</Eyebrow>
              <p className="leading-relaxed text-[rgba(226,232,255,.75)]">Email us from the address you signed up with, so we can find your account straight away.</p>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}
