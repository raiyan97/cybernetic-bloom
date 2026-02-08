import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Layers, MessageCircle, Server, HeartHandshake, Target } from "lucide-react";

const reasons = [
  { icon: Layers, title: "End-to-End Solutions", desc: "From ideation to deployment and beyond — we handle every stage." },
  { icon: MessageCircle, title: "Free Expert Consultation", desc: "Get strategic guidance before committing a single rupee." },
  { icon: Server, title: "Scalable Architecture", desc: "Built to grow with your business, from hundreds to millions of users." },
  { icon: HeartHandshake, title: "Long-Term Support", desc: "We don't disappear after launch — we're your ongoing tech partner." },
  { icon: Target, title: "Business-Focused Development", desc: "Every line of code is written with your business goals in mind." },
];

export default function WhyChooseUsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 animate-in ${isVisible ? "visible" : ""}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why Choose Us</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Built for <span className="text-gradient-teal">Trust & Growth</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`animate-in ${isVisible ? "visible" : ""} text-center p-6`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <r.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-heading font-semibold mb-2 text-foreground">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
