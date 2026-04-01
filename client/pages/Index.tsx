import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "@/components/Layout";

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Tack för din beställning! Vi kontaktar dig snart.");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  const serviceCategories = [
    {
      title: "Jobb & Karriär",
      description: "CV-skrivning, LinkedIn-optimering och karriärcoaching för att stärka din professionella profil.",
      icon: "📋",
      href: "/services/jobb-karriar",
    },
    {
      title: "Texter & Copywriting",
      description: "Professionella texter, korrekturläsning och SEO-optimerad content för din verksamhet.",
      icon: "✍️",
      href: "/services/texter-copywriting",
    },
    {
      title: "Design & Presentation",
      description: "Moderna presentationer, PDF-design och digitala mallar för professionell framställning.",
      icon: "🎨",
      href: "/services/design-presentation",
    },
    {
      title: "AI-genererat innehål",
      description: "Högkvalitativa AI-bilder, porträtt och illustrationer för dina behov.",
      icon: "🤖",
      href: "/services/ai-content",
    },
    {
      title: "Dokument & Filhantering",
      description: "Konvertering, formatering och rensning av Word, PDF och andra dokumentformat.",
      icon: "📄",
      href: "/services/dokument",
    },
    {
      title: "Småföretagstjänster",
      description: "Kompletta paket för små företag: sociala medier, profiler och mallar.",
      icon: "🏢",
      href: "/services/smaforetag",
    },
  ];

  const pricing = [
    { name: "CV-skrivning", price: "499 kr" },
    { name: "Personligt brev", price: "399 kr" },
    { name: "LinkedIn-optimering", price: "699 kr" },
    { name: "CV + Personligt brev", price: "799 kr" },
    { name: "CV + LinkedIn", price: "999 kr" },
    { name: "CV + LinkedIn + Personligt brev", price: "1299 kr" },
    { name: "Presentationer", price: "799 kr" },
    { name: "Produktbeskrivningar (10-pack)", price: "499 kr" },
  ];

  const portfolio = [
    { title: "CV-projekt", category: "Jobb & Karriär" },
    { title: "LinkedIn-profil", category: "Jobb & Karriär" },
    { title: "Företagstext", category: "Copywriting" },
    { title: "Presentation", category: "Design" },
    { title: "AI-porträtt", category: "AI-innehål" },
    { title: "Produktbeskrivning", category: "Copywriting" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="text-foreground">Professionella digitala</span>
              <br />
              <span className="text-accent">tjänster för ditt framgång</span>
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              VEBSERVICE erbjuder premium-kvalité inom CV-skrivning, innehållsskapande, design och AI-tjänster. Vi hjälper dig att nå dina mål.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                to="/order"
                className="px-8 py-3 bg-accent text-background font-medium rounded hover:opacity-90 transition-opacity text-center"
              >
                Börja nu
              </Link>
              <Link
                to="/services"
                className="px-8 py-3 border border-accent text-accent font-medium rounded hover:bg-accent/10 transition-colors text-center"
              >
                Utforska tjänster
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Om oss Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl font-bold">Om VEBSERVICE</h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                <p>
                  Vi är ett svenskt digitalt tjänsteföretag dedikerat till att leverera premium-kvalité inom ett brett spektrum av tjänster. Med fokus på detaljer och kundnöjdhet, hjälper vi individer och företag att nå sina professionella mål.
                </p>
                <p>
                  Vår vision är att göra professionella tjänster tillgängliga, prisvärd och högkvalitativ för alla. Oavsett om du behöver ett helt nytt CV, professionella texter eller AI-genererade bilder, är vi här för att hjälpa.
                </p>
                <p>
                  Vi kombinerar mänsklig expertis med modern teknik för att leverera resultat som överträffar dina förväntningar. Alla tjänster utförs med noggrannhet och dedikation.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-secondary p-8 rounded space-y-4">
                <div className="text-4xl font-bold text-accent">500+</div>
                <p className="text-foreground/70">Nöjda kunder</p>
              </div>
              <div className="bg-secondary p-8 rounded space-y-4">
                <div className="text-4xl font-bold text-accent">1000+</div>
                <p className="text-foreground/70">Projekt genomförda</p>
              </div>
              <div className="bg-secondary p-8 rounded space-y-4">
                <div className="text-4xl font-bold text-accent">99%</div>
                <p className="text-foreground/70">Kundnöjdhet</p>
              </div>
              <div className="bg-secondary p-8 rounded space-y-4">
                <div className="text-4xl font-bold text-accent">24h</div>
                <p className="text-foreground/70">Snabb leverans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Våra tjänster</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Utforska våra kategorier av professionella tjänster
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, idx) => (
              <Link
                key={idx}
                to={category.href}
                className="group bg-secondary border border-border p-8 rounded hover:border-accent transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Prislista</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Transparenta priser för alla våra tjänster
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricing.map((item, idx) => (
              <div
                key={idx}
                className="bg-secondary border border-border p-6 rounded text-center hover:border-accent transition-colors"
              >
                <p className="text-foreground/70 text-sm mb-3">{item.name}</p>
                <div className="text-3xl font-bold text-accent">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Exempel på tidigare arbete</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Se vad vi har skapat för våra kunder
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, idx) => (
              <div
                key={idx}
                className="bg-secondary border border-border rounded overflow-hidden group cursor-pointer hover:border-accent transition-colors"
              >
                <div className="bg-muted h-48 flex items-center justify-center text-4xl group-hover:bg-muted/80 transition-colors">
                  {idx % 3 === 0 ? "📋" : idx % 3 === 1 ? "🎨" : "✍️"}
                </div>
                <div className="p-6">
                  <p className="text-sm text-accent font-medium mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Beställ nu</h2>
            <p className="text-lg text-foreground/70">
              Fyll i formuläret nedan för att komma igång
            </p>
          </div>
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Namn</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                placeholder="Ditt namn"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">E-post</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                placeholder="din.email@exempel.se"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Välj tjänst</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
              >
                <option value="">Välj en tjänst...</option>
                <option value="cv">CV-skrivning</option>
                <option value="personligt-brev">Personligt brev</option>
                <option value="linkedin">LinkedIn-optimering</option>
                <option value="textforbattring">Textförbättring</option>
                <option value="presentation">Presentation</option>
                <option value="ai-bilder">AI-bilder</option>
                <option value="annat">Annat</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Meddelande</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                rows={5}
                className="w-full px-4 py-2 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Berätta mer om dina behov..."
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-background font-medium rounded hover:opacity-90 transition-opacity"
            >
              Skicka beställning
            </button>
          </form>
        </div>
      </section>

      {/* Payment Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8">Betala med Swish</h2>
          <p className="text-lg text-foreground/70 mb-12">
            Snabb och säker betalning direkt från din mobil
          </p>
          <div className="bg-secondary border border-border rounded p-12 flex flex-col items-center">
            <div className="w-48 h-48 bg-foreground/5 rounded flex items-center justify-center border-2 border-dashed border-border mb-6">
              <svg
                className="w-24 h-24 text-foreground/30"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-foreground/60">Swish QR-kod placeholder</p>
            <p className="text-sm text-foreground/50 mt-4">
              Swish nummer: 123 45 67 890
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">Kontakt</h2>
            <p className="text-lg text-foreground/70">
              Har du frågor? Vi svarar snabbt!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary border border-border p-8 rounded text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-lg font-semibold mb-2">E-post</h3>
              <a
                href="mailto:info@vebservice.se"
                className="text-accent hover:underline"
              >
                info@vebservice.se
              </a>
            </div>
            <div className="bg-secondary border border-border p-8 rounded text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-lg font-semibold mb-2">Telefon</h3>
              <a
                href="tel:+46701234567"
                className="text-accent hover:underline"
              >
                +46 (0)70 123 45 67
              </a>
            </div>
            <div className="bg-secondary border border-border p-8 rounded text-center">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-lg font-semibold mb-2">Sociala medier</h3>
              <div className="space-y-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-accent hover:underline"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-accent hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
