import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-soft-gradient">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-dot opacity-50" />
      <div className="relative container-wide py-24 md:py-32 text-center">
        <div className="mx-auto max-w-2xl">
          <span className="badge-soft bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            404 — Page Not Found
          </span>
          <h1 className="heading-1 mt-5">
            We couldn&apos;t find <span className="gradient-text">that page</span>
          </h1>
          <p className="lead mt-5">
            The page you&apos;re looking for may have moved. Let&apos;s get you back to safety —
            our team is always here for your child.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="h-4 w-4" />
                Go Home <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={SITE.phoneHref}>
                <Phone className="h-4 w-4" />
                Call {SITE.phone}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
