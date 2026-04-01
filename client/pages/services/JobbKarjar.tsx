import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function JobbKarjar() {
  const services = [
    {
      title: "CV-skrivning",
      price: "499 kr",
      description: "Vi skriver ett modernt, professionellt CV som framhäver dina starka sidor och erfarenhet.",
      href: "/services/cv-skrivning",
    },
    {
      title: "Omskrivning av CV",
      price: "399 kr",
      description: "Förnyar ditt befintliga CV för att göra det mer attraktivt för arbetsgivare.",
      href: "/services/cv-omskrivning",
    },
    {
      title: "Personligt brev",
      price: "399 kr",
      description: "Anpassat personligt brev som ökar dina chanser att få ett intervjutillfälle.",
      href: "/services/personligt-brev",
    },
    {
      title: "Jobbansökningspaket",
      price: "Individuell prissättning",
      description: "Komplett paket med CV, personligt brev och LinkedIn-optimering.",
      href: "/services/jobbansokningspaket",
    },
    {
      title: "LinkedIn-optimering",
      price: "699 kr",
      description: "Optimerar din LinkedIn-profil för att öka synlighet och attrahera rekryterare.",
      href: "/services/linkedin-optimering",
    },
    {
      title: "LinkedIn-banner (design)",
      price: "299 kr",
      description: "Professionell LinkedIn-bannerdesign som sticker ut.",
      href: "/services/linkedin-banner",
    },
    {
      title: "Översättning av CV (svenska ↔ engelska)",
      price: "399 kr",
      description: "Professionell översättning av ditt CV mellan svenska och engelska.",
      href: "/services/cv-oversattning",
    },
    {
      title: "Karriärprofil-analys",
      price: "599 kr",
      description: "Grundlig analys av din karriärprofil med rekommendationer för utveckling.",
      href: "/services/karriarprofil-analys",
    },
    {
      title: "Intervjuträning (AI-baserad)",
      price: "799 kr",
      description: "AI-baserad intervjuträning för att öka dina chanser att imponera på intervjun.",
      href: "/services/intervjutranng",
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Jobb & Karriär</h1>
            <p className="text-xl text-foreground/70 max-w-3xl">
              Vi hjälper dig att stärka din professionella profil med professionell CV-skrivning, LinkedIn-optimering och karriärcoaching. Vad än dina mål är, vi har tjänster som passar dig.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <Link
                key={idx}
                to={service.href}
                className="group bg-secondary border border-border rounded-lg p-6 hover:border-accent transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground/70 text-sm mb-4">
                  {service.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-accent font-bold">{service.price}</span>
                  <span className="text-foreground/60 text-sm group-hover:text-accent transition-colors">
                    Läs mer →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-secondary border border-border rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Redo att komma igång?</h2>
            <p className="text-foreground/70 mb-8">
              Välj den tjänst som passar dina behov och skicka en beställning
            </p>
            <Link
              to="/order"
              className="inline-block px-8 py-3 bg-accent text-background font-semibold rounded hover:opacity-90 transition-opacity"
            >
              Beställ nu
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
