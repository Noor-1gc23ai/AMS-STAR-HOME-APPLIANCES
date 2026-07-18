import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 flex flex-col md:flex-row gap-8">
        <DashboardSidebar />
        <div className="flex-1">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
