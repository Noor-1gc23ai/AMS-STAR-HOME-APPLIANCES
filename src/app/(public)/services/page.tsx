import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, IndianRupee, MapPin, PenTool, Snowflake, Wind, Microwave } from "lucide-react";
import Link from "next/link";
import { ServiceIllustration } from "@/components/home/ServiceIllustration";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="bg-foreground text-background py-20 px-4 text-center">
        <div className="container mx-auto max-w-3xl space-y-6">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary border-none">Our Expertise</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-heading">Professional Appliance Repair</h1>
          <p className="text-xl text-muted/80 leading-relaxed">
            Bengaluru&apos;s top mechanics ready to fix your essential home appliances. Transparent pricing, no hidden fees.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 container mx-auto px-4 max-w-5xl space-y-24">
        
        {/* Refrigerator */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 4v16M8 4v16M4 8h16M4 16h16" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold font-heading">Refrigerator Repair</h2>
            <p className="text-muted-foreground text-lg">From minor cooling issues to full compressor replacements, we handle all major brands of single-door, double-door, and side-by-side refrigerators.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Gas refilling & leak fixing</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Compressor replacement</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Thermostat & PCB repair</li>
            </ul>
            <div className="pt-4 flex items-center gap-4">
              <Link href="/book?type=REFRIGERATOR">
                <Button size="lg" className="rounded-full">Book Refrigerator Service</Button>
              </Link>
              <div className="text-sm text-muted-foreground font-medium">Starts from ₹299</div>
            </div>
          </div>
          <ServiceIllustration icon={Snowflake} label="Refrigerator Repair" />
        </div>

        {/* Washing Machine */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold font-heading">Washing Machine Repair</h2>
            <p className="text-muted-foreground text-lg">Expert diagnosis and repair for fully automatic (front/top load) and semi-automatic washing machines.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Drum rotation & bearing issues</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Water inlet/drainage unblocking</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Motherboard repair & replacement</li>
            </ul>
            <div className="pt-4 flex items-center gap-4">
              <Link href="/book?type=WASHING_MACHINE">
                <Button size="lg" className="rounded-full">Book Washer Service</Button>
              </Link>
              <div className="text-sm text-muted-foreground font-medium">Starts from ₹299</div>
            </div>
          </div>
          <ServiceIllustration icon={Wind} label="Washing Machine Repair" />
        </div>

        {/* Microwave Oven */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
              <Microwave className="w-8 h-8" strokeWidth={2} />
            </div>
            <h2 className="text-3xl font-bold font-heading">Microwave Oven Repair</h2>
            <p className="text-muted-foreground text-lg">Solo, grill, and convection microwaves — heating faults, sparking, turntable motor issues, and door latch repairs for all major brands.</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Heating & magnetron issues</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Turntable motor replacement</li>
              <li className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary w-5 h-5" /> Door latch & control panel repair</li>
            </ul>
            <div className="pt-4 flex items-center gap-4">
              <Link href="/book?type=MICROWAVE_OVEN">
                <Button size="lg" className="rounded-full">Book Microwave Service</Button>
              </Link>
              <div className="text-sm text-muted-foreground font-medium">Starts from ₹249</div>
            </div>
          </div>
          <ServiceIllustration icon={Microwave} label="Microwave Oven Repair" />
        </div>

      </section>

      {/* Pricing / FAQ */}
      <section className="bg-muted/30 py-20 border-t">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading">Clear, honest pricing</h2>
            <p className="text-muted-foreground mt-4">We believe in transparency. Here&apos; how we charge.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-background border rounded-lg shadow-sm">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl">Visit Charge</h3>
                    <div className="text-2xl font-bold text-primary mt-1 flex items-center">
                      <IndianRupee className="w-5 h-5" /> 299
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  This covers the mechanic&apos; travel and diagnosis. If you proceed with the repair, this amount is often waived or adjusted in the final bill.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-background border rounded-lg shadow-sm">
                    <PenTool className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl">Repair Cost</h3>
                    <div className="text-xl font-bold mt-1 text-foreground">
                      Varies by issue
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  After diagnosis, the mechanic will give you a firm quote for labor and parts. You approve the price before any work begins. No surprises.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
