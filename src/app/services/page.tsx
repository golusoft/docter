import Link from "next/link";
import {
  Stethoscope,
  Syringe,
  Siren,
  Baby,
  Apple,
  Thermometer,
  TrendingUp,
  CheckCircle2,
  Phone,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { MotionFade } from "@/components/shared/MotionFade";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SERVICES, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pediatric Services",
  description:
    "Complete pediatric services in Sheikhpura: pediatric consultation, IAP vaccinations, child emergency care, newborn care, nutrition guidance, fever treatment & growth monitoring.",
  path: "/services",
});

const ICON_MAP: Record<string, LucideIcon> = {
  Stethoscope,
  Syringe,
  Siren,
  Baby,
  Apple,
  Thermometer,
  TrendingUp,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Complete pediatric care under one trusted roof"
        description="From the first newborn checkup to growth tracking through adolescence — every service is delivered with senior pediatric expertise."
        crumbs={[{ label: "Services" }]}
      />

      <section className="section-padding">
        <div className="container-wide grid gap-8">
          {SERVICES.map((s, i) => {
            const Icon = ICON_MAP[s.icon] ?? Stethoscope;
            const reverse = i % 2 === 1;
            return (
              <MotionFade key={s.slug}>
                <article
                  id={s.slug}
                  className={`scroll-mt-24 relative grid lg:grid-cols-12 gap-8 items-center rounded-[2rem] bg-white p-6 sm:p-8 lg:p-10 ring-1 ring-border/60 shadow-soft hover:shadow-premium transition-all`}
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-border/60">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500" />
                      <div className="absolute inset-0 bg-dot opacity-30" />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid place-items-center h-24 w-24 rounded-3xl bg-white/15 backdrop-blur-md ring-1 ring-white/20 text-white">
                          <Icon className="h-12 w-12" strokeWidth={1.6} />
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/90 backdrop-blur p-3 text-foreground">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                          {s.short}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}
                  >
                    <span className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      0{i + 1}
                    </span>
                    <h2 className="heading-3 mt-3">{s.title}</h2>
                    <p className="mt-3 text-base text-foreground/80 leading-relaxed">
                      {s.description}
                    </p>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                      {s.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm text-foreground/85"
                        >
                          <CheckCircle2 className="h-4 w-4 text-brand-600 mt-0.5 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button asChild>
                        <Link href="/appointment">
                          <Calendar className="h-4 w-4" />
                          Book this Service
                        </Link>
                      </Button>
                      <Button asChild variant="outline">
                        <a href={SITE.phoneHref}>
                          <Phone className="h-4 w-4" />
                          Call to Inquire
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionFade>
            );
          })}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
