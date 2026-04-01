import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function LinkedInOptimering() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">LinkedIn-optimering</h1>
            <p className="text-xl text-foreground/70">
              Gör din LinkedIn-profil irresistibel för rekryterare och professionell kontakter. Vi optimerar hela din profil för maximalt genomslag.
            </p>
            <div className="text-4xl font-bold text-accent">699 kr</div>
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
                    <span>Professionell profilbild-granskning och rekommendationer</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Omskrivning av rubrik för bättre sökbarhet</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Optimering av sammanfattning (About-sektion)</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Förbättring av arbetshistorik och beskrivningar</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Nyckelord-optimering för sökning</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>Rekommendationer om kompetenser och rekommendationer</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-xl flex-shrink-0">✓</span>
                    <span>LinkedIn-banner design (ingår)</span>
                  </li>
                </ul>
              </div>

              {/* Benefits */}
              <div className="border-t border-border pt-12">
                <h2 className="text-3xl font-bold mb-6">Fördelar</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Öka din sökbarhet</h3>
                    <p className="text-foreground/70">
                      Genom att optimera din profil med rätt nyckelord kommer rekryterare lätt hitta dig när de söker efter din expertis.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Starkare första intryck</h3>
                    <p className="text-foreground/70">
                      En väloptimerad profil gör ett professionellt intryck och visar att du tar din karriär på allvar.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Fler jobbmöjligheter</h3>
                    <p className="text-foreground/70">
                      En bättre profil leder till fler inbjudningar från rekryterare och möjligheter att nätverka.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Starkare varumärke</h3>
                    <p className="text-foreground/70">
                      Din LinkedIn-profil blir ditt personliga varumärke på webben och stärker din professionella närvaro.
                    </p>
                  </div>
                </div>
              </div>

              {/* What We Analyze */}
              <div className="border-t border-border pt-12">
                <h2 className="text-3xl font-bold mb-6">Vad vi analyserar</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Profilfoto</h3>
                    <p className="text-foreground/70 text-sm">
                      Vi granskar ditt profilfoto och ger rekommendationer för en mer professionell look.
                    </p>
                  </div>
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Rubrik</h3>
                    <p className="text-foreground/70 text-sm">
                      Vi optimerar din rubrik för både människor och LinkedIn-algoritmen.
                    </p>
                  </div>
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Sammanfattning</h3>
                    <p className="text-foreground/70 text-sm">
                      Din About-sektion skrivs om för att vara engagerande och sökbar.
                    </p>
                  </div>
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Arbetshistorik</h3>
                    <p className="text-foreground/70 text-sm">
                      Vi förbättrar dina jobbeskrivningar för bättre impact.
                    </p>
                  </div>
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Kompetenser</h3>
                    <p className="text-foreground/70 text-sm">
                      Vi optimerar dina nyckelord för att synas i rätt sökningar.
                    </p>
                  </div>
                  <div className="bg-secondary border border-border p-6 rounded">
                    <h3 className="font-semibold mb-3">Banner-design</h3>
                    <p className="text-foreground/70 text-sm">
                      Vi designar en professionell LinkedIn-banner åt dig.
                    </p>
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
                    <div className="text-4xl font-bold text-accent">699 kr</div>
                  </div>

                  <button className="w-full px-6 py-3 bg-accent text-background font-semibold rounded hover:opacity-90 transition-opacity">
                    <Link to="/order?service=linkedin-optimering" className="block">
                      Beställ nu
                    </Link>
                  </button>

                  <div className="text-sm text-foreground/60 space-y-2">
                    <p>✓ Fullständig profilanalys</p>
                    <p>✓ LinkedIn-banner ingår</p>
                    <p>✓ Snabb leverans (2-3 dagar)</p>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-secondary border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Vanliga frågor</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium mb-1">Behöver jag en befintlig profil?</p>
                    <p className="text-foreground/60">Ja, du behöver redan ha en LinkedIn-profil för att vi kan optimera den.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Hur lång tid tar det?</p>
                    <p className="text-foreground/60">2-3 arbetsdagar från beställning.</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Får jag en rapport?</p>
                    <p className="text-foreground/60">Ja, vi ger rekommendationer och tips för vidare optimering.</p>
                  </div>
                </div>
              </div>

              {/* Related Services */}
              <div className="bg-secondary border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-4">Relaterade tjänster</h3>
                <div className="space-y-3 text-sm">
                  <Link
                    to="/services/cv-skrivning"
                    className="block text-accent hover:underline"
                  >
                    → CV-skrivning
                  </Link>
                  <Link
                    to="/services/linkedin-banner"
                    className="block text-accent hover:underline"
                  >
                    → LinkedIn-banner design
                  </Link>
                  <Link
                    to="/services/personligt-brev"
                    className="block text-accent hover:underline"
                  >
                    → Personligt brev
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
