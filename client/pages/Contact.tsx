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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Kontakt</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Vi är här för att svara på dina frågor
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted && (
                <div className="mb-6 bg-accent/10 border border-accent rounded-lg p-6 text-center">
                  <p className="text-accent font-semibold">
                    Tack för ditt meddelande! Vi svarar snart.
                  </p>
                </div>
              )}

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

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Ämne *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors"
                    placeholder="Vad gäller meddelandet?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Meddelande *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-secondary border border-border rounded focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Skriv ditt meddelande här..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-background font-semibold rounded hover:opacity-90 transition-opacity"
                >
                  Skicka meddelande
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Email */}
              <div className="bg-secondary border border-border p-6 rounded">
                <h3 className="text-lg font-semibold mb-4">E-post</h3>
                <a
                  href="mailto:info@vebservice.se"
                  className="text-accent hover:underline break-all"
                >
                  info@vebservice.se
                </a>
              </div>

              {/* Phone */}
              <div className="bg-secondary border border-border p-6 rounded">
                <h3 className="text-lg font-semibold mb-4">Telefon</h3>
                <a
                  href="tel:+46701234567"
                  className="text-accent hover:underline"
                >
                  +46 (0)70 123 45 67
                </a>
                <p className="text-sm text-foreground/60 mt-3">
                  Vardagar 09:00 - 17:00
                </p>
              </div>

              {/* Social Media */}
              <div className="bg-secondary border border-border p-6 rounded">
                <h3 className="text-lg font-semibold mb-4">Sociala medier</h3>
                <div className="space-y-3">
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

              {/* Hours */}
              <div className="bg-secondary border border-border p-6 rounded">
                <h3 className="text-lg font-semibold mb-4">Öppettider</h3>
                <div className="space-y-2 text-sm">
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
      </div>
    </Layout>
  );
}
