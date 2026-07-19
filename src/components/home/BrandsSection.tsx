"use client";

import Image from "next/image";

const brands = [
  "LG",
  "Samsung",
  "Whirlpool",
  "Bosch",
  "IFB",
  "Haier",
  "Godrej",
  "Panasonic",
];

export function BrandsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-heading">
            Brands We Repair
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Our technicians are experienced in servicing appliances from the
            industry&apos;s leading brands.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">

          {brands.map((brand) => (
            <div
              key={brand}
              className="rounded-2xl border border-border/60 bg-card p-8 text-center transition-colors hover:border-primary/40"
            >
              <h3 className="text-xl font-semibold">{brand}</h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}