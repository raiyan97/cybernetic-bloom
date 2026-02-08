import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useProjects } from "@/hooks/useProjects";

import imgUsedCar from "@/assets/project-usedcar.jpg";
import imgEcommerce from "@/assets/project-ecommerce.jpg";
import imgHospital from "@/assets/project-hospital.jpg";
import imgSchool from "@/assets/project-school.jpg";

const fallbackImages: Record<string, string> = {
  "Used Car Selling Application": imgUsedCar,
  "E-Commerce Shopping Hub": imgEcommerce,
  "City Hospital Website & System": imgHospital,
  "School Digital Platform": imgSchool,
};

export default function OngoingProjectsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { data: projects } = useProjects("ongoing");

  const items = projects && projects.length > 0 ? projects : null;

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 animate-in ${isVisible ? "visible" : ""}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">In Development</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Ongoing <span className="text-gradient-teal">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items?.map((p, i) => (
            <div
              key={p.id}
              className={`animate-in ${isVisible ? "visible" : ""} glass rounded-xl overflow-hidden transition-all duration-300`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <div className="aspect-[4/3] bg-secondary/50 relative overflow-hidden">
                <img
                  src={p.image_url || fallbackImages[p.title] || imgUsedCar}
                  alt={`${p.title} preview`}
                  className="w-full h-full object-cover opacity-50"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                  <Lock className="text-muted-foreground/60" size={32} />
                </div>
                <Badge className="absolute top-3 right-3 bg-primary/20 text-primary border-primary/30 text-[10px]">
                  Confidential
                </Badge>
              </div>
              <div className="p-4">
                <h3 className="font-heading font-semibold text-sm text-foreground mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground">{p.industry}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
                  <span className="text-[10px] text-primary">In Progress</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
