import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {/* Hero */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Om VEBSERVICE</h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Vi är ett svenskt digitalt tjänsteföretag dedikerat till att leverera premium-kvalité
            </p>
          </div>

          {/* Company Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Vår historia</h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                <p>
                  VEBSERVICE grundades med en vision att göra professionella tjänster tillgängliga för alla. Vi tror att högkvalitativ service inte behöver vara dyr, utan kan levereras effektivt och tillgängligt.
                </p>
                <p>
                  Idag hjälper vi hundratals kunder att nå sina professionella mål, från CV-skrivning till innehållsskapande och AI-tjänster.
                </p>
              </div>
            </div>
            <div className="bg-secondary border border-border rounded p-8">
              <h3 className="text-2xl font-bold mb-6">Våra värden</h3>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <span className="text-accent text-2xl">✓</span>
                  <span>Kvalitet - Vi levererar alltid bästa möjliga resultat</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent text-2xl">✓</span>
                  <span>Ärlighet - Transparenta priser och tydlig kommunikation</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent text-2xl">✓</span>
                  <span>Snabbhet - Snabb leverans utan att kompromissa på kvalitet</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-accent text-2xl">✓</span>
                  <span>Fokus - Vi lyssnar på dina behov och anpassar våra tjänster</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Team Section */}
          <div className="border-t border-border pt-16">
            <h2 className="text-3xl font-bold mb-8">Vårt team</h2>
            <p className="text-foreground/70 mb-8">
              Vi är ett dedikerat team av professionella med lång erfarenhet inom sitt område.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
