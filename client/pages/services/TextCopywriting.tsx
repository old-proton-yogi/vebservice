import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function TextCopywriting() {
  const services = [
    {
      title: "Textförbättring",
      price: "299-799 kr",
      description: "Vi förbättrar och polerar dina befintliga texter för bättre klarhet och effekt.",
      href: "/services/textforbattring",
    },
    {
      title: "Omskrivning av texter",
      price: "399-899 kr",
      description: "Skriva om dina texter för ett nytt perspektiv eller ett annat syfte.",
      href: "/services/omskrivning-texter",
    },
    {
      title: "Korrekturläsning",
      price: "199-599 kr",
      description: "Grundlig granskning för stavfel, grammatik och stilistiska förbättringar.",
      href: "/services/korrekturlasning",
    },
    {
      title: "SEO-texter",
      price: "399-999 kr",
      description: "Optimerade texter för sökmotorer som både rankar väl och är läsarvänlig.",
      href: "/services/seo-texter",
    },
    {
      title: "Produktbeskrivningar (10-pack)",
      price: "499 kr",
      description: "10 professionella produktbeskrivningar för din e-handelsplats.",
      href: "/services/produktbeskrivningar",
    },
    {
      title: "Företagstexter",
      price: "599-1499 kr",
      description: "Professionella texter för din företagshemsida och marknadsföringsmaterial.",
      href: "/services/foretagstexter",
    },
    {
      title: "E-postmallar",
      price: "299-599 kr",
      description: "Professionella e-postmallar för olika ändamål.",
      href: "/services/epostmallar",
    },
    {
      title: "Sociala medier-texter (10-pack)",
      price: "399 kr",
      description: "10 engagerande inlägg för dina sociala medier.",
      href: "/services/sociala-medier-texter",
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Texter & Copywriting</h1>
            <p className="text-xl text-foreground/70 max-w-3xl">
              Vi skriver professionella, engagerande och effektiva texter för ditt företag. Från produktbeskrivningar till företagstexter och sociala medier-innehål.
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
            <h2 className="text-3xl font-bold mb-4">Behöver du professionella texter?</h2>
            <p className="text-foreground/70 mb-8">
              Vi skriver texter som engagerar och konverterar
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
