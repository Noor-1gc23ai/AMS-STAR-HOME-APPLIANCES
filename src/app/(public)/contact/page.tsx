import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, ShieldCheck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-4xl font-bold font-heading">Get in Touch</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Need help with a repair booking? Looking for a specific appliance? We&apos;re here to help.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div className="space-y-8">
          <Card className="border-none shadow-none bg-primary/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-8 space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Our Workshop</h3>
                  <p className="text-muted-foreground">No.13, 6th cross,Someshwaranagar,Jayanagar 1st Block</p>
                  <p className="text-muted-foreground">Bengaluru, Karnataka 560011</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                  <p className="text-muted-foreground">+91 8050195311</p>
                  <p className="text-muted-foreground text-sm mt-1">Available 9 AM - 8 PM daily</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                  <p className="text-muted-foreground">amsstarhomeappliancees@gmail.com</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex items-start gap-4">
              <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" />
              <div>
                <h4 className="font-semibold mb-1">90-Day Repair Warranty</h4>
                <p className="text-sm text-muted-foreground">All our repairs come with a standard 90-day warranty on parts and labor. If the same issue occurs, we fix it free.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="border-border shadow-sm">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 font-heading">Send a Message</h2>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Name</label>
                  <Input placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input placeholder="+91 90000 00000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option>General Inquiry</option>
                  <option>Repair Status</option>
                  <option>Part Request</option>
                  <option>Feedback/Complaint</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <Textarea placeholder="How can we help you?" className="min-h-[120px] resize-none" />
              </div>
              <Button className="w-full h-12 text-lg rounded-full mt-4">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Map Placeholder */}
      <div className="mt-16 bg-muted rounded-2xl h-80 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed">
        <MapPin className="w-12 h-12 mb-4 opacity-50" />
        <p className="font-medium">Interactive Map Placeholder</p>
        <p className="text-sm">Embed Google Maps iframe here</p>
      </div>
    </div>
  );
}
