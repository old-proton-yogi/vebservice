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
    <div className="min-h-screen bg-warm flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-[68px] px-12 flex items-center justify-between bg-warm/95 backdrop-blur-sm border-b border-[rgba(26,58,46,0.11)]">
        <div className="flex items-center gap-2.5">
          {/* Logo Mark */}
          <div className="w-[34px] h-[34px] bg-pine rounded-[9px] flex items-center justify-center flex-shrink-0">
            <span className="text-cream font-serif font-light text-base">V</span>
          </div>
          {/* Logo Name */}
          <span className="font-serif font-medium text-[21px] text-pine hidden sm:inline tracking-tight">
            VEBSERVICE
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "text-[13.5px] font-normal px-3 py-2 rounded-lg transition-all duration-200 font-sans",
                isActive(item.href)
                  ? "text-pine font-medium"
                  : "text-stone hover:text-char"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/order"
            className="ml-2 px-5 py-2 bg-pine text-cream rounded-full text-[14px] font-medium hover:opacity-90 transition-opacity"
          >
            Beställ
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-pine hover:text-pinemid transition-colors">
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
      </nav>

      {/* Main Content with top padding for fixed nav */}
      <main className="flex-1 pt-[68px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-char text-cream mt-20">
        <div className="max-w-7xl mx-auto px-12 py-16">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/8">
            {/* Brand Column */}
            <div>
              <Link to="/" className="flex items-center gap-2.5 mb-3">
                <div className="w-[28px] h-[28px] bg-cream rounded-[7px] flex items-center justify-center">
                  <span className="text-pine font-serif font-light text-xs">V</span>
                </div>
                <span className="font-serif font-light text-lg text-cream tracking-tight">
                  VEBSERVICE
                </span>
              </Link>
              <p className="text-[12px] font-light text-white/55 leading-relaxed max-w-[230px] mb-5">
                Premium digitala tjänster för ditt företag och karriär.
              </p>
              <div className="flex gap-1.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center hover:bg-white/14 transition-colors"
                >
                  <span className="text-white/55 text-xs">📷</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center hover:bg-white/14 transition-colors"
                >
                  <span className="text-white/55 text-xs">💼</span>
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="text-[10px] font-medium letter-spacing tracking-widest text-white/45 uppercase mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.25">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-[10px] font-medium letter-spacing tracking-widest text-white/45 uppercase mb-4">
                Tjänster
              </h4>
              <ul className="space-y-2.25">
                <li>
                  <Link
                    to="/services/jobb-karriar"
                    className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                  >
                    Jobb & Karriär
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/texter-copywriting"
                    className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                  >
                    Texter & Copywriting
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                  >
                    Alla tjänster
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Links */}
            <div>
              <h4 className="text-[10px] font-medium letter-spacing tracking-widest text-white/45 uppercase mb-4">
                Kontakt
              </h4>
              <ul className="space-y-2.25">
                <li>
                  <a
                    href="mailto:info@vebservice.se"
                    className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                  >
                    info@vebservice.se
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+46701234567"
                    className="text-[12px] font-light text-white/70 hover:text-white/85 transition-colors"
                  >
                    +46 (0)70 123 45 67
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-5.5 text-[11px] text-white/42 font-light">
            <p>&copy; 2024 VEBSERVICE. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
