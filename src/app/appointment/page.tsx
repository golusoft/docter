import { Clock, MessageCircle, Phone, Siren } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { AppointmentForm } from "@/components/home/AppointmentForm";
import { MotionFade } from "@/components/shared/MotionFade";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Book Appointment",
  description:
    "Book an appointment online with senior pediatricians at Sheikhpura Children's Hospital. WhatsApp & 24x7 emergency contact also available.",
  path: "/appointment",
});

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Your Visit"
        title="Schedule a visit with a senior pediatrician"
        description="Fill the form below or reach us instantly via WhatsApp or call. Walk-ins welcome 24x7."
        crumbs={[{ label: "Appointment" }]}
      />

      <section className="py-12 md:py-16">
        <div className="container-wide grid lg:grid-cols-3 gap-6 items-start">
          <MotionFade className="lg:col-span-1 space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-emergency-700 to-emergency-600 text-white p-6 shadow-premium relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20 relative">
                <Siren className="h-5 w-5 animate-soft-pulse" />
              </span>
              <h3 className="font-display font-bold text-lg mt-4 relative">
                Pediatric Emergency?
              </h3>
              <p className="mt-1.5 text-sm text-white/85 leading-relaxed relative">
                Call our hotline immediately. A doctor is always on duty for
                rapid emergency care.
              </p>
              <Button
                asChild
                className="mt-4 bg-white text-emergency-700 hover:bg-white/90 hover:text-emergency-800 w-full"
              >
                <a href={SITE.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Call {SITE.phone}
                </a>
              </Button>
            </div>

            <div className="rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                <MessageCircle className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-lg mt-4">
                Instant WhatsApp Booking
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Prefer chat? Message us on WhatsApp for fast appointment
                confirmation.
              </p>
              <Button asChild variant="whatsapp" className="mt-4 w-full">
                <a
                  href={`${SITE.whatsappHref}?text=${encodeURIComponent(
                    "Hello, I'd like to book an appointment for my child."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Start WhatsApp Chat
                </a>
              </Button>
            </div>

            <div className="rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Clock className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-lg mt-4">
                Hospital Hours
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {SITE.hours}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Walk-ins welcome any time, day or night.
              </p>
            </div>
          </MotionFade>

          <div className="lg:col-span-2">
            <AppointmentForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
