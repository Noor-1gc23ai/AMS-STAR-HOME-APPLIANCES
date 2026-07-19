import Link from "next/link";
import { Wrench, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-foreground tracking-tight">
              <Wrench className="w-6 h-6 text-primary" />
              <span>AMS Star</span>
            </Link>
            <p className="text-muted/80 text-sm leading-relaxed max-w-xs">
              Bengaluru&apos;s trusted neighborhood service desk for home appliance repairs and premium second-hand appliances.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-muted hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-muted/80 hover:text-primary transition-colors text-sm">Our Services</Link></li>
              <li><Link href="/shop" className="text-muted/80 hover:text-primary transition-colors text-sm">Shop Appliances</Link></li>
              <li><Link href="/book" className="text-muted/80 hover:text-primary transition-colors text-sm">Book a Repair</Link></li>
              <li><Link href="/offers" className="text-muted/80 hover:text-primary transition-colors text-sm">Current Offers</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-muted/80 hover:text-primary transition-colors text-sm">Contact Us</Link></li>
              <li><Link href="/faq" className="text-muted/80 hover:text-primary transition-colors text-sm">FAQ</Link></li>
              <li><Link href="/terms" className="text-muted/80 hover:text-primary transition-colors text-sm">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-muted/80 hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-muted/80">
                <MapPin className="w-5 h-5 shrink-0 text-primary" />
                <span>No.13, 6th cross,Someshwaranagar,Jayanagar 1st Block Bengaluru, Karnataka 560011</span>
              </li>
              <li className="flex gap-3 items-center text-sm text-muted/80">
                <Phone className="w-5 h-5 shrink-0 text-primary" />
                <span>+91 8050195311</span>
              </li>
              <li className="flex gap-3 items-center text-sm text-muted/80">
                <Mail className="w-5 h-5 shrink-0 text-primary" />
                <span>amsstarhomeappliancees@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-muted/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted/60">
          <p>© {new Date().getFullYear()} AMS Star Home Appliances. All rights reserved.</p>
          <p>Designed for Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
