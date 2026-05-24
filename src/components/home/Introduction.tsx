"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, HeartPulse, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionFade } from "@/components/shared/MotionFade";

const POINTS = [
  {
    icon: HeartPulse,
    title: "Pediatric-First Approach",
    text: "Every doctor, nurse, and process is designed exclusively around the unique needs of children.",
  },
  {
    icon: Award,
    title: "Senior Specialists",
    text: "Decades of combined pediatric experience treating thousands of children across Bihar.",
  },
  {
    icon: Sparkles,
    title: "Modern, Sterile Facility",
    text: "Bright, child-friendly spaces with strict infection control and the latest equipment.",
  },
];

export function Introduction() {
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <MotionFade>
            <div className="relative">
              <div className="relative aspect-[5/6] rounded-[2rem] overflow-hidden shadow-premium ring-1 ring-white/60">
                <Image
                  src="https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1100&q=80"
                  alt="Caring pediatrician with a smiling child"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover"
                />
              </div>
              {/* Years badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="absolute -bottom-6 -right-4 sm:-right-6 bg-white rounded-2xl shadow-premium ring-1 ring-border/60 p-5 flex items-center gap-4"
              >
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white font-display text-2xl font-extrabold">
                  12+
                </span>
                <div className="leading-tight">
                  <div className="font-display font-bold text-base text-foreground">
                    Years of Trust
                  </div>
                  <div className="text-xs text-muted-foreground max-w-[160px]">
                    Caring for Sheikhpura&apos;s children since 2014
                  </div>
                </div>
              </motion.div>
              <div className="absolute -z-10 inset-0 rounded-[2.4rem] bg-gradient-to-br from-brand-200/40 to-accent-200/40 blur-2xl scale-[0.92] translate-y-6" />
            </div>
          </MotionFade>

          {/* Copy */}
          <div>
            <MotionFade>
              <span className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-soft-pulse" />
                About Our Hospital
              </span>
            </MotionFade>
            <MotionFade delay={0.05}>
              <h2 className="heading-2 mt-4 text-balance">
                A premium <span className="gradient-text">child-only hospital</span> built on trust, expertise & warmth
              </h2>
            </MotionFade>
            <MotionFade delay={0.1}>
              <p className="lead mt-5">
                Sheikhpura Children&apos;s Hospital is a dedicated pediatric center
                in Bhojdih, Sheikhpura. Every inch of our hospital — from the
                child-friendly walls to the gentle bedside manner of our
                doctors — is designed to make children feel safe and parents
                feel reassured.
              </p>
            </MotionFade>

            <div className="mt-8 space-y-4">
              {POINTS.map((p, i) => (
                <MotionFade key={p.title} delay={0.1 + i * 0.07}>
                  <div className="flex gap-4 items-start">
                    <span className="grid place-items-center h-11 w-11 rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 shrink-0">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-base text-foreground">
                        {p.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </MotionFade>
              ))}
            </div>

            <MotionFade delay={0.4}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/about">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/doctors">Meet Our Doctors</Link>
                </Button>
              </div>
            </MotionFade>
          </div>
        </div>
      </div>
    </section>
  );
}
