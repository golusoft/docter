"use client";

import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { SITE } from "@/lib/constants";

export function MapSection() {
  return (
    <section className="section-padding bg-soft-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-40" />
      <div className="relative container-wide">
        <SectionHeading
          eyebrow="Visit Us"
          title={
            <>
              Find us on the <span className="gradient-text">map</span>
            </>
          }
          description="Conveniently located at Dallu Chowk Road, Bhojdih — easy to reach from anywhere in Sheikhpura."
        />

        <MotionFade className="mt-12 grid lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2 rounded-2xl overflow-hidden ring-1 ring-border/60 shadow-soft bg-white aspect-[16/10] lg:aspect-auto">
            <iframe
              title={`${SITE.name} Map`}
              src={SITE.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] border-0"
            />
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-base mt-4">Address</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                {SITE.addressLine1}
                <br />
                {SITE.addressLine2}
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <a
                  href={SITE.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>

            <div className="rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emergency-100 text-emergency-700">
                <Phone className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-base mt-4">
                Call 24x7
              </h3>
              <a
                href={SITE.phoneHref}
                className="mt-1 block font-display text-lg font-bold text-emergency-700"
              >
                {SITE.phone}
              </a>
              <p className="mt-1 text-xs text-muted-foreground">
                Doctor on duty round-the-clock
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-6 shadow-premium relative overflow-hidden">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20">
                <Clock className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-base mt-4">Open Now</h3>
              <p className="mt-1 text-sm text-white/85">
                {SITE.hours}
              </p>
              <p className="mt-3 text-xs text-white/70">
                Walk-ins welcome any time, day or night.
              </p>
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}
