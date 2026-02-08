import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Phone, Mail, MapPin } from "lucide-react";
import mapVisual from "@/assets/map-visual.jpg";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const serviceOptions = [
  "Website Development",
  "E-Commerce Solutions",
  "Mobile App Development",
  "Cyber Security",
  "Digital Marketing",
  "Social Media Handling",
  "WhatsApp Business API",
  "AI Automation",
  "Graphic Design & Branding",
  "Business Consultation",
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 animate-in ${isVisible ? "visible" : ""}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Let's Build Something <span className="text-gradient-teal">Powerful Together</span>
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 gap-12 animate-in ${isVisible ? "visible" : ""}`}>
          {/* Form */}
          <form onSubmit={handleSubmit} className="glass rounded-xl p-6 sm:p-8 space-y-5">
            <Input
              placeholder="Your Name"
              required
              className="bg-secondary/50 border-border focus:border-primary focus:ring-primary"
            />
            <Input
              type="email"
              placeholder="Email Address"
              required
              className="bg-secondary/50 border-border focus:border-primary focus:ring-primary"
            />
            <Input
              type="tel"
              placeholder="Phone Number"
              className="bg-secondary/50 border-border focus:border-primary focus:ring-primary"
            />
            <select
              className="flex h-10 w-full rounded-md border border-border bg-secondary/50 px-3 py-2 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              defaultValue=""
              required
            >
              <option value="" disabled className="text-muted-foreground">
                Select a Service
              </option>
              {serviceOptions.map((s) => (
                <option key={s} value={s} className="bg-card text-foreground">{s}</option>
              ))}
            </select>
            <Textarea
              placeholder="Tell us about your project..."
              rows={4}
              className="bg-secondary/50 border-border focus:border-primary focus:ring-primary"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-accent transition-all glow-teal-sm hover:glow-teal disabled:opacity-50"
            >
              {submitting ? "Sending..." : "Start My Free Consultation"}
            </button>
          </form>

          {/* Contact info */}
          <div className="flex flex-col justify-center gap-8">
            <ContactItem icon={Phone} label="Phone" value="+91 6388719053" href="tel:+916388719053" />
            <ContactItem icon={Mail} label="Email" value="mrtechsolutions.office@gmail.com" href="mailto:mrtechsolutions.office@gmail.com" />
            <ContactItem icon={MapPin} label="Location" value="Kanpur, India" />

            {/* Map visual */}
            <div className="rounded-xl overflow-hidden h-48 relative">
              <img src={mapVisual} alt="Location map visualization" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 text-primary" size={24} />
                  <p className="text-sm text-foreground font-medium">Kanpur, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="text-primary" size={20} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="hover:opacity-80 transition-opacity">{content}</a>
  ) : (
    <div>{content}</div>
  );
}
