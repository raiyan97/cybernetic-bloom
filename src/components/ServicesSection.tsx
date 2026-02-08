import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Globe, ShoppingCart, Smartphone, Shield, Megaphone,
  Share2, MessageSquare, Bot, Palette, Lightbulb,
} from "lucide-react";

const services = [
  { icon: Globe, title: "Website Development", desc: "Custom, high-performance websites built with modern technologies." },
  { icon: ShoppingCart, title: "E-Commerce Solutions", desc: "Scalable online stores that convert visitors into customers." },
  { icon: Smartphone, title: "Mobile App Development", desc: "Native & cross-platform apps for Android and iOS." },
  { icon: Shield, title: "Cyber Security", desc: "Protect your business with enterprise-grade security solutions." },
  { icon: Megaphone, title: "Digital Marketing", desc: "SEO, Meta Ads & Google Ads to drive targeted traffic." },
  { icon: Share2, title: "Social Media Handling", desc: "Strategic social presence that builds brand authority." },
  { icon: MessageSquare, title: "WhatsApp Business API", desc: "Automate customer communication at scale." },
  { icon: Bot, title: "AI Automation", desc: "Intelligent automation to streamline business processes." },
  { icon: Palette, title: "Graphic Design & Branding", desc: "Visual identity that makes your brand unforgettable." },
  { icon: Lightbulb, title: "Free Business Consultation", desc: "Expert guidance to identify your growth opportunities." },
];

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 animate-in ${isVisible ? "visible" : ""}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Our Services</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Everything You Need to <span className="text-gradient-teal">Grow Digitally</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`animate-in ${isVisible ? "visible" : ""} glass rounded-xl p-6 group cursor-default
                hover:-translate-y-1 hover:border-primary/40 hover:glow-teal-sm transition-all duration-300`}
              style={{ transitionDelay: isVisible ? `${i * 60}ms` : "0ms" }}
            >
              <s.icon
                className="text-primary mb-4 group-hover:scale-110 transition-transform"
                size={32}
              />
              <h3 className="font-heading text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
