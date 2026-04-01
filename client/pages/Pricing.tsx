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
    {
      category: "Dokument & Filhantering",
      items: [
        { name: "PDF → Word konvertering", price: "99-299 kr" },
        { name: "Word → PDF konvertering", price: "99-199 kr" },
        { name: "Dokumentformatering", price: "99-299 kr" },
        { name: "Dokumentrensning", price: "99-199 kr" },
      ],
    },
    {
      category: "Småföretagstjänster",
      items: [
        { name: "Sociala medier-paket (10 inlägg)", price: "499 kr" },
        { name: "Produktbeskrivningar för e-handel", price: "399 kr" },
        { name: "Företagsprofil (PDF)", price: "299 kr" },
        { name: "Enkla hemsidor", price: "1499 kr" },
      ],
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Prislista</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Transparenta priser för alla våra tjänster
            </p>
          </div>

          {/* Price Tables */}
          <div className="space-y-12">
            {pricingTiers.map((tier, tierIdx) => (
              <div key={tierIdx}>
                <h2 className="text-2xl font-bold mb-6">{tier.category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tier.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="bg-secondary border border-border p-4 rounded flex justify-between items-center hover:border-accent transition-colors"
                    >
                      <span className="text-foreground/80">{item.name}</span>
                      <span className="text-accent font-bold text-lg">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="bg-secondary border border-border rounded-lg p-8 text-center">
            <p className="text-foreground/70">
              Alla priser är exklusive moms. Express-tjänster tillkommer +100 kr. Kontakta oss för anpassade paket och volymdiskonter.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
