import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppButton } from "@/components/home/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema } from "@/lib/contact-schema";
import { submitContactMessage } from "@/lib/contact.functions";

const title = "Contact G.R.E.C. | Gospel Revival Evangelistic Church";
const description =
  "Contact Gospel Revival Evangelistic Church in Mlolongo, Nairobi to plan a visit, ask a question, or request prayer. Call, email, or send the church team a message.";
const keywords =
  "contact Gospel Revival Evangelistic Church, G.R.E.C. contact, church in Mlolongo, Nairobi church, church visit Nairobi, prayer request Kenya";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: "Gospel Revival Evangelistic Church" },
      { property: "og:locale", content: "en_KE" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.grechq.com/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "https://www.grechq.com/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: title,
          description,
          url: "https://www.grechq.com/contact",
          mainEntity: {
            "@type": "Church",
            name: "Gospel Revival Evangelistic Church",
            url: "https://www.grechq.com/",
            telephone: ["+254722593817", "+254726521019"],
            email: "hello@grechq.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "The Lord's Fellowship Centre, Mlolongo",
              addressLocality: "Nairobi",
              postalCode: "00507",
              addressCountry: "KE",
            },
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

type FormStatus =
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "saved" }
  | { kind: "error"; message: string }
  | null;

function ContactPage() {
  const submitMessage = useServerFn(submitContactMessage);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = contactFormSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Check your details and try again." });
      return;
    }

    setStatus({ kind: "sending" });

    try {
      const result = await submitMessage({ data: parsed.data });
      if (result.success) {
        formRef.current?.reset();
        setStatus(result.emailSent ? { kind: "sent" } : { kind: "saved" });
      } else {
        setStatus({ kind: "error", message: "We couldn't save your message. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't save your message. Please try again." });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="pt-20">
        <section className="section-y bg-surface">
          <div className="shell">
            <div className="mb-12 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-destructive">
                Contact G.R.E.C.
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                We’d love to hear from you
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Have a question, need prayer, or planning a visit? Send a note to our church family.
              </p>
            </div>

            <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="space-y-8">
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-display font-semibold">Visit us</p>
                      <address className="mt-1 text-sm not-italic leading-relaxed text-muted-foreground">
                        GREC Church HQ (Mlolongo)
                        <br />
                        P.O. Box 438 – 00507, Nairobi, Kenya
                      </address>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-display font-semibold">Call us</p>
                      <p className="mt-1 text-sm text-muted-foreground">0722 593 817 · 0726 521 019</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-display font-semibold">Email</p>
                      <a
                        href="mailto:hello@grechq.com"
                        className="mt-1 inline-block text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
                      >
                        hello@grechq.com
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Clock3 aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-display font-semibold">Service times</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Sunday 7:30 AM – 10:00 AM · 10:30 AM – 12:30 PM
                        <br />
                        Youth Service 12:30 PM – 1:30 PM
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="overflow-hidden rounded-md border border-border">
                  <iframe
                    title="Map to Gospel Revival Evangelistic Church"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d360.6712471059797!2d36.94322469808482!3d-1.3961477984087725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f0caf8218b693%3A0xfd3b1863005c5b06!2sGospel%20Revival%20Evangelistic%20Church!5e1!3m2!1sen!2ske!4v1787133954804!5m2!1sen!2ske"
                    loading="lazy"
                    className="h-72 w-full border-0"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="rounded-md border border-border bg-card p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold">Send us a message</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We’ll pass your note to the church team.
                </p>

                <form ref={formRef} className="mt-7 space-y-5" onSubmit={onSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-sm font-medium">Your name</label>
                      <Input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        placeholder="Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-sm font-medium">Email address</label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={255}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="text-sm font-medium">Subject</label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      required
                      minLength={3}
                      maxLength={120}
                      placeholder="How can we help?"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={2000}
                      rows={6}
                      placeholder="Write your message here"
                    />
                  </div>

                  {status && status.kind !== "sending" && (
                    <p
                      id="contact-form-status"
                      role={status.kind === "error" ? "alert" : "status"}
                      aria-live="polite"
                      className={status.kind === "error" ? "text-sm text-destructive" : "text-sm text-primary"}
                    >
                      {status.kind === "sent" && "Thank you. Your message has been sent to the G.R.E.C. team."}
                      {status.kind === "saved" &&
                        "Your message was saved, but we couldn’t deliver the email right now. Please call us if you need a quicker response."}
                      {status.kind === "error" && status.message}
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={status?.kind === "sending"}>
                    {status?.kind === "sending" ? "Sending…" : "Send message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}