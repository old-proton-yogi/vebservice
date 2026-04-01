import Layout from "@/components/Layout";

export default function Portfolio() {
  const portfolioItems = [
    { title: "CV-projekt", category: "Jobb & Karriär", icon: "📋" },
    { title: "LinkedIn-profil", category: "Jobb & Karriär", icon: "📱" },
    { title: "Företagstexter", category: "Copywriting", icon: "✍️" },
    { title: "Presentationer", category: "Design", icon: "🎨" },
    { title: "AI-porträtt", category: "AI-innehål", icon: "🤖" },
    { title: "Produktbeskrivning", category: "Copywriting", icon: "📦" },
  ];

  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16 text-center">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Portfolio
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              Exempel på tidigare <em className="text-pine not-italic font-serif">arbete</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl mx-auto">
              Se vad vi har skapat för våra nöjda kunder
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioItems.map((item, idx) => (
              <div
                key={idx}
                className="group bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] overflow-hidden hover:shadow-lg hover:border-pine transition-all duration-300 cursor-pointer"
              >
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-mist/40 to-sage/30 h-48 flex items-center justify-center text-5xl group-hover:from-mist/60 group-hover:to-sage/50 transition-colors">
                  {item.icon}
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-2">
                    {item.category}
                  </p>
                  <h3 className="font-serif font-light text-char text-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
