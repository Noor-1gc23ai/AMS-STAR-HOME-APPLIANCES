import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 mt-auto border-t border-white/10 relative overflow-hidden">
      {/* Background Lighting Halos */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 relative z-10">
        
        {/* Top Newsletter & Brand Banner Row */}
        <div className="pb-12 mb-12 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-center lg:text-left">
          <div className="lg:col-span-6 space-y-2">
            <h3 className="text-2xl font-bold font-heading text-white tracking-tight">
              Stay Updated with AMS Star
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Subscribe to receive appliance maintenance tips, seasonal overhaul discounts, and Bengaluru priority booking slots.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row gap-3 w-full max-w-2xl mx-auto lg:mx-0">
            <Input
              type="email"
              placeholder="Enter your email address..."
              className="bg-slate-900/80 border-white/15 text-white placeholder:text-slate-500 h-12 rounded-xl focus-visible:ring-blue-500 w-full"
            />
            <Button variant="primary" size="lg" className="h-12 px-6 rounded-xl shrink-0 w-full sm:w-auto">
              Subscribe
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>

        {/* 4-Column Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo/ams-logo.png"
                alt="AMS Star Home Appliances"
                width={44}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Bengaluru&apos;s trusted neighborhood service desk for home appliance repairs and certified second-hand appliances.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white transition-all border border-white/10" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white transition-all border border-white/10" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white transition-all border border-white/10" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Repair Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white font-heading tracking-wide uppercase text-xs text-blue-400">
              Repair Services
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/book?type=REFRIGERATOR" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Refrigerator Repair
                </Link>
              </li>
              <li>
                <Link href="/book?type=WASHING_MACHINE" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Washing Machine Repair
                </Link>
              </li>
              <li>
                <Link href="/book?type=MICROWAVE_OVEN" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Microwave Oven Repair
                </Link>
              </li>
              <li>
                <Link href="/book?type=AIR_CONDITIONER" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Air Conditioner Service
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Shop Appliances
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white font-heading tracking-wide uppercase text-xs text-blue-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/services" className="text-slate-400 hover:text-white transition-colors text-sm">All Services</Link></li>
              <li><Link href="/book" className="text-slate-400 hover:text-white transition-colors text-sm">Book Repair Now</Link></li>
              <li><Link href="/offers" className="text-slate-400 hover:text-white transition-colors text-sm">Current Offers</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white transition-colors text-sm">Contact Desk</Link></li>
              <li><Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors text-sm">Customer Dashboard</Link></li>
            </ul>
          </div>

          {/* Column 4: Central Workshop Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-base text-white font-heading tracking-wide uppercase text-xs text-blue-400">
              Central Workshop
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-5 h-5 shrink-0 text-blue-400 mt-0.5" />
                <span>No.13, 6th Cross, Someshwaranagar, Jayanagar 1st Block, Bengaluru 560011</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-5 h-5 shrink-0 text-blue-400" />
                <span className="text-white font-medium">+91 8050195311</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-5 h-5 shrink-0 text-blue-400" />
                <span className="truncate">amsstarhomeappliancees@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center md:text-left">
          <p>© {new Date().getFullYear()} AMS Star Home Appliances. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>90-Day Service Warranty</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
