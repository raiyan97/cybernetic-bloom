import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink } from "lucide-react";
import { useProjects } from "@/hooks/useProjects";

// Fallback images keyed by title for initial load
import imgTappn from "@/assets/project-tappn.jpg";
import imgSasa from "@/assets/project-sasadrive.jpg";
import imgChiroring from "@/assets/project-chiroring.jpg";
import imgBazaria from "@/assets/project-bazaria.jpg";
import imgPinch from "@/assets/project-pinchofyum.jpg";
import imgFive from "@/assets/project-thefive.jpg";

const fallbackImages: Record<string, string> = {
  "Tappn.AI": imgTappn,
  "Sasa Drive": imgSasa,
  "Chiroring": imgChiroring,
  "Bazaria": imgBazaria,
  "Pinch of Yum": imgPinch,
  "The Five": imgFive,
};

export default function PortfolioSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { data: projects } = useProjects("completed");

  const items = projects && projects.length > 0 ? projects : null;

  return (
    <section id="portfolio" className="py-24 px-4">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 animate-in ${isVisible ? "visible" : ""}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Projects That <span className="text-gradient-teal">Speak Results</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items?.map((p, i) => (
            <a
              key={p.id}
              href={p.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`animate-in ${isVisible ? "visible" : ""} group relative glass rounded-xl overflow-hidden
                hover:border-primary/40 hover:glow-teal-sm transition-all duration-300`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <div className="aspect-[16/10] bg-secondary/50 relative overflow-hidden">
                <img
                  src={p.image_url || fallbackImages[p.title] || imgTappn}
                  alt={`${p.title} project preview`}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  loading="lazy"
                />
                {p.device_type === "mobile" && (
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-secondary/80 text-[10px] text-muted-foreground border border-border">
                    📱 Mobile App
                  </div>
                )}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="flex items-center gap-2 text-primary font-semibold text-sm">
                    View Project <ExternalLink size={16} />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-heading font-semibold text-foreground">{p.title}</h3>
                <p className="text-xs text-muted-foreground">{p.category}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
