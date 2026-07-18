import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function UpiPaymentCard() {
  return (
    <div className="max-w-md mx-auto rounded-2xl border bg-white p-6 shadow-lg text-center">
      <h2 className="text-2xl font-bold mb-2">
        Scan & Pay
      </h2>

      <p className="text-muted-foreground mb-6">
        Scan the QR code using any UPI app.
      </p>

      <Image
        src="/images/payment/upi-qr.jpeg"
        alt="UPI QR Code"
        width={260}
        height={260}
        className="mx-auto rounded-xl"
      />

      <p className="mt-6 text-sm text-muted-foreground">
        UPI ID
      </p>

      <h3 className="font-semibold">
        rafeeq.mohammed28@ybl
      </h3>

      <Button className="w-full mt-6">
        I&apos;ve Paid
      </Button>
    </div>
  );
}