"use client";

import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppFloat() {
  const phone = "918050195311";

  const message =
    "Hello AMS Star 👋%0A%0AI found your website and would like to know more about your services.";

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group"
    >
      <div className="relative">
        {/* Tooltip (pointer-events-none so it never blocks taps on mobile) */}
        <div className="pointer-events-none hidden sm:block absolute right-16 top-1/2 -translate-y-1/2 rounded-lg bg-slate-900 text-white text-xs font-medium px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-white/10">
          Chat with AMS Star
        </div>

        {/* Button */}
        <div className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a]">
          <FaWhatsapp className="h-7 w-7" />
        </div>
      </div>
    </a>
  );
}
