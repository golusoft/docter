"use client";

import { Users, CalendarDays, ShieldCheck, Star } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { MotionFade } from "@/components/shared/MotionFade";

const ITEMS = [
  {
    icon: Users,
    value: 18000,
    suffix: "+",
    label: "Happy Children Treated",
    decimals: 0,
  },
  {
    icon: CalendarDays,
    value: 12,
    suffix: "+",
    label: "Years of Pediatric Trust",
    decimals: 0,
  },
  {
    icon: ShieldCheck,
    value: 24,
    suffix: "x7",
    label: "Emergency Availability",
    decimals: 0,
  },
  {
    icon: Star,
    value: 5.0,
    suffix: "★",
    label: "Parent Rating",
    decimals: 1,
  },
];

export function Counters() {
  return (
    <section className="relative">
      <div className="container-wide">
        <div className="relative -mb-12 z-10 rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 text-white p-8 sm:p-10 shadow-premium overflow-hidden">
          {/* deco */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-300/20 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-20" />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8">
            {ITEMS.map((it, i) => (
              <MotionFade key={it.label} delay={i * 0.07}>
                <div className="text-center lg:text-left">
                  <span className="inline-grid place-items-center h-11 w-11 rounded-xl bg-white/15 ring-1 ring-white/20">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                    <AnimatedCounter
                      value={it.value}
                      decimals={it.decimals}
                      suffix={it.suffix}
                    />
                  </div>
                  <div className="mt-1 text-sm text-white/80">{it.label}</div>
                </div>
              </MotionFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
