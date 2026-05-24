import Image from "next/image";
import {
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { Counters } from "@/components/home/Counters";
import { ContactCTA } from "@/components/home/ContactCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Sheikhpura Children's Hospital - our mission, doctor philosophy, healthcare values, and child-care approach in Bhojdih, Sheikhpura.",
  path: "/about",
});

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Compassion First",
    text: "Every interaction begins with empathy. We listen, comfort, and care like family.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Trust",
    text: "Strict infection control, ethical practices, and complete transparency with parents.",
  },
  {
    icon: Lightbulb,
    title: "Evidence-Based",
    text: "Latest pediatric protocols, IAP-recommended vaccines, and antibiotic stewardship.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    text: "Continuous learning and modern equipment to deliver the best pediatric outcomes.",
  },
];

const APPROACH = [
  {
    icon: Stethoscope,
    title: "Child-First Diagnosis",
    text: "We slow down, build comfort with the child, and explain every step to parents — no rushed appointments.",
  },
  {
    icon: Users,
    title: "Family-Centred Care",
    text: "Parents are partners. We educate, empower, and include you in every treatment decision.",
  },
  {
    icon: Target,
    title: "Preventive Focus",
    text: "Vaccinations, growth tracking, nutrition guidance — we focus on long-term wellness, not just treatment.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sheikhpura Children's Hospital"
        title="A pediatric hospital built around love, expertise & trust"
        description="Caring for the children of Sheikhpura since 2014 - one family, one heartbeat at a time."
        crumbs={[{ label: "About" }]}
      />

      {/* Mission */}
      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <MotionFade>
            <div className="relative aspect-[5/6] rounded-[2rem] overflow-hidden shadow-premium ring-1 ring-white/60">
              <Image
                src="https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&w=1100&q=80"
                alt="Pediatric team at Sheikhpura Children's Hospital"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>
          </MotionFade>
          <div>
            <MotionFade>
              <span className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-soft-pulse" />
                Our Mission
              </span>
            </MotionFade>
            <MotionFade delay={0.05}>
              <h2 className="heading-2 mt-4 text-balance">
                Bringing <span className="gradient-text">world-class pediatric care</span> to every family in Sheikhpura
              </h2>
            </MotionFade>
            <MotionFade delay={0.1}>
              <p className="lead mt-5">
                We exist to give parents in Sheikhpura the same confidence,
                comfort, and clinical excellence that the best metro hospitals
                offer — right here, close to home, available 24x7.
              </p>
            </MotionFade>
            <MotionFade delay={0.15}>
              <p className="mt-4 text-base text-foreground/80 leading-relaxed">
                From our friendly waiting areas to our experienced specialists,
                every detail is designed with one goal: to make sure your child
                feels safe, and you feel reassured. We believe healthcare should
                be warm, transparent, and built on trust — and that&apos;s the
                hospital we&apos;ve built for you.
              </p>
            </MotionFade>
          </div>
        </div>
      </section>

      {/* Doctor Philosophy */}
      <section className="section-padding bg-soft-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-dot opacity-40" />
        <div className="relative container-wide">
          <SectionHeading
            eyebrow="Doctor Philosophy"
            title={
              <>
                Our doctors live by <span className="gradient-text">three promises</span>
              </>
            }
            description="A practical philosophy that shapes how we examine, communicate, and treat every child who walks through our doors."
          />

          <div className="mt-14 grid sm:grid-cols-3 gap-5">
            {APPROACH.map((a, i) => (
              <MotionFade key={a.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium transition-all">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-soft">
                    <a.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display font-bold text-lg mt-5">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {a.text}
                  </p>
                </div>
              </MotionFade>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our Healthcare Values"
            title={
              <>
                Values that <span className="gradient-text">never get diluted</span>, no matter how busy we are
              </>
            }
            description="The four principles that every doctor, nurse, and team member at Sheikhpura Children's Hospital lives by."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <MotionFade key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display font-bold text-base mt-5">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {v.text}
                  </p>
                </div>
              </MotionFade>
            ))}
          </div>
        </div>
      </section>

      <Counters />
      <div className="h-24" />
      <ContactCTA />
    </>
  );
}
