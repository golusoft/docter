"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
};

export function PageHero({ eyebrow, title, description, crumbs = [] }: Props) {
  return (
    <section className="relative overflow-hidden bg-soft-gradient">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-dot opacity-50" />
      <div className="absolute -top-40 -left-40 h-[24rem] w-[24rem] rounded-full bg-brand-200/40 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[24rem] w-[24rem] rounded-full bg-accent-200/40 blur-3xl" />

      <div className="relative container-wide py-16 md:py-24 lg:py-28 text-center">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-soft-pulse" />
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="heading-1 mt-4 max-w-4xl mx-auto text-balance"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lead mt-5 max-w-2xl mx-auto text-balance"
          >
            {description}
          </motion.p>
        )}

        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur-md ring-1 ring-brand-100 px-4 py-1.5 text-xs font-medium text-muted-foreground"
        >
          <Link href="/" className="inline-flex items-center gap-1 hover:text-brand-700 transition-colors">
            <Home className="h-3 w-3" />
            Home
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-60" />
              {c.href ? (
                <Link href={c.href} className="hover:text-brand-700 transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="text-brand-700 font-semibold">{c.label}</span>
              )}
            </span>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
