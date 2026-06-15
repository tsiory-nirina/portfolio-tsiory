"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { profile, socials } from "@/data";
import { useEmailJS } from "@/hooks";
import { FadeIn } from "@/components/common/FadeIn";
import { SocialIcon } from "@/components/icons";
import {
  Button,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";

export function Contact() {
  const { sendEmail, loading, success, error } = useEmailJS();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sent = await sendEmail(form);
    if (sent) setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Section id="contact" aria-label="Contact">
      <Container>
        <FadeIn>
          <SectionHeading
            label="Contact"
            title="Travaillons ensemble"
            subtitle="Un projet, une collaboration ? Écrivez-moi."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mb-8 flex justify-center gap-4">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.icon === "email" ? undefined : "_blank"}
                rel={social.icon === "email" ? undefined : "noopener noreferrer"}
                className="flex size-11 items-center justify-center rounded-full bg-white text-text-secondary shadow-sm transition-all hover:bg-accent-soft hover:text-accent"
                aria-label={social.name}
              >
                <SocialIcon name={social.icon} size={18} />
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <a
            href={`mailto:${profile.email}`}
            className="mb-8 inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
          >
            <Mail size={16} />
            {profile.email}
          </a>
        </FadeIn>

        <FadeIn delay={0.25}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-md space-y-4 rounded-3xl border border-border bg-white p-8 text-left shadow-sm"
          >
            {(
              [
                { id: "name", label: "Nom", type: "text", key: "name" as const },
                { id: "email", label: "Email", type: "email", key: "email" as const },
                { id: "subject", label: "Sujet", type: "text", key: "subject" as const },
              ] as const
            ).map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-1 block text-sm font-medium text-text-primary"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  required
                  value={form[field.key]}
                  onChange={(e) =>
                    setForm({ ...form, [field.key]: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-bg-primary px-4 py-2.5 text-sm focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-text-primary"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-border bg-bg-primary px-4 py-2.5 text-sm focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}
            {success && (
              <p className="text-sm text-emerald-600">Message envoyé !</p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              <Send size={16} />
              {loading ? "Envoi..." : "Envoyer"}
            </Button>
          </form>
        </FadeIn>
      </Container>
    </Section>
  );
}
