import { useState } from "react";
import Layout from "@/components/Layout";

export default function Order() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", service: "", description: "" });
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-12">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Beställ nu</h1>
            <p className="text-xl text-foreground/70">
              Fyll i formuläret nedan för att komma igång med din beställning
            </p>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="bg-accent/10 border border-accent rounded-lg p-6 text-center">
              <p className="text-accent font-semibold">
                Tack för din beställning! Vi kontaktar dig inom 24 timmar.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Namn *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                placeholder="Ditt namn"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                E-post *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                placeholder="din.email@exempel.se"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Telefon
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                placeholder="+46 (0)70 123 45 67"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Välj tjänst *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
              >
                <option value="">-- Välj en tjänst --</option>
                <optgroup label="Jobb & Karriär">
                  <option value="cv-skrivning">CV-skrivning</option>
                  <option value="cv-omskrivning">Omskrivning av CV</option>
                  <option value="personligt-brev">Personligt brev</option>
                  <option value="linkedin-optimering">LinkedIn-optimering</option>
                  <option value="linkedin-banner">LinkedIn-banner (design)</option>
                </optgroup>
                <optgroup label="Texter & Copywriting">
                  <option value="textforbattring">Textförbättring</option>
                  <option value="korrekturlasning">Korrekturläsning</option>
                  <option value="seo-texter">SEO-texter</option>
                  <option value="produktbeskrivning">Produktbeskrivningar</option>
                </optgroup>
                <optgroup label="Design & Presentation">
                  <option value="presentation">PowerPoint/Canva-presentation</option>
                  <option value="pdf-design">PDF-design</option>
                  <option value="visitkort">Digitalt visitkort</option>
                </optgroup>
                <optgroup label="AI-genererat innehål">
                  <option value="ai-profilbild">AI-profilbild</option>
                  <option value="ai-portratt">AI-porträtt</option>
                  <option value="ai-illustrationer">AI-illustrationer</option>
                </optgroup>
                <optgroup label="Dokument & Filhantering">
                  <option value="pdf-to-word">PDF → Word</option>
                  <option value="word-to-pdf">Word → PDF</option>
                  <option value="dokumentformatering">Dokumentformatering</option>
                </optgroup>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Beskriv dina behov *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Berätta mer om dina specifika behov och eventuella särskilda önskemål..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-background font-semibold rounded hover:opacity-90 transition-opacity"
            >
              Skicka beställning
            </button>

            <p className="text-sm text-foreground/60 text-center">
              Vi svarar på alla beställningar inom 24 timmar på vardagar.
            </p>
          </form>

          {/* Info Cards */}
          <div className="border-t border-border pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-secondary border border-border p-6 rounded text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-semibold mb-2">Snabb leverans</h3>
              <p className="text-sm text-foreground/70">
                De flesta tjänster levereras inom 24-48 timmar
              </p>
            </div>
            <div className="bg-secondary border border-border p-6 rounded text-center">
              <div className="text-3xl mb-3">✓</div>
              <h3 className="font-semibold mb-2">Högkvalitativ</h3>
              <p className="text-sm text-foreground/70">
                Vi garanterar premium-kvalitet på alla tjänster
              </p>
            </div>
            <div className="bg-secondary border border-border p-6 rounded text-center">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="font-semibold mb-2">Prisvärd</h3>
              <p className="text-sm text-foreground/70">
                Konkurrenskraftiga priser utan dolda avgifter
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
