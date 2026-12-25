import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AMS Star Home Appliances collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-3xl">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold font-heading">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">1. Information We Collect</h2>
            <p>
              When you book a repair, place an order, or create an account with AMS Star Home Appliances, we collect your name, phone number, email address, service address, and appliance issue details needed to fulfill your request.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">2. How We Use Your Information</h2>
            <p>
              We use your information strictly to dispatch technicians, deliver ordered appliances or spare parts, send booking updates, process warranty claims, and improve our service quality across Bengaluru.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">3. Data Sharing &amp; Security</h2>
            <p>
              We do not sell your personal information to third parties. Details are shared only with the assigned technician or delivery partner handling your specific request.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground font-heading">4. Contact Us</h2>
            <p>
              For any privacy questions or data deletion requests, please contact us via our{" "}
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
