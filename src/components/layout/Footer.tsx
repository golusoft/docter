import Link from "next/link";
import {
  Stethoscope,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Star,
} from "lucide-react";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative mt-20 bg-brand-950 text-brand-50 overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
      <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />

      <div className="relative container-wide pt-16 pb-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-400 text-white shadow-soft">
                <Stethoscope className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display font-bold text-base">
                  Sheikhpura Children&apos;s
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-brand-300 font-semibold -mt-0.5">
                  Hospital
                </span>
              </span>
            </Link>
            <p className="text-sm text-brand-100/80 leading-relaxed max-w-md">
              {SITE.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold">
                {SITE.rating.toFixed(1)} rating from parents
              </span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE.socials.facebook}
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE.socials.instagram}
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.socials.youtube}
                aria-label="YouTube"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={SITE.socials.twitter}
                aria-label="Twitter"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-brand-200 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-100/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment"
                  className="text-brand-100/80 hover:text-white transition-colors"
                >
                  Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-brand-200 mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-brand-100/80 hover:text-white transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-brand-200 mb-4">
              Reach Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-300 shrink-0" />
                <span className="text-brand-100/85 leading-relaxed">
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-300 shrink-0" />
                <a
                  href={SITE.phoneHref}
                  className="text-brand-100/85 hover:text-white transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-300 shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-brand-100/85 hover:text-white transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-brand-300 shrink-0" />
                <span className="text-brand-100/85">{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-200/70">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Designed for trust. Built for the children of Sheikhpura.
          </p>
        </div>
      </div>
    </footer>
  );
}
