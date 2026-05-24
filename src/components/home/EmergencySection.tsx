"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Siren,
  Phone,
  Ambulance,
  Activity,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionFade } from "@/components/shared/MotionFade";
import { SITE } from "@/lib/constants";

const QUICK = [
  { icon: Activity, title: "High Fever", text: "Sudden spikes, seizures" },
  { icon: Heart, title: "Breathing Issues", text: "Asthma, croup, choking" },
  { icon: Siren, title: "Accidents & Injuries", text: "Falls, cuts, burns" },
  { icon: Ambulance, title: "Severe Dehydration", text: "Vomiting, diarrhea" },
];

export function EmergencySection() {
  return (
    <section className="section-padding pt-28 lg:pt-36 relative">
      <div className="container-wide">
        <div className="relative grid lg:grid-cols-2 gap-10 items-center rounded-[2rem] bg-gradient-to-br from-emergency-700 via-emergency-600 to-emergency-700 text-white p-8 sm:p-12 shadow-premium overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <MotionFade>
              <span className="badge-soft bg-white/15 text-white ring-1 ring-white/20">
                <Siren className="h-3.5 w-3.5 animate-soft-pulse" />
                24x7 Emergency
              </span>
            </MotionFade>
            <MotionFade delay={0.05}>
              <h2 className="heading-2 mt-4 text-balance">
                Pediatric emergency? We&apos;re ready right now.
              </h2>
            </MotionFade>
            <MotionFade delay={0.1}>
              <p className="mt-4 text-white/85 text-base sm:text-lg leading-relaxed max-w-xl">
                Our emergency room is staffed by senior pediatricians round the
                clock — equipped with oxygen, nebulizer, and rapid triage so
                your child receives expert care in minutes, not hours.
              </p>
            </MotionFade>

            <MotionFade delay={0.2}>
              <div className="mt-7 grid sm:grid-cols-2 gap-3">
                {QUICK.map((q) => (
                  <div
                    key={q.title}
                    className="flex items-start gap-3 rounded-2xl bg-white/10 backdrop-blur-sm ring-1 ring-white/15 p-3.5"
                  >
                    <span className="grid place-items-center h-9 w-9 rounded-xl bg-white/15 shrink-0">
                      <q.icon className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-sm font-bold">{q.title}</div>
                      <div className="text-xs text-white/75">{q.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </MotionFade>

            <MotionFade delay={0.3}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-emergency-700 hover:bg-white/90 hover:text-emergency-800 shadow-soft"
                >
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" />
                    Call Emergency Now
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60"
                >
                  <Link href="/services#child-emergency-care">
                    Emergency Services <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </MotionFade>
          </div>

          {/* Visual */}
          <MotionFade delay={0.15}>
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1100&q=80"
                alt="Emergency pediatric care"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emergency-900/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md p-4 text-foreground shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emergency-100 text-emergency-700">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Emergency Hotline
                  </div>
                  <a
                    href={SITE.phoneHref}
                    className="font-display text-lg font-bold text-emergency-700"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>
            </div>
          </MotionFade>
        </div>
      </div>
    </section>
  );
}
