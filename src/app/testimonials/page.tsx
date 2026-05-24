import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { MotionFade } from "@/components/shared/MotionFade";
import { ContactCTA } from "@/components/home/ContactCTA";
import { TESTIMONIALS, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Parent Testimonials",
  description:
    "Real reviews and child recovery stories from parents who trust Sheikhpura Children's Hospital with their child's healthcare.",
  path: "/testimonials",
});

const STORIES = [
  {
    title: "From midnight fever to full recovery in 24 hours",
    text: "Aarav had a 104°F fever past midnight. The doctor responded immediately, started treatment, and by the next day he was smiling again. The hospital truly cared.",
    parent: "Sunita Devi",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Our newborn's jaundice journey, with expert guidance",
    text: "Dr. Rohan's calm explanations and the phototherapy support helped us through a stressful first week. We never felt alone.",
    parent: "Rakesh Sharma",
    image:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Severe asthma attack — saved within minutes",
    text: "When my son couldn't breathe, the emergency room had him stable in under 10 minutes. We owe his life to this team.",
    parent: "Mohammad Imran",
    image:
      "https://images.unsplash.com/photo-1612277797287-ddc9da9ddb05?auto=format&fit=crop&w=1100&q=80",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Parent Stories"
        title="Real stories from real parents in Sheikhpura"
        description="The greatest measure of our care is the families we've supported. Here are some of their stories."
        crumbs={[{ label: "Testimonials" }]}
      />

      {/* Recovery Stories */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-6">
            {STORIES.map((s, i) => (
              <MotionFade key={s.title} delay={i * 0.07}>
                <article className="h-full rounded-2xl bg-white ring-1 ring-border/60 shadow-soft hover:shadow-premium transition-all overflow-hidden">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 badge-soft bg-white/90 text-brand-700 ring-1 ring-brand-100">
                      Recovery Story
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-lg text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      &ldquo;{s.text}&rdquo;
                    </p>
                    <div className="mt-4 text-xs font-semibold text-brand-700">
                      — {s.parent}
                    </div>
                  </div>
                </article>
              </MotionFade>
            ))}
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="rounded-[2rem] bg-soft-gradient p-8 sm:p-12 ring-1 ring-border/60">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 ring-1 ring-brand-100 shadow-soft">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold">
                  {SITE.rating.toFixed(1)} average rating
                </span>
              </div>
              <h2 className="heading-3 mt-4">
                What every parent is saying
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t, i) => (
                <MotionFade key={t.name} delay={i * 0.05}>
                  <article className="h-full rounded-2xl bg-white p-6 ring-1 ring-border/60 shadow-soft relative">
                    <Quote className="absolute top-5 right-5 h-7 w-7 text-brand-100" />
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-50"
                      />
                      <div className="leading-tight">
                        <div className="font-semibold text-sm">{t.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </article>
                </MotionFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
