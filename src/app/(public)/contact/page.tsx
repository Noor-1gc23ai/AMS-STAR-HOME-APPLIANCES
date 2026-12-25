import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, ShieldCheck, MessageSquare, Wrench } from "lucide-react";
import { ContactForm } from "@/components/home/ContactForm";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-background text-white pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-3xl space-y-6 relative z-10">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary border-none px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            Customer Support & Inquiries
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-balance">
            Get in Touch with AMS Star
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Need help with a repair booking? Looking for a specific spare part? Our Jayanagar workshop desk is ready to assist you.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Workshop Details & Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Workshop Address Card */}
            <Card variant="glass" className="p-5 sm:p-8 space-y-8 relative overflow-hidden border-border/80">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground font-heading mb-1">Central Workshop</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">No.13, 6th Cross, Someshwaranagar, Jayanagar 1st Block</p>
                    <p className="text-muted-foreground text-sm font-semibold mt-0.5">Bengaluru, Karnataka 560011</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground font-heading mb-1">Call Helpline</h3>
                    <p className="text-primary font-bold text-lg">+91 8050195311</p>
                    <p className="text-muted-foreground text-xs mt-0.5">Active 8 AM - 9 PM Daily for Dispatch</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-lg text-foreground font-heading mb-1">Email Desk</h3>
                    <p className="text-muted-foreground text-sm font-medium break-all">amsstarhomeappliancees@gmail.com</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* 90-Day Warranty Guarantee Card */}
            <Card variant="interactive" className="p-6 flex items-start gap-4 border-emerald-500/30 bg-emerald-500/5">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-foreground font-heading mb-1">90-Day Repair Guarantee</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every repair performed by our technicians comes backed by a 90-day comprehensive service warranty on parts and labor.
                </p>
              </div>
            </Card>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

        {/* Workshop Location Map Frame */}
        <div className="mt-16 rounded-3xl overflow-hidden border border-border/80 shadow-xl bg-card">
          <div className="p-4 sm:p-6 border-b border-border/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-base text-foreground font-heading">Jayanagar Workshop Location</h3>
                <p className="text-xs text-muted-foreground">Someshwaranagar 1st Block, Bengaluru</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 shrink-0">
              Open 8 AM - 9 PM
            </span>
          </div>

          {/* Responsive Map Embed */}
          <div className="w-full h-80 bg-slate-900 relative">
            <iframe
              title="AMS Star Workshop Location Map"
              src="https://maps.google.com/maps?q=Someshwaranagar,Jayanagar%201st%20Block%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </section>
    </div>
  );
}
