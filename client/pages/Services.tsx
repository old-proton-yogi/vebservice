import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function Services() {
  const categories = [
    {
      id: "jobb-karriar",
      title: "Jobb & Karriär",
      description: "CV-skrivning, LinkedIn-optimering och karriärcoaching",
      number: "01",
      href: "/services/jobb-karriar",
    },
    {
      id: "texter-copywriting",
      title: "Texter & Copywriting",
      description: "Professionell textskrivning och innehållsskapande",
      number: "02",
      href: "/services/texter-copywriting",
    },
    {
      id: "design",
      title: "Design & Presentation",
      description: "Moderna presentationer och designmallar",
      number: "03",
      href: "/services/design-presentation",
    },
    {
      id: "ai-content",
      title: "AI-genererat innehål",
      description: "Högkvalitativa AI-bilder och illustrationer",
      number: "04",
      href: "/services/ai-content",
    },
    {
      id: "dokument",
      title: "Dokument & Fil-tjänster",
      description: "Konvertering och formatering av dokument",
      number: "05",
      href: "/services/dokument",
    },
    {
      id: "smaforetag",
      title: "Småföretagstjänster",
      description: "Kompletta paket för små företag",
      number: "06",
      href: "/services/smaforetag",
    },
  ];

  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Tjänster
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              Alla våra <em className="text-pine not-italic font-serif">tjänster</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Vi erbjuder ett brett utbud av professionella digitala tjänster för individer och företag
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {categories.map((category, idx) => (
              <Link
                key={category.id}
                to={category.href}
                className={`group rounded-[18px] p-[30px] hover:shadow-lg transition-all duration-300 relative overflow-hidden ${
                  idx === 1
                    ? "bg-pine text-cream border border-pine"
                    : "bg-cream border border-[rgba(26,58,46,0.11)] hover:border-pine"
                }`}
              >
                {/* Card Number */}
                <div
                  className={`absolute top-4.5 right-5.5 font-serif font-light text-[68px] leading-none letter-spacing-tight opacity-32 ${
                    idx === 1 ? "text-white/20" : "text-mist"
                  }`}
                >
                  {category.number}
                </div>

                {/* Icon Box */}
                <div
                  className={`w-12 h-12 rounded-[12px] flex items-center justify-center mb-6 font-serif font-light text-xl ${
                    idx === 1 ? "bg-white/14 text-cream" : "bg-mist text-pine"
                  }`}
                >
                  {idx === 0
                    ? "◆"
                    : idx === 1
                      ? "★"
                      : idx === 2
                        ? "◈"
                        : idx === 3
                          ? "○"
                          : idx === 4
                            ? "□"
                            : "◊"}
                </div>

                {/* Content */}
                <h3
                  className={`font-serif font-light text-[22px] leading-[1.2] mb-2.75 ${
                    idx === 1 ? "text-cream" : "text-char"
                  }`}
                >
                  {category.title}
                </h3>
                <p
                  className={`text-[13px] font-light leading-relaxed mb-6 ${
                    idx === 1 ? "text-white/75" : "text-char"
                  }`}
                >
                  {category.description}
                </p>

                {/* Link */}
                <button
                  className={`inline-flex items-center gap-1.75 text-[12px] font-medium border-b pb-0.5 hover:gap-3 transition-all ${
                    idx === 1
                      ? "text-gold border-gold/50"
                      : "text-pine border-mist"
                  }`}
                >
                  Utforska →
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
