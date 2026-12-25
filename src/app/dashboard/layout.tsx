import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 pt-24 sm:pt-28 pb-12 flex flex-col md:flex-row gap-6 md:gap-8">
        <DashboardSidebar />
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
