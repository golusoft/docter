"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionFade } from "@/components/shared/MotionFade";
import { SITE } from "@/lib/constants";

export function ContactCTA() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-wide">
        <MotionFade>
          <div className="relative rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-800 to-accent-700 text-white p-10 sm:p-14 shadow-premium overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-15" />
            <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />

            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="badge-soft bg-white/15 text-white ring-1 ring-white/20">
                  Ready when you need us
                </span>
                <h2 className="heading-2 mt-4 text-balance">
                  Your child deserves the very best — let&apos;s start their care
                  journey today.
                </h2>
                <p className="mt-5 text-white/85 text-base sm:text-lg leading-relaxed">
                  Book an appointment, ask a question, or just stop by. Our
                  doors and our hearts are open 24x7 for the children of
                  Sheikhpura.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-brand-700 hover:bg-white/90 hover:text-brand-800 shadow-soft w-full sm:w-auto"
                >
                  <Link href="/appointment">
                    Book Appointment <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white/60 w-full sm:w-auto"
                >
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" />
                    {SITE.phone}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="whatsapp"
                  className="w-full sm:w-auto"
                >
                  <a
                    href={`${SITE.whatsappHref}?text=${encodeURIComponent(
                      "Hello, I'd like to know more about your services."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </MotionFade>
      </div>
    </section>
  );
}
