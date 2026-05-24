"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MotionFade } from "@/components/shared/MotionFade";
import { FAQS } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Frequently Asked"
          title={
            <>
              Your questions, <span className="gradient-text">answered with care</span>
            </>
          }
          description="Everything parents commonly ask before visiting us. Don't see your question? Just call or WhatsApp us."
        />

        <MotionFade className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, idx) => (
              <AccordionItem key={f.q} value={`faq-${idx}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </MotionFade>
      </div>
    </section>
  );
}
