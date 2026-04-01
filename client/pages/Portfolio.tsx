import Layout from "@/components/Layout";

export default function Portfolio() {
  const portfolioItems = [
    {
      title: "CV-projekt",
      category: "Jobb & Karriär",
      description: "Professionellt och modernt CV för högre position",
      icon: "📋",
    },
    {
      title: "LinkedIn-profil optimering",
      category: "Jobb & Karriär",
      description: "Kompletta LinkedIn-profil med tydlig positionering",
      icon: "📱",
    },
    {
      title: "Företagstexte",
      category: "Copywriting",
      description: "Engagerande texte för företagshemsida",
      icon: "✍️",
    },
    {
      title: "Moderna presentationer",
      category: "Design",
      description: "Visuellt imponerande presentationer för affärsrapport",
      icon: "🎨",
    },
    {
      title: "AI-genererade porträtt",
      category: "AI-innehål",
      description: "Professionella AI-porträtt för sociala medier",
      icon: "🤖",
    },
    {
      title: "Produktbeskrivning",
      category: "Copywriting",
      description: "SEO-optimerad produktbeskrivning för e-handel",
      icon: "📦",
    },
    {
      title: "E-postmallar",
      category: "Copywriting",
      description: "Professionella e-postmallar för företag",
      icon: "📧",
    },
    {
      title: "PDF-design",
      category: "Design",
      description: "Modernt och professionellt PDF-dokument",
      icon: "📄",
    },
    {
      title: "AI-illustrationer",
      category: "AI-innehål",
      description: "Unika AI-genererade illustrationer",
      icon: "🎭",
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Exempel på tidigare arbete</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Se vad vi har skapat för våra kunder
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-secondary border border-border rounded-lg overflow-hidden group hover:border-accent transition-colors"
              >
                <div className="bg-muted h-48 flex items-center justify-center text-6xl group-hover:bg-muted/80 transition-colors">
                  {item.icon}
                </div>
                <div className="p-6">
                  <p className="text-sm text-accent font-medium mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-foreground/60 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
