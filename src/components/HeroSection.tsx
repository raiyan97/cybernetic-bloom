import ParticleCanvas from "./ParticleCanvas";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <ParticleCanvas />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-800 leading-tight mb-6">
          Transforming Businesses
          <br />
          <span className="text-gradient-teal">Through Technology</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-10 tracking-wide">
          Web • Mobile • AI • Marketing • Automation — All Under One Roof
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-accent transition-all glow-teal-sm hover:glow-teal"
          >
            Get Free Consultation
          </a>
          <a
            href="#portfolio"
            className="px-8 py-3.5 rounded-lg border border-primary/40 text-primary font-semibold text-sm hover:bg-primary/10 transition-all"
          >
            View Our Work
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-scroll-hint"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
