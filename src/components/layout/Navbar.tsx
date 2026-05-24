"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-border/60 shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container-wide flex h-16 lg:h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-soft group-hover:shadow-premium transition-shadow">
            <Stethoscope className="h-5 w-5" strokeWidth={2.5} />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-[15px] sm:text-base text-brand-950">
              Sheikhpura Children&apos;s
            </span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-brand-600 font-semibold -mt-0.5">
              Hospital
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-full transition-colors",
                  active
                    ? "text-brand-700"
                    : "text-foreground/70 hover:text-brand-700"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-0 -z-10 rounded-full bg-brand-50 ring-1 ring-brand-100"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800 transition-colors"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 ring-1 ring-brand-100">
              <Phone className="h-4 w-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                Call 24x7
              </span>
              <span>{SITE.phone}</span>
            </span>
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/appointment">Book Appointment</Link>
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full bg-white ring-1 ring-border hover:bg-brand-50 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-border/60 bg-white/95 backdrop-blur-xl"
          >
            <div className="container-wide py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      active
                        ? "bg-brand-50 text-brand-700"
                        : "text-foreground/80 hover:bg-brand-50 hover:text-brand-700"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="grid grid-cols-2 gap-2 mt-3">
                <Button asChild variant="outline" size="sm">
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" /> Call
                  </a>
                </Button>
                <Button asChild size="sm">
                  <Link href="/appointment">Book Now</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
