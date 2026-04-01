import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { label: "Hem", href: "/" },
  { label: "Om oss", href: "/about" },
  { label: "Tjänster", href: "/services" },
  { label: "Priser", href: "/pricing" },
  { label: "Exempel", href: "/portfolio" },
  { label: "Beställ", href: "/order" },
  { label: "Kontakt", href: "/contact" },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-background font-bold text-sm">
                V
              </div>
              <span className="text-xl font-bold text-foreground hidden sm:inline">
                VEBSERVICE
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-200",
                    isActive(item.href)
                      ? "text-accent"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-foreground hover:text-accent transition-colors">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-background font-bold text-sm">
                  V
                </div>
                <span className="text-lg font-bold text-foreground">
                  VEBSERVICE
                </span>
              </div>
              <p className="text-sm text-foreground/60">
                Premium digitala tjänster för ditt företag och karriär.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-foreground/60 hover:text-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Tjänster
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/services#jobb-karriar"
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    Jobb & Karriär
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#texter-copywriting"
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    Texter & Copywriting
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#design"
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    Design & Presentation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Kontakt
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:info@vebservice.se"
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    info@vebservice.se
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+46701234567"
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    +46 (0)70 123 45 67
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
              <p>&copy; 2024 VEBSERVICE. Alla rättigheter förbehållna.</p>
              <div className="flex gap-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
