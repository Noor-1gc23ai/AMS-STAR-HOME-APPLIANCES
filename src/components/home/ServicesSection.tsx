"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ChevronRight, Snowflake, Wind, Microwave } from "lucide-react";

export function ServicesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">

        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading">
            What needs fixing today?
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your appliance to see estimated prices and book a service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          {/* Refrigerator */}
          <Link href="/book?type=REFRIGERATOR">
            <Card className="group h-full cursor-pointer border-border/50 p-8 text-center transition-all hover:border-primary/50 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <Snowflake className="h-10 w-10" />
              </div>

              <h3 className="mb-3 text-xl font-semibold font-heading">
                Refrigerator Repair
              </h3>

              <p className="mb-6 text-sm text-muted-foreground">
                Cooling issues, leakage, strange noises, compressor problems,
                and all major refrigerator repairs.
              </p>

              <div className="flex items-center justify-center text-sm font-medium text-primary">
                Book Service
                <ChevronRight className="ml-1 h-4 w-4" />
              </div>

            </Card>
          </Link>

          {/* Washing Machine */}
          <Link href="/book?type=WASHING_MACHINE">
            <Card className="group h-full cursor-pointer border-border/50 p-8 text-center transition-all hover:border-primary/50 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <Wind className="h-10 w-10" />
              </div>

              <h3 className="mb-3 text-xl font-semibold font-heading">
                Washing Machine
              </h3>

              <p className="mb-6 text-sm text-muted-foreground">
                Drum issues, water leakage, door lock failures, draining
                problems and more.
              </p>

              <div className="flex items-center justify-center text-sm font-medium text-primary">
                Book Service
                <ChevronRight className="ml-1 h-4 w-4" />
              </div>

            </Card>
          </Link>

          {/* Microwave */}
          <Link href="/book?type=MICROWAVE_OVEN">
            <Card className="group h-full cursor-pointer border-border/50 p-8 text-center transition-all hover:border-primary/50 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <Microwave className="h-10 w-10" />
              </div>

              <h3 className="mb-3 text-xl font-semibold font-heading">
                Microwave Oven
              </h3>

              <p className="mb-6 text-sm text-muted-foreground">
                Heating problems, sparking, turntable faults and complete
                microwave servicing.
              </p>

              <div className="flex items-center justify-center text-sm font-medium text-primary">
                Book Service
                <ChevronRight className="ml-1 h-4 w-4" />
              </div>

            </Card>
          </Link>

        </div>

      </div>
    </section>
  );
}