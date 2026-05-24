"use client";

import {
  ShieldCheck,
  Clock,
  HeartHandshake,
  Sparkles,
  Stethoscope,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { WHY_CHOOSE_US } from "@/lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  ShieldCheck,
  Clock,
  HeartHandshake,
  Sparkles,
  Stethoscope,
  Smile,
};

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-soft-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-40" />
      <div className="relative container-wide">
        <SectionHeading
          eyebrow="Why Parents Trust Us"
          title={
            <>
              Built around <span className="gradient-text">your child</span> — every step of the way
            </>
          }
          description="Six reasons parents in Sheikhpura confidently choose us for their child's healthcare needs."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? ShieldCheck;
            return (
              <MotionFade key={item.title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-accent-50 text-brand-700 ring-1 ring-brand-100 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display font-bold text-lg mt-5 text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                  <div className="mt-5 h-px w-12 bg-gradient-to-r from-brand-500 to-accent-500 group-hover:w-20 transition-all" />
                </div>
              </MotionFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
