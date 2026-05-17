"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const getInitialValues = (): FormValues => {
  const subjectFromQuery = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("subject")
    : null;

  return {
    name: "",
    email: "",
    phone: "",
    subject: subjectFromQuery || "Nouvelle demande de contact depuis le site Daily Travel",
    message: "",
  };
};

const recipientEmail = "ayari897@gmail.com";

export default function ContactPage() {
  const searchParams = useSearchParams();
  const subjectFromQuery = searchParams.get("subject");
  const [values, setValues] = useState<FormValues>(getInitialValues);
  const [subjectTouched, setSubjectTouched] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const effectiveSubject = !subjectTouched && subjectFromQuery ? subjectFromQuery : values.subject;


  const config = useMemo(
    () => ({
      serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    }),
    []
  );

  const validate = (payload: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!payload.name.trim()) nextErrors.name = "Le nom complet est requis.";

    if (!payload.email.trim()) {
      nextErrors.email = "L'email est requis.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      nextErrors.email = "Veuillez saisir une adresse email valide.";
    }

    if (payload.phone.trim() && !/^[0-9+()\-\s]{6,20}$/.test(payload.phone)) {
      nextErrors.phone = "Veuillez saisir un numero de telephone valide.";
    }

    if (!payload.subject.trim()) {
      nextErrors.subject = "Le sujet est requis.";
    }

    if (!payload.message.trim()) {
      nextErrors.message = "Le message est requis.";
    } else if (payload.message.trim().length < 10) {
      nextErrors.message = "Message trop court (10 caracteres minimum).";
    }

    return nextErrors;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setStatusMessage("");

    const payload = { ...values, subject: effectiveSubject };
    const validationErrors = validate(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!config.serviceId || !config.templateId || !config.publicKey) {
      setStatus("error");
      setStatusMessage("Le service email n'est pas configure. Ajoutez les cles EmailJS dans .env.local.");
      return;
    }

    try {
      setSending(true);
      await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          // Variables matching your current EmailJS template
          title: payload.subject,
          name: values.name,
          email: values.email,
          time: new Date().toLocaleString(),
          message: values.message,

          // Extra variables kept for flexibility
          to_email: recipientEmail,
          to_name: "Daily Travel",
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          phone: values.phone || "Non renseigne",
          subject: payload.subject,
          sent_at: new Date().toISOString(),
        },
        { publicKey: config.publicKey }
      );

      setStatus("success");
      setStatusMessage("Message envoye avec succes. Nous vous contacterons rapidement.");
      setValues(getInitialValues());
      setSubjectTouched(false);
      setErrors({});
    } catch (error: unknown) {
      const fallback = "Echec de l'envoi. Verifiez les variables du template EmailJS et vos cles.";
      const details =
        typeof error === "object" && error !== null && "text" in error
          ? String((error as { text?: string }).text || "")
          : "";
      setStatus("error");
      setStatusMessage(details ? `Echec de l'envoi : ${details}` : fallback);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="relative h-[260px] overflow-hidden">
        <Image src="/heroes/contact-hero-generated.png" alt="Contact" fill sizes="100vw" quality={100} unoptimized className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#005baf]/80 to-transparent" />
        <div className="container-max relative mx-auto px-4 pt-20 md:px-10">
          <h1 className="text-[56px] font-bold leading-[58px] text-white">Contactez-nous</h1>
          <p className="mt-2 text-[13px] text-white">Nous sommes la pour vous aider a planifier votre prochain voyage exceptionnel.</p>
        </div>
      </section>

      <section className="container-max mx-auto grid gap-6 px-4 py-10 md:grid-cols-2 md:px-10">
        <div className="rounded-2xl border border-[#dbe2f1] bg-white p-6 shadow-[0_18px_35px_-24px_rgba(0,70,137,0.35)]">
          <h2 className="text-[38px] font-semibold text-[#005baf]">Envoyez-nous un message</h2>
          <form className="mt-4 space-y-3" onSubmit={onSubmit} noValidate>
            <div>
              <input
                className="w-full rounded-lg border border-[#c0c6d6] bg-[#fbfcff] px-3 py-2 text-[12px] outline-none transition focus:border-[#3f5f8f] focus:ring-2 focus:ring-[#d5e3ff]"
                placeholder="Nom complet"
                value={values.name}
                onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <p className="mt-1 text-[11px] text-[#ba1a1a]">{errors.name}</p> : null}
            </div>

            <div>
              <input
                className="w-full rounded-lg border border-[#c0c6d6] bg-[#fbfcff] px-3 py-2 text-[12px] outline-none transition focus:border-[#3f5f8f] focus:ring-2 focus:ring-[#d5e3ff]"
                placeholder="Adresse email"
                type="email"
                value={values.email}
                onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <p className="mt-1 text-[11px] text-[#ba1a1a]">{errors.email}</p> : null}
            </div>

            <div>
              <input
                className="w-full rounded-lg border border-[#c0c6d6] bg-[#fbfcff] px-3 py-2 text-[12px] outline-none transition focus:border-[#3f5f8f] focus:ring-2 focus:ring-[#d5e3ff]"
                placeholder="Telephone (optionnel)"
                value={values.phone}
                onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? <p className="mt-1 text-[11px] text-[#ba1a1a]">{errors.phone}</p> : null}
            </div>

            <div>
              <input
                className="w-full rounded-lg border border-[#c0c6d6] bg-[#fbfcff] px-3 py-2 text-[12px] outline-none transition focus:border-[#3f5f8f] focus:ring-2 focus:ring-[#d5e3ff]"
                placeholder="Sujet"
                value={effectiveSubject}
                onChange={(e) => {
                  setSubjectTouched(true);
                  setValues((prev) => ({ ...prev, subject: e.target.value }));
                }}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject ? <p className="mt-1 text-[11px] text-[#ba1a1a]">{errors.subject}</p> : null}
            </div>

            <div>
              <textarea
                className="w-full rounded-lg border border-[#c0c6d6] bg-[#fbfcff] px-3 py-2 text-[12px] outline-none transition focus:border-[#3f5f8f] focus:ring-2 focus:ring-[#d5e3ff]"
                rows={5}
                placeholder="Comment pouvons-nous vous aider a organiser votre voyage ?"
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? <p className="mt-1 text-[11px] text-[#ba1a1a]">{errors.message}</p> : null}
            </div>

            <button
              className="w-full rounded-lg bg-[#3f5f8f] py-2.5 text-[12px] font-bold text-white shadow-[0_8px_20px_-12px_rgba(0,70,137,0.6)] transition hover:bg-[#335382] disabled:opacity-70"
              disabled={sending}
              type="submit"
            >
              {sending ? "Envoi..." : "Envoyer le message"}
            </button>

            {status !== "idle" ? (
              <p className={`text-[12px] ${status === "success" ? "text-[#006d3f]" : "text-[#ba1a1a]"}`}>
                {statusMessage}
              </p>
            ) : null}
          </form>
        </div>

        <div className="space-y-4">
          <h2 className="text-[38px] font-semibold text-[#005baf]">Retrouvez-nous</h2>
          <div className="rounded-2xl border border-[#dbe2f1] bg-white p-5 shadow-[0_18px_35px_-24px_rgba(0,70,137,0.35)]">
            <p className="text-[14px] font-bold text-[#005baf]">Adresse</p>
            <p className="mt-1 text-[14px] text-[#404754]">Rue Sabet Khalile, Boufarik, Blida, Algerie</p>
            <p className="mt-2 text-[12px] text-[#717785]">Repere Google Maps: HWH4+4QV, Rue Sabet Khalile, Boufarik</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-1">
            <a href="tel:+213798123330" className="rounded-2xl border border-[#dbe2f1] bg-white p-5 shadow-[0_18px_35px_-24px_rgba(0,70,137,0.35)] transition hover:border-[#3f5f8f]">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#717785]">Telephone</p>
              <p className="mt-2 text-[30px] font-semibold leading-none text-[#005baf]">+213 798 12 33 30</p>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#dbe2f1] bg-white shadow-[0_18px_35px_-24px_rgba(0,70,137,0.35)]">
            <iframe
              title="Google Maps Daily Travel"
              src="https://www.google.com/maps?q=HWH4%2B4QV%2C%20Rue%20Sabet%20Khalile%2C%20Boufarik&output=embed"
              className="h-[240px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-2xl border border-[#dbe2f1] bg-gradient-to-br from-[#005baf] to-[#3f5f8f] p-5 text-white shadow-[0_20px_36px_-24px_rgba(0,70,137,0.6)]">
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">Disponibilite</p>
            <p className="mt-2 text-[16px]">Lun - Sam : 09:00 - 19:00</p>
            <p className="text-[14px] text-white/85">Reponse rapide sur WhatsApp et email.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="https://wa.me/213798123330" target="_blank" rel="noreferrer" className="rounded-md bg-white px-3 py-1.5 text-[12px] font-bold text-[#005baf]">WhatsApp</a>
              <a href="mailto:ayari897@gmail.com" className="rounded-md border border-white/40 px-3 py-1.5 text-[12px] font-bold text-white">Email</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}




