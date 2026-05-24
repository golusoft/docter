"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { DOCTORS } from "@/lib/constants";

export function SpecialistsSection() {
  return (
    <section className="section-padding bg-soft-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-40" />
      <div className="relative container-wide">
        <SectionHeading
          eyebrow="Meet The Specialists"
          title={
            <>
              Senior <span className="gradient-text">child specialists</span> trusted by parents
            </>
          }
          description="A handpicked team of pediatricians and neonatologists with years of experience caring for the children of Sheikhpura."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DOCTORS.map((d, i) => (
            <MotionFade key={d.slug} delay={i * 0.06}>
              <div className="group h-full rounded-2xl bg-white p-4 ring-1 ring-border/60 shadow-soft hover:shadow-premium transition-all duration-300">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-100">
                    <BadgeCheck className="h-3 w-3" />
                    {d.experience}
                  </div>
                </div>
                <div className="p-2 pt-4">
                  <h3 className="font-display font-bold text-base text-foreground">
                    {d.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-700 mt-0.5">
                    {d.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {d.specialization}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <GraduationCap className="h-3 w-3" />
                    {d.qualifications.join(" • ")}
                  </div>
                </div>
              </div>
            </MotionFade>
          ))}
        </div>

        <MotionFade delay={0.3}>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/doctors">
                Meet All Doctors <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}
