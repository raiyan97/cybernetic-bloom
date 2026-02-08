const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function FooterSection() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading text-lg font-bold">
              <span className="text-gradient-teal">M.R.</span>{" "}
              <span className="text-foreground">Digital Solutions</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Your Technology Growth Partner</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} M.R. Digital Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
