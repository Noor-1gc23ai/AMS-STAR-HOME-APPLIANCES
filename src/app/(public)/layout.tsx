import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloat } from "@/components/common/WhatsAppFloat";
import { Footer } from "@/components/layout/Footer";


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
        <WhatsAppFloat />
      <Footer />
    </>
  );
}
