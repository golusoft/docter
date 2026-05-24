import Link from "next/link";
import { Siren, Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

export function EmergencyBar() {
  return (
    <div className="bg-gradient-to-r from-emergency-700 via-emergency-600 to-emergency-700 text-white text-xs sm:text-sm">
      <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-2 py-2">
        <div className="flex items-center gap-2 font-medium">
          <Siren className="h-4 w-4 animate-soft-pulse" />
          <span>24x7 Emergency Pediatric Care - Doctors Always On Duty</span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden sm:inline-flex items-center gap-2 opacity-90">
            <Clock className="h-3.5 w-3.5" />
            {SITE.hours}
          </span>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 font-bold hover:underline underline-offset-2"
          >
            <Phone className="h-3.5 w-3.5" />
            {SITE.phone}
          </a>
          <Link
            href="/appointment"
            className="hidden md:inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 transition-colors px-3 py-1 font-semibold"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
