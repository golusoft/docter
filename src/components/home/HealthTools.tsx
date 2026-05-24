"use client";

import { useState } from "react";
import {
  TrendingUp,
  BellRing,
  Calculator,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";

function GrowthTracker() {
  const [result, setResult] = useState<null | {
    bmi: string;
    note: string;
  }>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const h = Number(fd.get("height"));
    const w = Number(fd.get("weight"));
    if (!h || !w) return;
    const bmi = w / Math.pow(h / 100, 2);
    let note = "Looks healthy. Keep up regular checkups!";
    if (bmi < 14) note = "Below typical range — please consult a pediatrician.";
    else if (bmi > 22) note = "Above typical range — please consult a pediatrician.";
    setResult({ bmi: bmi.toFixed(1), note });
  }

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft h-full">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <TrendingUp className="h-5 w-5" />
      </span>
      <h3 className="font-display font-bold text-lg mt-4">
        Pediatric Growth Tracker
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
        A quick BMI estimate. For full WHO growth charts, book a growth
        monitoring visit with our specialist.
      </p>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="height">Height (cm)</Label>
            <Input id="height" name="height" type="number" placeholder="e.g. 90" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input id="weight" name="weight" type="number" step="0.1" placeholder="e.g. 13" required />
          </div>
        </div>
        <Button type="submit" className="w-full">
          <Calculator className="h-4 w-4" />
          Calculate
        </Button>
      </form>

      {result && (
        <div className="mt-4 rounded-xl bg-brand-50 ring-1 ring-brand-100 p-4">
          <div className="text-xs uppercase tracking-wider text-brand-700 font-semibold">
            Estimated BMI
          </div>
          <div className="font-display text-2xl font-bold text-brand-900">
            {result.bmi}
          </div>
          <p className="mt-1 text-sm text-brand-900/85">{result.note}</p>
        </div>
      )}
    </div>
  );
}

function VaccinationReminder() {
  const [done, setDone] = useState(false);
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 text-white p-6 shadow-premium relative overflow-hidden h-full">
      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20 relative">
        <BellRing className="h-5 w-5" />
      </span>
      <h3 className="font-display font-bold text-lg mt-4 relative">
        Free Vaccination Reminders
      </h3>
      <p className="mt-1.5 text-sm text-white/85 leading-relaxed relative">
        Never miss a dose. Get free reminders for IAP-recommended vaccines via
        SMS &amp; WhatsApp.
      </p>

      {done ? (
        <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 ring-1 ring-white/20 px-4 py-3 text-sm font-semibold relative">
          <CheckCircle2 className="h-4 w-4" />
          You&apos;re all set! We&apos;ll remind you on time.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mt-5 space-y-3 relative"
        >
          <div className="space-y-1.5">
            <Label htmlFor="dob" className="text-white/90">
              Child&apos;s Date of Birth
            </Label>
            <Input
              id="dob"
              name="dob"
              type="date"
              required
              className="bg-white/95 text-foreground"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vphone" className="text-white/90">
              Parent&apos;s Phone
            </Label>
            <Input
              id="vphone"
              name="phone"
              type="tel"
              required
              placeholder="+91 9XXXXXXXXX"
              className="bg-white/95 text-foreground"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-white text-brand-700 hover:bg-white/90 hover:text-brand-800"
          >
            <Send className="h-4 w-4" />
            Activate Free Reminders
          </Button>
        </form>
      )}
    </div>
  );
}

export function HealthTools() {
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Smart Tools For Parents"
          title={
            <>
              Helpful, free tools — <span className="gradient-text">just for you</span>
            </>
          }
          description="Quick utilities to support your parenting journey, with deeper care just one appointment away."
        />

        <div className="mt-12 grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <MotionFade>
            <GrowthTracker />
          </MotionFade>
          <MotionFade delay={0.1}>
            <VaccinationReminder />
          </MotionFade>
        </div>
      </div>
    </section>
  );
}
