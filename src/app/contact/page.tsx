import { Clock, Mail, MapPin, MessageCircle, Phone, Siren } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { MapSection } from "@/components/home/MapSection";
import { MotionFade } from "@/components/shared/MotionFade";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact Sheikhpura Children's Hospital - Dallu Chowk Road, Bhojdih, Sheikhpura, Bihar 811105. 24x7 emergency support, WhatsApp & click-to-call.",
  path: "/contact",
});

const QUICK_CONTACTS = [
  {
    icon: Phone,
    title: "Call 24x7",
    primary: SITE.phone,
    href: SITE.phoneHref,
    note: "Doctor on duty round-the-clock",
    bg: "from-emergency-700 to-emergency-600",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Us",
    primary: "Message Now",
    href: `${SITE.whatsappHref}?text=${encodeURIComponent(
      "Hello, I have a question about Sheikhpura Children's Hospital."
    )}`,
    note: "Reply within minutes",
    bg: "from-emerald-600 to-emerald-500",
  },
  {
    icon: Mail,
    title: "Email",
    primary: SITE.email,
    href: `mailto:${SITE.email}`,
    note: "We respond within 24 hours",
    bg: "from-brand-700 to-brand-600",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="We're here whenever you need us"
        description="Call, message, or visit. Our doors and our hearts are open 24x7 for the children of Sheikhpura."
        crumbs={[{ label: "Contact" }]}
      />

      {/* Quick contacts */}
      <section className="py-12 md:py-16">
        <div className="container-wide grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUICK_CONTACTS.map((c, i) => (
            <MotionFade key={c.title} delay={i * 0.07}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group block rounded-2xl bg-gradient-to-br ${c.bg} text-white p-6 shadow-premium hover:-translate-y-1 transition-transform relative overflow-hidden`}
              >
                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20 relative">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display font-bold text-lg mt-5 relative">
                  {c.title}
                </h3>
                <div className="mt-2 font-bold text-base relative break-all">
                  {c.primary}
                </div>
                <p className="mt-1 text-xs text-white/85 relative">{c.note}</p>
              </a>
            </MotionFade>
          ))}
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-12 md:pb-16">
        <div className="container-wide grid lg:grid-cols-5 gap-6 items-start">
          <MotionFade className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl bg-white p-6 sm:p-7 ring-1 ring-border/60 shadow-soft">
              <h2 className="font-display text-2xl font-bold">
                Hospital Information
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                      Address
                    </div>
                    <div className="font-medium text-foreground leading-relaxed">
                      {SITE.addressLine1}
                      <br />
                      {SITE.addressLine2}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-emergency-50 text-emergency-700 ring-1 ring-emergency-100 shrink-0">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                      Phone (24x7)
                    </div>
                    <a
                      href={SITE.phoneHref}
                      className="font-bold text-foreground hover:text-brand-700"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 shrink-0">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                      Hours
                    </div>
                    <div className="font-medium text-foreground">
                      {SITE.hours}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100 shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                      Email
                    </div>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-medium text-foreground hover:text-brand-700 break-all"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emergency-700 to-emergency-600 text-white p-6 shadow-premium relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20 relative">
                <Siren className="h-5 w-5 animate-soft-pulse" />
              </span>
              <h3 className="font-display font-bold text-lg mt-4 relative">
                Emergency? Don&apos;t Wait.
              </h3>
              <p className="mt-1.5 text-sm text-white/85 leading-relaxed relative">
                A pediatrician is always on duty. For urgent help, call now or
                come straight in — no appointment needed.
              </p>
              <Button
                asChild
                className="mt-4 bg-white text-emergency-700 hover:bg-white/90 hover:text-emergency-800 w-full"
              >
                <a href={SITE.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Call Emergency
                </a>
              </Button>
            </div>
          </MotionFade>

          <MotionFade delay={0.1} className="lg:col-span-3">
            <form className="rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-border/60 shadow-soft space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Send us a message
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  We&apos;ll respond within minutes during operating hours.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cname">Full Name</Label>
                  <Input id="cname" name="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cphone">Phone</Label>
                  <Input
                    id="cphone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 9XXXXXXXXX"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cemail">Email</Label>
                <Input
                  id="cemail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="csubject">Subject</Label>
                <Input
                  id="csubject"
                  name="subject"
                  placeholder="How can we help?"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cmessage">Message</Label>
                <Textarea
                  id="cmessage"
                  name="message"
                  placeholder="Type your message..."
                  className="min-h-[140px]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-muted-foreground">
                  Your information is private &amp; never shared.
                </p>
                <div className="flex gap-2">
                  <Button asChild variant="outline">
                    <Link href="/appointment">Book Appointment</Link>
                  </Button>
                  <Button type="submit">Send Message</Button>
                </div>
              </div>
            </form>
          </MotionFade>
        </div>
      </section>

      <MapSection />
    </>
  );
}
