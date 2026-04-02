import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function DesignPresentation() {
  const services = [
    { title: "PowerPoint/Canva-presentationer", price: "799 kr", href: "/services/powerpoint" },
    { title: "Företagspresentationer", price: "899 kr", href: "/services/foretagspresentationer" },
    { title: "Skolpresentationer", price: "699 kr", href: "/services/skolpresentationer" },
    { title: "Presentation-fix", price: "399 kr", href: "/services/presentation-fix" },
    { title: "PDF-design", price: "299-699 kr", href: "/services/pdf-design" },
    { title: "Visitkort (digital design)", price: "199 kr", href: "/services/visitkort" },
    { title: "Digitala mallar", price: "399 kr", href: "/services/digitala-mallar" },
  ];

  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Tjänstekategori
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              Design & <em className="text-pine not-italic font-serif">Presentation</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Vi skapar moderna, professionella presentationer och designmallar som imponerar. Från PowerPoint till PDF-design, vi gör det bästa för ditt behov.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {services.map((service, idx) => (
              <Link
                key={idx}
                to={service.href}
                className="group bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] p-6 hover:shadow-lg hover:border-pine transition-all duration-300"
              >
                <h3 className="font-serif font-light text-char text-lg mb-3 group-hover:text-pine transition-colors">
                  {service.title}
                </h3>
                <div className="flex justify-between items-center pt-4 border-t border-[rgba(26,58,46,0.11)]">
                  <span className="text-[13px] font-light text-stone">Från</span>
                  <span className="font-serif font-light text-[22px] text-pine">
                    {service.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-mist/20 border border-mist rounded-[18px] p-12 text-center">
            <h2 className="font-serif font-light text-char text-[32px] mb-4">
              Behöver du professionell design?
            </h2>
            <p className="text-[15px] font-light text-char mb-8">
              Vi skapar presentationer och designmallar som imponerar
            </p>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-7 py-3.25 bg-pine text-cream rounded-full text-[14px] font-medium hover:opacity-90 transition-opacity"
            >
              Beställ nu →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
