import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function LinkedInOptimering() {
  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Tjänst
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              LinkedIn-<em className="text-pine not-italic font-serif">optimering</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Gör din LinkedIn-profil irresistibel för rekryterare och professionell kontakter. Vi optimerar hela din profil för maximalt genomslag.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* What's Included */}
              <div>
                <h2 className="font-serif font-light text-char text-[32px] mb-6">Vad som ingår</h2>
                <ul className="space-y-4">
                  {[
                    "Professionell profilbild-granskning och rekommendationer",
                    "Omskrivning av rubrik för bättre sökbarhet",
                    "Optimering av sammanfattning (About-sektion)",
                    "Förbättring av arbetshistorik och beskrivningar",
                    "Nyckelord-optimering för sökning",
                    "Rekommendationer om kompetenser och rekommendationer",
                    "LinkedIn-banner design (ingår)",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 text-[15px] font-light text-char">
                      <span className="text-pine font-serif text-xl">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="border-t border-[rgba(26,58,46,0.11)] pt-12">
                <h2 className="font-serif font-light text-char text-[32px] mb-6">Fördelar</h2>
                <div className="space-y-6">
                  {[
                    { title: "Öka din sökbarhet", desc: "Genom att optimera din profil med rätt nyckelord kommer rekryterare lätt hitta dig när de söker efter din expertis." },
                    { title: "Starkare första intryck", desc: "En väloptimerad profil gör ett professionellt intryck och visar att du tar din karriär på allvar." },
                    { title: "Fler jobbmöjligheter", desc: "En bättre profil leder till fler inbjudningar från rekryterare och möjligheter att nätverka." },
                    { title: "Starkare varumärke", desc: "Din LinkedIn-profil blir ditt personliga varumärke på webben och stärker din professionella närvaro." },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                      <h3 className="font-serif font-light text-char text-lg mb-2">{item.title}</h3>
                      <p className="text-[14px] font-light text-stone">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What We Analyze */}
              <div className="border-t border-[rgba(26,58,46,0.11)] pt-12">
                <h2 className="font-serif font-light text-char text-[32px] mb-6">Vad vi optimerar</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Profilfoto", desc: "Vi granskar ditt profilfoto och ger rekommendationer för en mer professionell look." },
                    { title: "Rubrik", desc: "Vi optimerar din rubrik för både människor och LinkedIn-algoritmen." },
                    { title: "Sammanfattning", desc: "Din About-sektion skrivs om för att vara engagerande och sökbar." },
                    { title: "Arbetshistorik", desc: "Vi förbättrar dina jobbeskrivningar för bättre impact." },
                    { title: "Kompetenser", desc: "Vi optimerar dina nyckelord för att synas i rätt sökningar." },
                    { title: "Banner-design", desc: "Vi designar en professionell LinkedIn-banner åt dig." },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                      <h3 className="font-serif font-light text-char text-lg mb-2">{item.title}</h3>
                      <p className="text-[13px] font-light text-stone">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] p-8 sticky top-32 hover:border-pine transition-colors">
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-3">Pris</p>
                <div className="font-serif font-light text-[48px] text-pine leading-none mb-8">699 kr</div>

                <Link
                  to="/order?service=linkedin-optimering"
                  className="w-full block text-center px-6 py-3.25 bg-pine text-cream font-medium rounded-full hover:opacity-90 transition-opacity text-[14px] mb-6"
                >
                  Beställ nu
                </Link>

                <div className="text-[13px] font-light text-stone space-y-2 border-t border-[rgba(26,58,46,0.11)] pt-6">
                  <p>✓ Fullständig profilanalys</p>
                  <p>✓ LinkedIn-banner ingår</p>
                  <p>✓ Snabb leverans (2-3 dagar)</p>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6">
                <h3 className="font-serif font-light text-char text-lg mb-4">Vanliga frågor</h3>
                <div className="space-y-4 text-[13px]">
                  {[
                    { q: "Behöver jag en befintlig profil?", a: "Ja, du behöver redan ha en LinkedIn-profil för att vi kan optimera den." },
                    { q: "Hur lång tid tar det?", a: "2-3 arbetsdagar från beställning." },
                    { q: "Får jag en rapport?", a: "Ja, vi ger rekommendationer och tips för vidare optimering." },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <p className="font-medium text-char mb-1">{item.q}</p>
                      <p className="font-light text-stone">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Services */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6">
                <h3 className="font-serif font-light text-char text-lg mb-4">Relaterade tjänster</h3>
                <div className="space-y-3 text-[13px]">
                  <Link
                    to="/services/cv-skrivning"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → CV-skrivning
                  </Link>
                  <Link
                    to="/services/linkedin-banner"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → LinkedIn-banner design
                  </Link>
                  <Link
                    to="/services/personligt-brev"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → Personligt brev
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
