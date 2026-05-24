"use client";

import Link from "next/link";
import {
  Stethoscope,
  Syringe,
  Siren,
  Baby,
  Apple,
  Thermometer,
  TrendingUp,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  Stethoscope,
  Syringe,
  Siren,
  Baby,
  Apple,
  Thermometer,
  TrendingUp,
};

export function ServicesGrid({ limit }: { limit?: number }) {
  const services = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our Services"
            title={
              <>
                Complete <span className="gradient-text">pediatric care</span> under one roof
              </>
            }
            description="From newborn care to growth monitoring, every service is delivered with the gentle expertise children deserve."
            className="max-w-2xl"
          />
          <MotionFade delay={0.1}>
            <Button asChild variant="outline" className="hidden lg:inline-flex">
              <Link href="/services">
                View All Services <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </MotionFade>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = ICON_MAP[s.icon] ?? Stethoscope;
            return (
              <MotionFade key={s.slug} delay={i * 0.05}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group block h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br from-brand-100/0 to-accent-100/40 group-hover:to-accent-100 transition-all" />
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-soft group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative font-display font-bold text-lg mt-5 text-foreground">
                    {s.title}
                  </h3>
                  <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">
                    {s.short}
                  </p>
                  <div className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </MotionFade>
            );
          })}
        </div>

        <div className="mt-10 text-center lg:hidden">
          <Button asChild variant="outline">
            <Link href="/services">
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
