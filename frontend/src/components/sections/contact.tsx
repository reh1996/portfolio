"use client";

import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import type { Profile } from "@/lib/types";
import { api } from "@/lib/api";
import { SectionHeading } from "../ui/section-heading";
import { Reveal } from "../ui/reveal";
import { Card } from "../ui/card";
import { Magnetic } from "../ui/magnetic";

type Status = "idle" | "sending" | "success" | "rate_limited" | "error";

const inputCls =
  "w-full rounded border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-accent";

export function Contact({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      await api.contact({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        subject: String(data.get("subject") ?? ""),
        message: String(data.get("message") ?? ""),
      });
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus(err instanceof Error && err.message === "rate_limited" ? "rate_limited" : "error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading label={t("contact.label")} title={t("contact.title")} />

      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="flex h-full flex-col justify-between gap-8">
            <p className="text-lg leading-relaxed text-muted">{t("contact.subtitle")}</p>
            <div className="space-y-3 text-sm">
              <p className="text-muted">
                {t("contact.orEmail")}{" "}
                <a href={`mailto:${profile.email}`} className="text-accent transition-opacity hover:opacity-80">
                  {profile.email}
                </a>
              </p>
              <div className="flex gap-5">
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-ink">
                  GitHub ↗
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-ink">
                  LinkedIn ↗
                </a>
              </div>
              <p className="font-mono text-xs text-muted/80">{profile.location}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-3">
          <Card className="p-6 md:p-8">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs text-muted">
                    {t("contact.name")}
                  </label>
                  <input id="contact-name" name="name" required className={inputCls} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs text-muted">
                    {t("contact.email")}
                  </label>
                  <input id="contact-email" name="email" type="email" required className={inputCls} autoComplete="email" />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs text-muted">
                  {t("contact.subject")}
                </label>
                <input id="contact-subject" name="subject" className={inputCls} />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs text-muted">
                  {t("contact.message")}
                </label>
                <textarea id="contact-message" name="message" required minLength={10} rows={5} className={`${inputCls} resize-none`} />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="bg-accent-fill flex h-12 items-center rounded px-8 font-display text-lg tracking-wide text-[#212121] uppercase transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    {status === "sending" ? t("contact.sending") : t("contact.send")}
                  </button>
                </Magnetic>
                <span role="status" aria-live="polite">
                  {status === "success" && (
                    <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-accent text-sm">
                      {t("contact.success")}
                    </motion.span>
                  )}
                  {status === "rate_limited" && <span className="text-error text-sm">{t("contact.rateLimited")}</span>}
                  {status === "error" && <span className="text-error text-sm">{t("contact.error")}</span>}
                </span>
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
