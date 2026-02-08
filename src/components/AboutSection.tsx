import { useScrollAnimation, useCountUp } from "@/hooks/useScrollAnimation";
import { Users, FolderCheck, Clock } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import growthVisual from "@/assets/growth-visual.jpg";

const stats = [
  { icon: Clock, label: "Years Experience", value: 4 },
  { icon: FolderCheck, label: "Projects Delivered", value: 103 },
  { icon: Users, label: "Happy Clients", value: 89 },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`animate-in ${isVisible ? "visible" : ""}`}
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">About Us</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
                Your Technology <span className="text-gradient-teal">Growth Partner</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We don't just build digital products — we guide businesses to grow using technology. 
                M.R. Digital Solutions is your end-to-end technology partner, from strategy to execution,
                delivering scalable solutions that drive measurable results.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a client-first mindset and a long-term partnership approach, we help startups and
                enterprises unlock their full digital potential through innovative web, mobile, AI, and
                marketing solutions.
              </p>
            </div>

            {/* Visual */}
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden glow-teal-sm">
                <img src={aboutTeam} alt="Our professional team collaborating" className="w-full h-56 object-cover" loading="lazy" />
              </div>
              <div className="rounded-xl overflow-hidden glow-teal-sm">
                <img src={growthVisual} alt="Business growth visualization" className="w-full h-40 object-cover" loading="lazy" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <StatCard key={s.label} {...s} isVisible={isVisible} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  isVisible,
}: {
  icon: typeof Clock;
  label: string;
  value: number;
  isVisible: boolean;
}) {
  const count = useCountUp(value, 2000, isVisible);

  return (
    <div className="glass rounded-xl p-6 text-center glow-teal-sm">
      <Icon className="mx-auto mb-3 text-primary" size={28} />
      <p className="font-heading text-3xl font-bold text-primary">{count}+</p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
}
