"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials({ limit }: { limit?: number }) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Parent Stories"
          title={
            <>
              Loved by parents — <span className="gradient-text">trusted by Sheikhpura</span>
            </>
          }
          description="Real words from real parents whose children we've had the honour to care for."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <MotionFade key={t.name} delay={i * 0.06}>
              <article className="group h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300 relative">
                <Quote className="absolute top-5 right-5 h-8 w-8 text-brand-100" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-brand-50"
                  />
                  <div className="leading-tight">
                    <div className="font-display font-bold text-sm text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </article>
            </MotionFade>
          ))}
        </div>
      </div>
    </section>
  );
}
