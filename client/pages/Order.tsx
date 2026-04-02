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
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Beställning
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              Starta din <em className="text-pine not-italic font-serif">beställning</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed">
              Fyll i formuläret för att komma igång. Vi kontaktar dig snart.
            </p>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="bg-mist/30 border border-mist rounded-[14px] p-6 text-center mb-8">
              <p className="text-[15px] font-light text-char">
                Tack för din beställning! Vi kontaktar dig inom 24 timmar.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-12">
            {/* Name */}
            <div>
              <label className="block text-[13px] font-medium text-char mb-3">
                Namn *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors font-light"
                placeholder="Ditt namn"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[13px] font-medium text-char mb-3">
                E-post *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors font-light"
                placeholder="din.email@exempel.se"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[13px] font-medium text-char mb-3">
                Telefon
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors font-light"
                placeholder="+46 (0)70 123 45 67"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-[13px] font-medium text-char mb-3">
                Välj tjänst *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors font-light"
              >
                <option value="">-- Välj en tjänst --</option>
                <optgroup label="Jobb & Karriär">
                  <option value="cv-skrivning">CV-skrivning</option>
                  <option value="linkedin-optimering">LinkedIn-optimering</option>
                  <option value="personligt-brev">Personligt brev</option>
                </optgroup>
                <optgroup label="Texter & Copywriting">
                  <option value="textforbattring">Textförbättring</option>
                  <option value="seo-texter">SEO-texter</option>
                </optgroup>
                <optgroup label="Design & Presentation">
                  <option value="presentation">Presentation</option>
                  <option value="pdf-design">PDF-design</option>
                </optgroup>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[13px] font-medium text-char mb-3">
                Beskriv dina behov *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors resize-none font-light"
                placeholder="Berätta mer om dina specifika behov..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-3.25 bg-pine text-cream font-medium rounded-full hover:opacity-90 transition-opacity text-[14px]"
            >
              Skicka beställning
            </button>

            <p className="text-[13px] font-light text-stone text-center">
              Vi svarar på alla beställningar inom 24 timmar på vardagar.
            </p>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { symbol: "→", title: "Snabb leverans", desc: "24-48 timmar" },
              { symbol: "✓", title: "Premium kvalitet", desc: "Garanterad excellens" },
              { symbol: "◆", title: "Prisvärd", desc: "Inga dolda avgifter" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 text-center hover:border-pine transition-colors"
              >
                <div className="text-3xl font-serif font-light text-pine mb-3">{item.symbol}</div>
                <h3 className="font-serif font-light text-char text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-[13px] font-light text-stone">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
