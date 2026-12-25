"use client";

import { useState, useEffect, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createBookingSchema, CreateBookingInput, TIME_SLOTS, ISSUE_CATEGORIES } from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, MapPin, Refrigerator, Wind, Microwave } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/fetcher";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const steps = [
  { id: "appliance", title: "Appliance" },
  { id: "issue", title: "Issue Details" },
  { id: "slot", title: "Date & Time" },
  { id: "address", title: "Address" },
];

function BookFormContent() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<CreateBookingInput>({
    resolver: zodResolver(createBookingSchema),
    defaultValues: {
      applianceType: undefined,
      issueCategory: "",
      issueDescription: "",
      preferredDate: new Date().toISOString().split("T")[0],
      preferredSlot: undefined,
      street: "",
      area: "",
      pincode: "",
      paymentMethod: "CASH"
    },
  });

  const applianceType = form.watch("applianceType");

  useEffect(() => {
    const typeParam = searchParams.get("type")?.toUpperCase();
    if (
      typeParam === "REFRIGERATOR" ||
      typeParam === "WASHING_MACHINE" ||
      typeParam === "MICROWAVE_OVEN"
    ) {
      form.setValue("applianceType", typeParam);
    }
  }, [searchParams, form]);
  const preferredDate = form.watch("preferredDate");
  const issueCategories = form.watch("issueCategory")?.split(",").filter(Boolean) || [];
  const preferredSlot = form.watch("preferredSlot");

  const availableCategories = applianceType ? ISSUE_CATEGORIES[applianceType] || [] : [];

  const handleNext = async () => {
    let isValid = false;
    if (currentStep === 0) {
      isValid = await form.trigger(["applianceType"]);
    } else if (currentStep === 1) {
      isValid = await form.trigger(["issueCategory", "issueDescription"]);
    } else if (currentStep === 2) {
      isValid = await form.trigger(["preferredDate", "preferredSlot"]);
    } else if (currentStep === 3) {
      isValid = await form.trigger(["street", "area", "pincode"]);
    }

    if (isValid) {
      if (currentStep < steps.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        onSubmit(form.getValues());
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: CreateBookingInput) => {
    try {
      setIsSubmitting(true);
      const res = await apiFetch<{ id: string }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify(data)
      });
      toast.success("Booking confirmed successfully!");
      router.push(`/dashboard/bookings/${res.id}`);
    } catch (error: any) {
      toast.error(error.message || "Failed to create booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-16 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading mb-2">Book a Repair</h1>
        <p className="text-muted-foreground">Fill in the details below to schedule your service.</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 flex items-center justify-between relative">
        <div className="absolute left-0 top-5 -translate-y-1/2 w-full h-1 bg-muted z-0 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
        </div>
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isCurrent = idx === currentStep;
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center bg-background px-2">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors",
                isCompleted ? "bg-primary border-primary text-primary-foreground" : 
                isCurrent ? "border-primary text-primary bg-background" : 
                "border-muted bg-background text-muted-foreground"
              )}>
                {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : idx + 1}
              </div>
              <span className={cn(
                "text-xs mt-2 font-medium hidden sm:block",
                (isCompleted || isCurrent) ? "text-foreground" : "text-muted-foreground"
              )}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      <Card className="border-border shadow-sm">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-8">
            
            {/* Step 1: Appliance */}
            <div className={cn("space-y-6", currentStep !== 0 && "hidden")}>
              <h2 className="text-xl font-semibold">Select Appliance</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    form.setValue("applianceType", "REFRIGERATOR");
                    form.setValue("issueCategory", "");
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-4 p-6 rounded-xl border-2 transition-all",
                    applianceType === "REFRIGERATOR" ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {/* Fake Refrigerator Icon */}
                  <div className="w-12 h-12 flex items-center justify-center bg-current/10 rounded-lg text-current">
                    <Refrigerator className="w-6 h-6" />
                  </div>
                  <span className="font-medium">Refrigerator</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    form.setValue("applianceType", "WASHING_MACHINE");
                    form.setValue("issueCategory", "");
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-4 p-6 rounded-xl border-2 transition-all",
                    applianceType === "WASHING_MACHINE" ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-current/10 rounded-lg text-current">
                    <Wind className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-center">Washing Machine</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    form.setValue("applianceType", "MICROWAVE_OVEN");
                    form.setValue("issueCategory", "");
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-4 p-6 rounded-xl border-2 transition-all",
                    applianceType === "MICROWAVE_OVEN" ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-current/10 rounded-lg text-current">
                    <Microwave className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-center">Microwave Oven</span>
                </button>
              </div>
              {form.formState.errors.applianceType && (
                <p className="text-sm text-destructive font-medium">{form.formState.errors.applianceType.message}</p>
              )}
            </div>

            {/* Step 2: Issue Details */}
            <div className={cn("space-y-6", currentStep !== 1 && "hidden")}>
              <h2 className="text-xl font-semibold">What&apos;s the issue?</h2>
              
              <div className="space-y-4">
                <label className="text-sm font-medium">Issue Category</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
  const current = form
    .getValues("issueCategory")
    ?.split(",")
    .filter(Boolean) || [];

  const updated = current.includes(cat)
    ? current.filter((item) => item !== cat)
    : [...current, cat];

  form.setValue("issueCategory", updated.join(","));
}}
                      className={cn(
                        "p-3 rounded-lg border text-sm text-left transition-colors",
                        issueCategories.includes(cat) ? "border-primary bg-primary/5 text-primary font-medium" : "border-border hover:border-primary/50"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {form.formState.errors.issueCategory && (
                  <p className="text-sm text-destructive font-medium">{form.formState.errors.issueCategory.message}</p>
                )}
              </div>

              <div className="space-y-2 pt-4 border-t">
                <label className="text-sm font-medium">Additional Details (Optional)</label>
                <Textarea 
                  {...form.register("issueDescription")} 
                  placeholder="E.g., It makes a loud humming noise every 10 minutes..."
                  className="resize-none h-24"
                />
              </div>
            </div>

            {/* Step 3: Date & Slot */}
            <div className={cn("space-y-6", currentStep !== 2 && "hidden")}>
              <h2 className="text-xl font-semibold">When should we visit?</h2>
              
              <div className="space-y-4">
                <label className="text-sm font-medium">Preferred Date</label>
                <Input 
                  type="date" 
                  {...form.register("preferredDate")} 
                  min={new Date().toISOString().split("T")[0]}
                  className="max-w-xs"
                />
                {form.formState.errors.preferredDate && (
                  <p className="text-sm text-destructive font-medium">{form.formState.errors.preferredDate.message}</p>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t">
                <label className="text-sm font-medium">Preferred Time Slot</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TIME_SLOTS.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => form.setValue("preferredSlot", slot)}
                      className={cn(
                        "p-3 rounded-lg border text-sm text-center transition-colors",
                        preferredSlot === slot ? "border-primary bg-primary/5 text-primary font-medium" : "border-border hover:border-primary/50"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {form.formState.errors.preferredSlot && (
                  <p className="text-sm text-destructive font-medium">{form.formState.errors.preferredSlot.message}</p>
                )}
              </div>
            </div>

            {/* Step 4: Address */}
            <div className={cn("space-y-6", currentStep !== 3 && "hidden")}>
              <h2 className="text-xl font-semibold">Where should we go?</h2>
              
              <div className="bg-muted/30 p-4 rounded-lg flex gap-4 items-start border border-muted">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p className="text-foreground font-medium">Service currently available in Bengaluru only.</p>
                  <p>Our mechanic will call you on the registered number when en route.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Street / House No.</label>
                  <Input {...form.register("street")} placeholder="e.g. 42, 3rd Cross" />
                  {form.formState.errors.street && <p className="text-sm text-destructive">{form.formState.errors.street.message}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Area</label>
                    <Input {...form.register("area")} placeholder="e.g. Jayanagar" />
                    {form.formState.errors.area && <p className="text-sm text-destructive">{form.formState.errors.area.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Pincode</label>
                    <Input {...form.register("pincode")} placeholder="e.g. 560011" />
                    {form.formState.errors.pincode && <p className="text-sm text-destructive">{form.formState.errors.pincode.message}</p>}
                  </div>
                </div>
                
                <div className="space-y-4 pt-6 border-t">
                  <h3 className="text-lg font-medium">Payment Method</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => form.setValue("paymentMethod", "CASH")}
                      className={cn(
                        "p-4 rounded-xl border-2 text-center font-medium transition-all",
                        form.watch("paymentMethod") === "CASH" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground"
                      )}
                    >
                      Cash on Completion
                    </button>
                    <button
                      type="button"
                      onClick={() => form.setValue("paymentMethod", "UPI")}
                      className={cn(
                        "p-4 rounded-xl border-2 text-center font-medium transition-all",
                        form.watch("paymentMethod") === "UPI" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground"
                      )}
                    >
                      UPI
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t">
              <Button
                type="button"
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0 || isSubmitting}
                className={currentStep === 0 ? "invisible" : ""}
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              
              <Button type="submit" disabled={isSubmitting} className="min-w-[140px] rounded-full">
                {isSubmitting ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Confirming...</>
                ) : currentStep === steps.length - 1 ? (
                  <>Confirm Booking <CheckCircle2 className="w-4 h-4 ml-2" /></>
                ) : (
                  <>Next Step <ArrowRight className="w-4 h-4 ml-2" /></>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 pt-28 pb-16 max-w-3xl text-center text-muted-foreground">Loading booking form...</div>}>
      <BookFormContent />
    </Suspense>
  );
}
