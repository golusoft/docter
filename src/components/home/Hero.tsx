"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Calendar,
  Star,
  ShieldCheck,
  Stethoscope,
  HeartHandshake,
  Clock,
  CheckCircle2,
  Sparkles,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

const HEADLINES = [
  "Trusted Child Healthcare in Sheikhpura",
  "Caring for Every Child Like Family",
  "24x7 Pediatric Care You Can Trust",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-soft-gradient">
      {/* Decorative bg layers */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-dot opacity-60" />
      <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-accent-200/40 blur-3xl" />

      <div className="relative container-wide pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur-md px-4 py-1.5 ring-1 ring-brand-100 shadow-soft"
            >
              <span className="grid place-items-center h-5 w-5 rounded-full bg-emerald-500/15">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-soft-pulse" />
              </span>
              <span className="text-xs font-semibold tracking-wider uppercase text-brand-700">
                Open 24 Hours - Doctor on Duty Now
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="heading-1 mt-5 text-balance"
            >
              <span className="block">Trusted Child Healthcare</span>
              <span className="block">in <span className="gradient-text">Sheikhpura</span></span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lead mt-5 max-w-xl"
            >
              {HEADLINES[1]}. Our senior pediatricians provide expert,
              compassionate care for newborns, infants, and children — round the
              clock, every day.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg">
                <Link href="/appointment">
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
              <Button asChild size="lg" variant="emergency">
                <a href={SITE.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Emergency Call
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={SITE.phoneHref}>
                  <Phone className="h-4 w-4" />
                  {SITE.phone}
                </a>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl"
            >
              {TRUST_BADGES.map((b) => (
                <div
                  key={b.label}
                  className="glass-card rounded-2xl p-3 flex items-center gap-3"
                >
                  <span className="grid place-items-center h-9 w-9 rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <b.icon className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-foreground/90">
                      {b.label}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {b.sub}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-7 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[
                  "https://randomuser.me/api/portraits/women/68.jpg",
                  "https://randomuser.me/api/portraits/men/32.jpg",
                  "https://randomuser.me/api/portraits/women/12.jpg",
                  "https://randomuser.me/api/portraits/men/45.jpg",
                ].map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={src}
                    alt="Parent"
                    className="h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-1 text-sm font-semibold text-foreground">
                    {SITE.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Trusted by parents across Sheikhpura
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-premium ring-1 ring-white/60">
                <Image
                  src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1100&q=80"
                  alt="Pediatrician caring for a child at Sheikhpura Children's Hospital"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent" />
              </div>

              {/* Floating: 24x7 emergency */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -top-4 -left-4 sm:-left-6 glass-card rounded-2xl px-4 py-3 flex items-center gap-3"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emergency-100 text-emergency-700">
                  <Activity className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Emergency
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    24x7 Pediatric Support
                  </div>
                </div>
              </motion.div>

              {/* Floating: rating */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 glass-card rounded-2xl px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold">5.0 Rating</span>
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground max-w-[170px]">
                  &ldquo;The doctors treat every child like family.&rdquo;
                </div>
              </motion.div>

              {/* Floating: doctor card */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.85 }}
                className="absolute top-6 right-4 sm:right-6 glass-card rounded-2xl px-3 py-2.5 flex items-center gap-2.5 animate-float"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Stethoscope className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Specialist
                  </div>
                  <div className="text-xs font-bold text-foreground">
                    Senior Pediatrician On-Site
                  </div>
                </div>
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -z-10 inset-0 rounded-[2.4rem] bg-gradient-to-br from-brand-200/60 to-accent-200/60 blur-2xl scale-[0.92] translate-y-6" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Trusted Care", sub: "Senior pediatricians" },
  { icon: Clock, label: "24x7 Open", sub: "Always available" },
  { icon: HeartHandshake, label: "Family First", sub: "Compassionate team" },
  { icon: CheckCircle2, label: "5.0 Rated", sub: "By happy parents" },
];

// re-export icon for ts purity
export const _icons = { Sparkles };
