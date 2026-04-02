import { useState } from "react";
import Layout from "@/components/Layout";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Kontakt
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              Vi är här för <em className="text-pine not-italic font-serif">dig</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl mx-auto">
              Kontakta oss med dina frågor och vi svarar snart
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted && (
                <div className="mb-6 bg-mist/30 border border-mist rounded-[14px] p-6 text-center">
                  <p className="text-[15px] font-light text-char">
                    Tack för ditt meddelande! Vi svarar snart.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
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

                {/* Subject */}
                <div>
                  <label className="block text-[13px] font-medium text-char mb-3">
                    Ämne *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors font-light"
                    placeholder="Vad gäller meddelandet?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[13px] font-medium text-char mb-3">
                    Meddelande *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-cream border border-[rgba(26,58,46,0.11)] rounded-[10px] text-char focus:outline-none focus:border-pine transition-colors resize-none font-light"
                    placeholder="Skriv ditt meddelande här..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3.25 bg-pine text-cream font-medium rounded-full hover:opacity-90 transition-opacity text-[14px]"
                >
                  Skicka meddelande
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Email */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                <div className="text-[20px] font-serif font-light text-pine mb-3">✉</div>
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-2">
                  E-post
                </p>
                <a
                  href="mailto:info@vebservice.se"
                  className="text-pine hover:text-pinemid transition-colors break-all font-light text-[14px]"
                >
                  info@vebservice.se
                </a>
              </div>

              {/* Phone */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                <div className="text-[20px] font-serif font-light text-pine mb-3">◆</div>
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-2">
                  Telefon
                </p>
                <a
                  href="tel:+46701234567"
                  className="text-pine hover:text-pinemid transition-colors font-light text-[14px] block mb-2"
                >
                  +46 (0)70 123 45 67
                </a>
                <p className="text-[12px] font-light text-stone">
                  Vardagar 09:00 - 17:00
                </p>
              </div>

              {/* Social Media */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                <div className="text-[20px] font-serif font-light text-pine mb-3">★</div>
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-3">
                  Sociala medier
                </p>
                <div className="space-y-2">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-pine hover:text-pinemid transition-colors text-[13px] font-light"
                  >
                    Instagram →
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-pine hover:text-pinemid transition-colors text-[13px] font-light"
                  >
                    LinkedIn →
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                <div className="text-[20px] font-serif font-light text-pine mb-3">→</div>
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-3">
                  Öppettider
                </p>
                <div className="space-y-1.5 text-[13px] font-light text-char">
                  <p>
                    <span className="font-medium">Mån-Fre:</span> 09:00 - 17:00
                  </p>
                  <p>
                    <span className="font-medium">Lör-Sön:</span> Stängt
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
