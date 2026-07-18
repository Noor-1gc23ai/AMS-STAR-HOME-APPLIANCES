"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const phone = "918050195311"; // Replace later with client's number

  const message =
    "Hello AMS Star 👋%0A%0AI found your website and would like to know more about your services.";

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        {/* Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 rounded-lg bg-black text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
          Chat with AMS Star
        </div>

        {/* Button */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-green-600">
          <MessageCircle className="h-8 w-8" />
        </div>
      </div>
    </a>
  );
}