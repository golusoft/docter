"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Stethoscope,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { SERVICES, SITE } from "@/lib/constants";

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Demo handler - integrate with your backend / WhatsApp / form API.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section className={compact ? "" : "section-padding bg-soft-gradient relative overflow-hidden"}>
      {!compact && <div className="absolute inset-0 bg-dot opacity-40" />}
      <div className={compact ? "" : "relative container-wide"}>
        {!compact && (
          <SectionHeading
            eyebrow="Book An Appointment"
            title={
              <>
                Schedule a visit — <span className="gradient-text">we&apos;ll take it from here</span>
              </>
            }
            description="Tell us a little about your child and we'll confirm your appointment within minutes."
          />
        )}

        <div
          className={
            compact
              ? "grid lg:grid-cols-1 gap-6"
              : "mt-12 grid lg:grid-cols-5 gap-8 items-start"
          }
        >
          {!compact && (
            <MotionFade className="lg:col-span-2 space-y-5">
              <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 text-white p-6 sm:p-8 shadow-premium relative overflow-hidden">
                <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
                <h3 className="font-display text-2xl font-bold">
                  We&apos;re here for your child
                </h3>
                <p className="mt-3 text-white/85 text-sm leading-relaxed">
                  Walk-ins are welcome 24x7. Or quickly reach us via phone or
                  WhatsApp — we&apos;ll respond within minutes.
                </p>

                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="grid place-items-center h-9 w-9 rounded-xl bg-white/15 ring-1 ring-white/20 shrink-0">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
                        Call us
                      </div>
                      <a
                        href={SITE.phoneHref}
                        className="font-bold text-base hover:underline"
                      >
                        {SITE.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid place-items-center h-9 w-9 rounded-xl bg-white/15 ring-1 ring-white/20 shrink-0">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
                        Hours
                      </div>
                      <div className="font-bold text-base">{SITE.hours}</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid place-items-center h-9 w-9 rounded-xl bg-white/15 ring-1 ring-white/20 shrink-0">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
                        Email
                      </div>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-bold text-base hover:underline break-all"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <a
                  href={`${SITE.whatsappHref}?text=${encodeURIComponent(
                    "Hello, I'd like to book an appointment for my child."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white px-5 py-2.5 text-sm font-bold shadow-soft transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </MotionFade>
          )}

          <MotionFade
            delay={compact ? 0 : 0.1}
            className={compact ? "" : "lg:col-span-3"}
          >
            <div className="rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-border/60 shadow-soft">
              {submitted ? (
                <div className="text-center py-10">
                  <span className="mx-auto grid place-items-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="font-display text-2xl font-bold mt-5">
                    Appointment Request Received
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                    Thank you! Our team will contact you within minutes to
                    confirm your appointment time.
                  </p>
                  <Button
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                  >
                    Book Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parent">Parent Name</Label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="parent"
                          name="parent"
                          required
                          placeholder="Your full name"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+91 9XXXXXXXXX"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName">Child&apos;s Name</Label>
                      <Input
                        id="childName"
                        name="childName"
                        required
                        placeholder="Child's name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="age">Child&apos;s Age</Label>
                      <Input
                        id="age"
                        name="age"
                        required
                        placeholder="e.g. 2 years"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="service">Service Needed</Label>
                      <Select name="service">
                        <SelectTrigger id="service">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICES.map((s) => (
                            <SelectItem key={s.slug} value={s.slug}>
                              {s.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                        <Input
                          id="date"
                          name="date"
                          type="date"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message (optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Briefly describe your child's symptoms or concern"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-muted-foreground inline-flex items-center gap-2">
                      <Stethoscope className="h-3.5 w-3.5 text-brand-600" />
                      Your information is private & secure.
                    </p>
                    <Button type="submit" size="lg" disabled={loading}>
                      {loading ? "Sending…" : "Confirm Appointment"}
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </MotionFade>
        </div>
      </div>
    </section>
  );
}
