import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function CVSkrivning() {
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
              CV-<em className="text-pine not-italic font-serif">skrivning</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Ett professionellt, modernt CV som framhäver dina starkaste sidor och ökar dina chanser att få ett intervjutillfälle.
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
                    "Professionell CV-layout enligt moderna standarder",
                    "Optimering av innehål för att framhäva dina starkaste sidor",
                    "Inkludering av nyckelord för ATS-system (Applicant Tracking System)",
                    "CV levererat som både PDF och Word-dokument",
                    "En omarbetning/revidering ingår",
                    "Snabb leverans inom 2-3 arbetsdagar",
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
                    { title: "Ökade chanser att få intervju", desc: "Ett välskrivet CV kan öka dina chanser att få ett intervjutillfälle med upp till 40%." },
                    { title: "ATS-optimerat", desc: "Vi formaterar och optimerar ditt CV för att passa automatiska urvalssystem som många företag använder." },
                    { title: "Professionell framställning", desc: "Ett modernt, professionellt CV gör ett starkt intryck och visar att du är seriös om jobbsökningen." },
                    { title: "Sparar tid", desc: "Fokusera på att söka jobb medan vi skapar ett CV som säljer dig på bästa sätt." },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6 hover:border-pine transition-colors">
                      <h3 className="font-serif font-light text-char text-lg mb-2">{item.title}</h3>
                      <p className="text-[14px] font-light text-stone">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="border-t border-[rgba(26,58,46,0.11)] pt-12">
                <h2 className="font-serif font-light text-char text-[32px] mb-8">Vår process</h2>
                <div className="space-y-6">
                  {[
                    { num: "1", title: "Du skickar din information", desc: "Skicka ditt befintliga CV, arbetserfarenhet och andra relevanta detaljer." },
                    { num: "2", title: "Vi skapar ditt CV", desc: "Vi skriver om och formaterar ditt CV enligt moderna standarder med fokus på dina starkaste sidor." },
                    { num: "3", title: "Du får ditt CV", desc: "Du mottar ditt CV i båda formaten (PDF och Word) och kan enkelt göra ändringar i Word-versionen." },
                    { num: "4", title: "Revision (om behövligt)", desc: "En gång omarbetning ingår. Behöver du mer ändringar kan vi diskutera det." },
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex-shrink-0 w-10 h-10 bg-pine text-cream rounded-full flex items-center justify-center font-serif font-light text-lg">
                        {step.num}
                      </div>
                      <div>
                        <h3 className="font-serif font-light text-char text-lg mb-1">{step.title}</h3>
                        <p className="text-[14px] font-light text-stone">{step.desc}</p>
                      </div>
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
                <div className="font-serif font-light text-[48px] text-pine leading-none mb-8">499 kr</div>

                <Link
                  to="/order?service=cv-skrivning"
                  className="w-full block text-center px-6 py-3.25 bg-pine text-cream font-medium rounded-full hover:opacity-90 transition-opacity text-[14px] mb-6"
                >
                  Beställ nu
                </Link>

                <div className="text-[13px] font-light text-stone space-y-2 border-t border-[rgba(26,58,46,0.11)] pt-6">
                  <p>✓ Snabb leverans (2-3 dagar)</p>
                  <p>✓ PDF + Word format</p>
                  <p>✓ En omarbetning ingår</p>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[14px] p-6">
                <h3 className="font-serif font-light text-char text-lg mb-4">Vanliga frågor</h3>
                <div className="space-y-4 text-[13px]">
                  {[
                    { q: "Hur lång tid tar det?", a: "Normalt 2-3 arbetsdagar från beställning." },
                    { q: "Kan jag få ändringar?", a: "Ja, en omarbetning ingår i tjänsten." },
                    { q: "Vilka format får jag?", a: "Både PDF och Word-dokument." },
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
                    to="/services/personligt-brev"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → Personligt brev
                  </Link>
                  <Link
                    to="/services/linkedin-optimering"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → LinkedIn-optimering
                  </Link>
                  <Link
                    to="/services/cv-omskrivning"
                    className="block text-pine hover:text-pinemid transition-colors font-light"
                  >
                    → Omskrivning av CV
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
