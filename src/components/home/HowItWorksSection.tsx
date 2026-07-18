"use client";

export function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Book your service",
      description:
        "Choose your appliance, describe the issue, and select your preferred date and time.",
    },
    {
      number: "2",
      title: "Expert visits your home",
      description:
        "A trained technician arrives, diagnoses the issue, and explains the repair before starting work.",
    },
    {
      number: "3",
      title: "Repair completed",
      description:
        "Your appliance is repaired using quality parts, tested, and backed by our service warranty.",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight font-heading">
            How It Works
          </h2>

          <p className="text-lg text-muted-foreground">
            Getting your appliance repaired should be simple, transparent, and
            stress-free.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-border/60 bg-background p-8 text-center"
            >
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                {step.number}
              </div>

              <h3 className="mb-3 text-xl font-semibold font-heading">
                {step.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}