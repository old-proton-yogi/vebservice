import Layout from "@/components/Layout";

export default function Pricing() {
  const pricingTiers = [
    {
      category: "Jobb & Karriär",
      items: [
        { name: "CV-skrivning", price: "499 kr" },
        { name: "Personligt brev", price: "399 kr" },
        { name: "LinkedIn-optimering", price: "699 kr" },
        { name: "CV + Personligt brev", price: "799 kr" },
        { name: "CV + LinkedIn", price: "999 kr" },
        { name: "CV + LinkedIn + Personligt brev", price: "1299 kr" },
      ],
    },
    {
      category: "Texter & Copywriting",
      items: [
        { name: "Textförbättring", price: "299-799 kr" },
        { name: "Korrekturläsning", price: "199-599 kr" },
        { name: "SEO-texter", price: "399-999 kr" },
        { name: "Produktbeskrivningar (10-pack)", price: "499 kr" },
        { name: "Sociala medier-texter (10-pack)", price: "399 kr" },
      ],
    },
    {
      category: "Design & Presentation",
      items: [
        { name: "Presentationer", price: "799 kr" },
        { name: "PDF-design", price: "299-699 kr" },
        { name: "Visitkort (digital)", price: "199 kr" },
        { name: "PowerPoint-presentation", price: "599 kr" },
      ],
    },
    {
      category: "AI-genererat innehål",
      items: [
        { name: "AI-profilbilder", price: "199-399 kr" },
        { name: "AI-porträtt", price: "299-499 kr" },
        { name: "AI-produktbilder", price: "199-599 kr" },
        { name: "AI-illustrationer", price: "199-399 kr" },
      ],
    },
  ];

  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Prislista
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6 max-w-4xl mx-auto">
              Transparenta priser för <em className="text-pine not-italic font-serif">all</em> tjänster
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl mx-auto">
              Alla priser är exklusive moms. Express-tjänster tillkommer +100 kr.
            </p>
          </div>

          {/* Pricing Tables */}
          <div className="space-y-16">
            {pricingTiers.map((tier, tierIdx) => (
              <div key={tierIdx}>
                <h2 className="font-serif font-light text-char text-[28px] mb-6">
                  {tier.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tier.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors flex justify-between items-center"
                    >
                      <span className="text-[14px] font-light text-char">
                        {item.name}
                      </span>
                      <span className="font-serif font-light text-[22px] text-pine">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Info Note */}
          <div className="mt-16 bg-mist/30 border border-mist rounded-[18px] p-8 text-center">
            <p className="text-[15px] font-light text-char">
              Kontakta oss för anpassade paket och volymdiskonter. Vi är flexibla och kan ofta hitta en lösning som passar dina behov.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
