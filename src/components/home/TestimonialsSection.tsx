"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Kumar",
    location: "Indiranagar",
    review:
      "Excellent refrigerator repair service. The technician arrived on time, explained the issue clearly, and fixed it the same day.",
  },
  {
    name: "Priya Sharma",
    location: "HSR Layout",
    review:
      "Very professional and transparent pricing. My washing machine is working perfectly again. Highly recommended.",
  },
  {
    name: "Arun Reddy",
    location: "Whitefield",
    review:
      "Booking was simple and the technician was knowledgeable. Great experience from start to finish.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">

        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-heading">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Real experiences from customers who trusted AMS Star with their appliance repairs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-border/60 bg-card p-8"
            >
              <div className="flex mb-5">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                &quot;{testimonial.review}&quot;
              </p>

              <div>
                <h3 className="font-semibold">{testimonial.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}