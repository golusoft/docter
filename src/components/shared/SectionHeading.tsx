"use client";

import { ReactNode } from "react";
import { MotionFade } from "./MotionFade";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  highlightTitleWords?: number;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <MotionFade>
          <span
            className={cn(
              "badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100",
              align === "center" ? "mx-auto" : ""
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-soft-pulse" />
            {eyebrow}
          </span>
        </MotionFade>
      )}
      <MotionFade delay={0.05}>
        <h2 className="heading-2 mt-4 text-balance">
          {typeof title === "string" ? title : title}
        </h2>
      </MotionFade>
      {description && (
        <MotionFade delay={0.1}>
          <p className="lead mt-5 text-balance">{description}</p>
        </MotionFade>
      )}
    </div>
  );
}
