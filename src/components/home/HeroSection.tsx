import { HeroContent } from "./HeroContent";
import { HeroBackgroundMedia } from "./HeroBackgroundMedia";

export function HeroSection() {
  return (
    <section className="bg-primary/5">

      {/* Hero Video */}
      <div className="relative aspect-video overflow-hidden">
        <HeroBackgroundMedia />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 py-16">
        <HeroContent />
      </div>

    </section>
  );
}