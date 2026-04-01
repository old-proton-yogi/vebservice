import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "@/components/Layout";

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Tack för din beställning! Vi kontaktar dig snart.");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  const serviceCategories = [
    {
      title: "Jobb & Karriär",
      description: "CV-skrivning, LinkedIn-optimering och karriärcoaching",
      href: "/services/jobb-karriar",
      icon: "📋",
      number: "01",
    },
    {
      title: "Texter & Copywriting",
      description: "Professionell textskrivning och innehållsskapande",
      href: "/services/texter-copywriting",
      icon: "✍️",
      number: "02",
    },
    {
      title: "Design & Presentation",
      description: "Moderna presentationer och digitala mallar",
      href: "/services/design-presentation",
      icon: "🎨",
      number: "03",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-screen pt-24 pb-20 px-12 flex items-center">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-mist text-pinemid text-[11px] font-medium letter-spacing tracking-wider uppercase px-3.5 py-1.5 rounded-full mb-7">
              <span className="w-1.5 h-1.5 bg-sage rounded-full"></span>
              Välkommen till VEBSERVICE
            </div>

            {/* Headline */}
            <h1 className="font-serif font-light text-char leading-tight mb-6">
              Professionella digitala <em className="text-pine not-italic font-serif">tjänster</em> för framgång
            </h1>

            {/* Subtitle */}
            <p className="text-[17px] font-light text-char leading-relaxed mb-10 max-w-md">
              Vi erbjuder premium-kvalité inom CV-skrivning, innehållsskapande, design och mycket mer. Din framgång är vår prioritet.
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-3.5 flex-wrap mb-12">
              <Link
                to="/order"
                className="inline-flex items-center gap-2 px-7 py-3.25 bg-pine text-cream rounded-full text-[14px] font-medium hover:opacity-90 transition-all duration-200"
              >
                Börja nu →
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-pine font-medium text-[14px] border-b-[1.5px] border-mist pb-0.5 hover:gap-3 transition-all duration-200"
              >
                Se alla tjänster →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-[rgba(26,58,46,0.11)]">
              <div>
                <div className="font-serif font-light text-[34px] text-pine leading-tight mb-1">500+</div>
                <div className="text-[11px] text-stone font-medium letter-spacing uppercase">Nöjda kunder</div>
              </div>
              <div>
                <div className="font-serif font-light text-[34px] text-pine leading-tight mb-1">1000+</div>
                <div className="text-[11px] text-stone font-medium letter-spacing uppercase">Projekt</div>
              </div>
              <div>
                <div className="font-serif font-light text-[34px] text-pine leading-tight mb-1">99%</div>
                <div className="text-[11px] text-stone font-medium letter-spacing uppercase">Nöjdhet</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-[520px] hidden lg:block">
            {/* Main Card */}
            <div className="absolute top-0 right-0 w-[87%] h-full bg-pine rounded-[22px] overflow-hidden flex flex-col justify-end p-[34px] shadow-lg">
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-sage/28 via-transparent to-gold/18 opacity-30"></div>
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,var(--cream)_1px,transparent_0)] bg-[length:26px_26px]"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="inline-block bg-white/13 text-mist text-[10px] font-medium letter-spacing uppercase px-3 py-1.25 rounded-full mb-3.25">
                  Premium tjänster
                </div>
                <div className="font-serif font-light text-[23px] italic text-cream leading-[1.45] mb-5">
                  "Vi hjälper dig att lyckas med dina professionella mål"
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex">
                    <div className="w-8 h-8 rounded-full border-2 border-pine bg-sage text-pine font-semibold text-[10px] flex items-center justify-center -ml-0">A</div>
                    <div className="w-8 h-8 rounded-full border-2 border-pine bg-sage text-pine font-semibold text-[10px] flex items-center justify-center -ml-2">B</div>
                    <div className="w-8 h-8 rounded-full border-2 border-pine bg-sage text-pine font-semibold text-[10px] flex items-center justify-center -ml-2">C</div>
                  </div>
                  <div className="text-[11px] text-white/65">
                    <strong className="block text-cream text-[13px]">VEBSERVICE Team</strong>
                    <span>Premium experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute top-7 -left-8 bg-warm rounded-[14px] shadow-lg p-[19px] min-w-[165px] animate-pulse">
              <div className="text-[10px] font-medium letter-spacing uppercase text-stone mb-1.5">Tjänster</div>
              <div className="font-serif font-light text-[27px] text-pine mb-2">50+</div>
              <div className="flex gap-0.75">
                <span className="h-0.75 rounded-sm flex-1 bg-mist"></span>
                <span className="h-0.75 rounded-sm flex-1 bg-pine"></span>
                <span className="h-0.75 rounded-sm flex-1 bg-mist"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-12 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">Tjänstekategorier</div>
            <h2 className="font-serif font-light text-char text-[48px] mb-4">Vi erbjuder många <em className="text-pine not-italic font-serif">tjänster</em></h2>
            <p className="text-[15px] font-light text-char leading-relaxed max-w-2xl">
              Från CV-skrivning till presentationer och AI-innehål - vi har lösningar för alla dina behov
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {serviceCategories.map((service, idx) => (
              <Link
                key={idx}
                to={service.href}
                className="group bg-warm border border-[rgba(26,58,46,0.11)] rounded-[18px] p-[30px] hover:shadow-lg hover:border-pine transition-all duration-300 cursor-pointer relative overflow-hidden"
              >
                {/* Card Number */}
                <div className="absolute top-4.5 right-5.5 font-serif font-light text-[68px] text-mist opacity-32 leading-none letter-spacing-tight">
                  {service.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 bg-mist rounded-[12px] flex items-center justify-center mb-6 text-2xl">
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="font-serif font-light text-char text-[22px] leading-[1.2] mb-2.75 letter-spacing-sm">
                  {service.title}
                </h3>
                <p className="text-[13px] font-light text-char leading-relaxed mb-5.5">
                  {service.description}
                </p>

                {/* Link */}
                <button className="inline-flex items-center gap-1.75 text-[12px] font-medium text-pine border-b border-mist pb-0.5 hover:gap-3 transition-all">
                  Läs mer →
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">Om oss</div>
              <h2 className="font-serif font-light text-char text-[48px] mb-6 leading-tight">
                Vi kombinerar <em className="text-pine not-italic">kompetens</em> med teknologi
              </h2>
              <p className="text-[15px] font-light text-char leading-relaxed mb-6 max-w-md">
                VEBSERVICE är ett svenskt digitalt tjänsteföretag dedikerat till att leverera premium-kvalité. Vi hjälper individer och företag att nå sina professionella mål med effektivitet och excellens.
              </p>
              <p className="text-[15px] font-light text-stone leading-relaxed mb-8 max-w-md">
                Alla våra tjänster utförs med noggrannhet och dedikation. Vi är här för att säkerställa att du får exakt det du behöver.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-pine font-medium text-[14px] border-b-[1.5px] border-mist pb-0.5 hover:gap-3 transition-all duration-200"
              >
                Läs mer om VEBSERVICE →
              </Link>
            </div>

            {/* Values Grid */}
            <div className="space-y-4">
              {[
                { title: "Kvalitet", desc: "Alltid bästa möjliga resultat" },
                { title: "Snabbhet", desc: "Snabb leverans utan kompromiss" },
                { title: "Ärlighet", desc: "Transparenta priser och tydlig kommunikation" },
                { title: "Fokus", desc: "Vi lyssnar och anpassar våra tjänster" },
              ].map((value, idx) => (
                <div
                  key={idx}
                  className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-lg p-6 hover:border-pine transition-colors"
                >
                  <h3 className="font-serif font-light text-char text-lg mb-1">
                    {value.title}
                  </h3>
                  <p className="text-[13px] font-light text-stone">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-20 px-12 bg-pine text-cream">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif font-light text-[48px] mb-8 leading-tight">
            Redo att börja?
          </h2>
          <p className="text-[17px] font-light leading-relaxed mb-8">
            Välj den tjänst som passar dina behov och skicka en beställning. Vi svarar på alla förfrågningar inom 24 timmar.
          </p>
          <Link
            to="/order"
            className="inline-flex items-center gap-2 px-7 py-3.25 bg-cream text-pine rounded-full text-[14px] font-medium hover:opacity-90 transition-all duration-200"
          >
            Skicka beställning →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
