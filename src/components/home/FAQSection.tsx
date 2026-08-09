"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "Which appliance brands do you repair in Bengaluru?",
    answer:
      "We repair all major single-door, double-door, and side-by-side refrigerators, washing machines (front & top load), microwave ovens, air conditioners, and kitchen electronics from LG, Samsung, Whirlpool, Bosch, IFB, Haier, Godrej, Panasonic, and more.",
  },
  {
    question: "How does the 90-day service warranty work?",
    answer:
      "Every repair completed by our certified technicians is backed by an itemized 90-day service warranty card covering both replacement spare parts and labor. If the exact issue recurs within 90 days, we fix it at zero extra charge.",
  },
  {
    question: "How quickly can a technician reach my doorstep?",
    answer:
      "For same-day repair requests, our dispatch desk assigns a nearby technician who typically arrives at your doorstep in under 60 minutes anywhere in Bengaluru.",
  },
  {
    question: "What is your visiting & inspection charge structure?",
    answer:
      "Our doorstep visit and multi-point diagnosis fee is ₹299. Once the technician inspects your appliance, you receive an upfront itemized price quote before any repair work begins. If you proceed with the repair, the inspection fee is adjusted into the final bill.",
  },
  {
    question: "Are repairs performed at home or in your workshop?",
    answer:
      "Over 95% of repairs are completed directly at your home on the first visit. In rare cases requiring heavy machinery or motherboard micro-soldering, we safely transport the unit to our Jayanagar workshop with full tracking.",
  },
];

export function FAQSection() {
  return (
    <section className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Background Lighting Halos */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-heading text-foreground">
            Frequently Asked Questions
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Everything you need to know about our doorstep repair process, pricing, and 90-day warranty.
          </p>
        </div>

        {/* FAQ Accordion Grid */}
        <div className="max-w-4xl mx-auto space-y-4">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-none">
                <Card variant="glass" className="overflow-hidden border border-border/60 hover:border-primary/40 transition-colors">
                  <AccordionTrigger className="px-6 py-5 text-left font-bold text-base sm:text-lg text-foreground hover:no-underline hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl">
                    {faq.question}
                  </AccordionTrigger>

                  <AccordionContent className="px-6 pb-6 pt-0 text-muted-foreground text-sm leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}