import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Service terms, pricing, and warranty policy for AMS Star Home Appliances.",
};

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-3xl">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold font-heading">Terms of Service</h1>
        <p className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">1. Repair Bookings &amp; Inspection</h2>
            <p>
              Doorstep repair visits are subject to technician availability within Bengaluru. An inspection fee of ₹299 applies for diagnosis and is adjusted into the final bill when you proceed with the quoted repair.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">2. Upfront Estimates</h2>
            <p>
              Repair work begins only after you review and approve the itemized quote covering spare parts and labor. No hidden charges are added without prior consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">3. 90-Day Service Warranty</h2>
            <p>
              Eligible repairs carry a 90-day warranty covering the specific parts replaced and labor performed. Physical damage, power surges, or unrelated faults after repair are excluded.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">4. Questions</h2>
            <p>
              If you have questions about these terms, reach out via our{" "}
              <Link href="/contact" className="text-primary hover:underline font-medium">
                Contact Desk
              </Link>{" "}
              or call <span className="text-foreground font-medium">+91 8050195311</span>.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
