"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Which appliance brands do you repair?",
    answer:
      "We repair most major brands including LG, Samsung, Whirlpool, Bosch, IFB, Haier, Godrej, Panasonic, and more.",
  },
  {
    question: "Do you provide a service warranty?",
    answer:
      "Yes. Eligible repairs are covered by our service warranty. The exact warranty depends on the repair performed.",
  },
  {
    question: "How quickly can I book a technician?",
    answer:
      "You can book online in just a few minutes. Available appointment slots will be shown during booking.",
  },
  {
    question: "Do you repair appliances at home?",
    answer:
      "Yes. Most repairs are completed at your doorstep. If workshop service is required, our technician will explain the process.",
  },
];

export function FAQSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-heading">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know before booking your repair.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

      </div>
    </section>
  );
}