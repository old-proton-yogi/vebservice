import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function Services() {
  const categories = [
    {
      id: "jobb-karriar",
      title: "Jobb & Karriär",
      description: "CV-skrivning, LinkedIn-optimering och karriärcoaching",
      icon: "📋",
      href: "/services/jobb-karriar",
    },
    {
      id: "texter-copywriting",
      title: "Texter & Copywriting",
      description: "Professionell textskrivning och innehållsskapande",
      icon: "✍️",
      href: "/services/texter-copywriting",
    },
    {
      id: "design",
      title: "Design & Presentation",
      description: "Moderna presentationer och designmallar",
      icon: "🎨",
      href: "/services/design-presentation",
    },
    {
      id: "ai-content",
      title: "AI-genererat innehål",
      description: "Högkvalitativa AI-bilder och illustrationer",
      icon: "🤖",
      href: "/services/ai-content",
    },
    {
      id: "dokument",
      title: "Dokument & Fil-tjänster",
      description: "Konvertering och formatering av dokument",
      icon: "📄",
      href: "/services/dokument",
    },
    {
      id: "smaforetag",
      title: "Småföretagstjänster",
      description: "Kompletta paket för små företag",
      icon: "🏢",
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
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.href}
                className="group bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] p-[30px] hover:shadow-lg hover:border-pine transition-all duration-300 relative overflow-hidden"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-mist rounded-[12px] flex items-center justify-center mb-6 text-2xl">
                  {category.icon}
                </div>

                {/* Content */}
                <h3 className="font-serif font-light text-char text-[22px] leading-[1.2] mb-2.75">
                  {category.title}
                </h3>
                <p className="text-[13px] font-light text-char leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Link */}
                <button className="inline-flex items-center gap-1.75 text-[12px] font-medium text-pine border-b border-mist pb-0.5 hover:gap-3 transition-all">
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
