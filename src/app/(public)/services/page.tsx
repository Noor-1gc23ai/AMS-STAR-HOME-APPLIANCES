import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, IndianRupee, MapPin, PenTool, Snowflake, Wind, Microwave, ShieldCheck, Wrench, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ServiceIllustration } from "@/components/home/ServiceIllustration";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-background text-white pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-3xl space-y-6 relative z-10">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary border-none px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            Our Expertise
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-balance">
            Professional Appliance Repair
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Bengaluru&apos;s certified mechanics ready to fix your essential home appliances. Upfront transparent pricing, 90-day warranty.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 container mx-auto px-4 max-w-5xl space-y-24">
        
        {/* Refrigerator */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center border border-primary/20 shadow-sm">
              <Snowflake className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold font-heading text-foreground">Refrigerator Repair</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From minor cooling issues to full compressor replacements, we handle all major brands of single-door, double-door, and side-by-side refrigerators.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Gas refilling & leak fixing
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Compressor replacement
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Thermostat & PCB repair
              </li>
            </ul>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link href="/book?type=REFRIGERATOR">
                <Button variant="primary" size="lg" className="rounded-full shadow-lg">
                  Book Refrigerator Service
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <div className="text-sm font-bold text-primary px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                Starts from ₹299
              </div>
            </div>
          </div>
          <ServiceIllustration icon={Snowflake} label="Refrigerator Repair" />
        </div>

        {/* Washing Machine */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center border border-primary/20 shadow-sm">
              <Wind className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold font-heading text-foreground">Washing Machine Repair</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Expert diagnosis and repair for fully automatic (front/top load) and semi-automatic washing machines.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Drum rotation & bearing issues
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Water inlet/drainage unblocking
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Motherboard repair & replacement
              </li>
            </ul>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link href="/book?type=WASHING_MACHINE">
                <Button variant="primary" size="lg" className="rounded-full shadow-lg">
                  Book Washer Service
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <div className="text-sm font-bold text-primary px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                Starts from ₹299
              </div>
            </div>
          </div>
          <ServiceIllustration icon={Wind} label="Washing Machine Repair" />
        </div>

        {/* Microwave Oven */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center border border-primary/20 shadow-sm">
              <Microwave className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold font-heading text-foreground">Microwave Oven Repair</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Solo, grill, and convection microwaves — heating faults, sparking, turntable motor issues, and door latch repairs for all major brands.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Heating & magnetron issues
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Turntable motor replacement
              </li>
              <li className="flex items-center gap-3 font-medium text-foreground/90">
                <CheckCircle2 className="text-primary w-5 h-5 shrink-0" /> Door latch & control panel repair
              </li>
            </ul>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link href="/book?type=MICROWAVE_OVEN">
                <Button variant="primary" size="lg" className="rounded-full shadow-lg">
                  Book Microwave Service
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <div className="text-sm font-bold text-primary px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                Starts from ₹249
              </div>
            </div>
          </div>
          <ServiceIllustration icon={Microwave} label="Microwave Oven Repair" />
        </div>

      </section>

      {/* Pricing Cards Section using Phase 1 Primitives */}
      <section className="bg-secondary/30 py-20 border-t border-border/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-foreground">Clear, honest pricing</h2>
            <p className="text-muted-foreground mt-4 text-lg">We believe in transparency. Here&apos;s how our pricing works.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="interactive">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-primary/10 border border-primary/20 rounded-2xl text-primary shadow-xs shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-foreground font-heading">Visit & Inspection</h3>
                    <div className="text-2xl font-extrabold text-primary mt-1 flex items-center font-heading">
                      <IndianRupee className="w-5 h-5" /> 299
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Covers technician doorstep arrival, multi-point diagnosis, and safety check. Adjusted into the final bill if you proceed with repair.
                </p>
              </CardContent>
            </Card>

            <Card variant="interactive">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-primary/10 border border-primary/20 rounded-2xl text-primary shadow-xs shrink-0">
                    <PenTool className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-foreground font-heading">Firm Repair Quote</h3>
                    <div className="text-xl font-extrabold mt-1 text-foreground font-heading">
                      Upfront Price
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  After diagnosis, you receive an exact itemized price for labor and parts. Work begins only after your explicit approval. No hidden fees.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
