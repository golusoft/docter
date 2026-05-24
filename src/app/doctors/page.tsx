import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Calendar,
  GraduationCap,
  Phone,
  Star,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { MotionFade } from "@/components/shared/MotionFade";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/home/ContactCTA";
import { DOCTORS, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Doctors",
  description:
    "Meet our senior pediatricians and neonatologists with 9-18+ years of experience caring for children at Sheikhpura Children's Hospital.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Specialists"
        title="Senior pediatricians who treat your child like family"
        description="Decades of combined pediatric experience, modern training, and a deeply compassionate approach to child healthcare."
        crumbs={[{ label: "Doctors" }]}
      />

      <section className="section-padding">
        <div className="container-wide grid md:grid-cols-2 gap-6">
          {DOCTORS.map((d, i) => (
            <MotionFade key={d.slug} delay={i * 0.07}>
              <article className="group h-full rounded-3xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium transition-all overflow-hidden">
                <div className="grid sm:grid-cols-5 gap-5 items-start">
                  <div className="sm:col-span-2">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                      <Image
                        src={d.image}
                        alt={d.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 240px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-100">
                        <BadgeCheck className="h-3 w-3" />
                        {d.experience}
                      </div>
                    </div>
                  </div>
                  <div className="sm:col-span-3">
                    <h2 className="font-display font-bold text-xl text-foreground">
                      {d.name}
                    </h2>
                    <p className="text-sm font-semibold text-brand-700 mt-1">
                      {d.title}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {d.qualifications.join(" • ")}
                    </div>
                    <div className="mt-3 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                      <span className="ml-1 text-xs text-muted-foreground">
                        Trusted by parents
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                      {d.bio}
                    </p>
                    <div className="mt-5 flex items-center gap-2 flex-wrap">
                      <span className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        {d.specialization}
                      </span>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Button asChild size="sm">
                        <Link href="/appointment">
                          <Calendar className="h-4 w-4" />
                          Book Appointment
                        </Link>
                      </Button>
                      <Button asChild size="sm" variant="outline">
                        <a href={SITE.phoneHref}>
                          <Phone className="h-4 w-4" />
                          Call
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            </MotionFade>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
