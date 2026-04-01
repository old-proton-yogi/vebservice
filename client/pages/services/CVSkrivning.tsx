import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function CVSkrivning() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">CV-skrivning</h1>
            <p className="text-xl text-foreground/70">
              Ett professionellt, modernt CV som framhäver dina starkaste sidor och ökar dina chanser att få ett intervjutillfälle.
            </p>
            <div className="text-4xl font-bold text-accent">499 kr</div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* What's Included */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Vad som ingår</h2>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Professionell CV-layout enligt moderna standarder</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Optimering av innehåll för att framhäva dina starkaste sidor</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Inkludering av nyckelord för ATS-system (Applicant Tracking System)</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>CV levererat som både PDF och Word-dokument</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>En omarbetning/revidering ingår</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Snabb leverans inom 2-3 arbetsdagar</span>
                  </li>
                </ul>
              </div>

              {/* Benefits */}
              <div className="border-t border-border pt-12">
                <h2 className="text-3xl font-bold mb-6">Fördelar</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Ökade chanser att få intervju</h3>
                    <p className="text-foreground/70">
                      Ett välskrivet CV kan öka dina chanser att få ett intervjutillfälle med upp till 40%.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">ATS-optimerat</h3>
                    <p className="text-foreground/70">
                      Vi formaterar och optimerar ditt CV för att passa automatiska urvalssystem som många företag använder.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Professionell framställning</h3>
                    <p className="text-foreground/70">
                      Ett modernt, professionellt CV gör ett starkt intryck och visar att du är seriös om jobbsökningen.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Sparar tid</h3>
                    <p className="text-foreground/70">
                      Fokusera på att söka jobb medan vi skapar ett CV som säljer dig på bästa sätt.
                    </p>
                  </div>
                </div>
              </div>

              {/* Process */}
              <div className="border-t border-border pt-12">
                <h2 className="text-3xl font-bold mb-6">Vår process</h2>
                <div className="space-y-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent text-background rounded-full flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Du skickar din information</h3>
                      <p className="text-foreground/70">
                        Skicka ditt befintliga CV, arbetserfarenhet och andra relevanta detaljer.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent text-background rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Vi skapar ditt CV</h3>
                      <p className="text-foreground/70">
                        Vi skriver om och formaterar ditt CV enligt moderna standarder med fokus på dina starkaste sidor.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent text-background rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Du får ditt CV</h3>
                      <p className="text-foreground/70">
                        Du mottar ditt CV i båda formaten (PDF och Word) och kan enkelt göra ändringar i Word-versionen.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent text-background rounded-full flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Revision (om behövligt)</h3>
                      <p className="text-foreground/70">
                        En gång omarbetning ingår. Behöver du mer ändringar kan vi diskutera det.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-secondary border border-border rounded-lg p-8 sticky top-24">
                <div className="space-y-6">
                  <div>
                    <p className="text-foreground/60 text-sm mb-2">Pris</p>
                    <div className="text-4xl font-bold text-accent">499 kr</div>
                  </div>

                  <button className="w-full px-6 py-3 bg-accent text-background font-semibold rounded hover:opacity-90 transition-opacity">
                    <Link to="/order?service=cv-skrivning" className="block">
                      Beställ nu
                    </Link>
                  </button>

                  <div className="text-sm text-foreground/60 space-y-2">
                    <p>✓ Snabb leverans (2-3 dagar)</p>
                    <p>✓ PDF + Word format</p>
                    <p>✓ En omarbetning ingår</p>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-secondary border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Vanliga frågor</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium mb-1">Hur lång tid tar det?</p>
                    <p className="text-foreground/60">Normalt 2-3 arbetsdagar från beställning.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Kan jag få ändringar?</p>
                    <p className="text-foreground/60">Ja, en omarbetning ingår i tjänsten.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Vilka format får jag?</p>
                    <p className="text-foreground/60">Både PDF och Word-dokument.</p>
                  </div>
                </div>
              </div>

              {/* Related Services */}
              <div className="bg-secondary border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Relaterade tjänster</h3>
                <div className="space-y-3 text-sm">
                  <Link
                    to="/services/personligt-brev"
                    className="block text-accent hover:underline"
                  >
                    → Personligt brev
                  </Link>
                  <Link
                    to="/services/linkedin-optimering"
                    className="block text-accent hover:underline"
                  >
                    → LinkedIn-optimering
                  </Link>
                  <Link
                    to="/services/cv-omskrivning"
                    className="block text-accent hover:underline"
                  >
                    → Omskrivning av CV
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
