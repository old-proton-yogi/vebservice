import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function Services() {
  const categories = [
    {
      id: "jobb-karriar",
      title: "Jobb & Karriär",
      description: "CV-skrivning, LinkedIn-optimering och karriärcoaching",
      icon: "📋",
      services: [
        "CV-skrivning",
        "Omskrivning av CV",
        "Personligt brev",
        "Jobbansökningspaket",
        "LinkedIn-optimering",
        "LinkedIn-banner (design)",
        "Översättning av CV",
        "Karriärprofil-analys",
        "Intervjuträning",
      ],
      href: "/services/jobb-karriar",
    },
    {
      id: "texter-copywriting",
      title: "Texter & Copywriting",
      description: "Professionell textskrivning och innehållsskapande",
      icon: "✍️",
      services: [
        "Textförbättring",
        "Omskrivning av texter",
        "Korrekturläsning",
        "SEO-texter",
        "Produktbeskrivningar",
        "Företagstexter",
        "E-postmallar",
        "Sociala medier-texter",
      ],
      href: "/services/texter-copywriting",
    },
    {
      id: "design",
      title: "Design & Presentation",
      description: "Moderna presentationer och designmallar",
      icon: "🎨",
      services: [
        "PowerPoint/Canva-presentationer",
        "Företagspresentationer",
        "Skolpresentationer",
        "Presentation-fix",
        "PDF-design",
        "Visitkort",
        "Digitala mallar",
      ],
      href: "/services/design-presentation",
    },
    {
      id: "ai-content",
      title: "AI-genererat innehål",
      description: "Högkvalitativa AI-bilder och illustrationer",
      icon: "🤖",
      services: [
        "AI-profilbilder",
        "AI-porträtt",
        "AI-produktbilder",
        "AI-mockups",
        "AI-illustrationer",
        "AI-bakgrunder",
      ],
      href: "/services/ai-content",
    },
    {
      id: "dokument",
      title: "Dokument & Fil-tjänster",
      description: "Konvertering och formatering av dokument",
      icon: "📄",
      services: [
        "PDF → Word",
        "Word → PDF",
        "Dokumentformatering",
        "Rensning av dokument",
        "Digitala formulär",
      ],
      href: "/services/dokument",
    },
    {
      id: "smaforetag",
      title: "Småföretagstjänster",
      description: "Kompletta paket för små företag",
      icon: "🏢",
      services: [
        "Sociala medier-paket",
        "Produktbeskrivningar",
        "Företagsprofil",
        "Enkla hemsidor",
        "Företagsmallar",
      ],
      href: "/services/smaforetag",
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Våra tjänster</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Utforska alla kategorier av professionella tjänster
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.href}
                className="group bg-secondary border border-border rounded-lg p-8 hover:border-accent transition-colors duration-300"
              >
                <div className="space-y-4">
                  <div className="text-5xl">{category.icon}</div>
                  <h2 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {category.title}
                  </h2>
                  <p className="text-foreground/70">{category.description}</p>
                  
                  {/* Service List */}
                  <div className="pt-4 border-t border-border">
                    <ul className="grid grid-cols-2 gap-2 text-sm">
                      {category.services.slice(0, 4).map((service, idx) => (
                        <li key={idx} className="text-foreground/60 flex items-start gap-2">
                          <span className="text-accent">→</span>
                          <span>{service}</span>
                        </li>
                      ))}
                      {category.services.length > 4 && (
                        <li className="text-foreground/60 italic col-span-2">
                          +{category.services.length - 4} till...
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded text-sm font-medium group-hover:bg-accent group-hover:text-background transition-colors">
                      Utforska →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
