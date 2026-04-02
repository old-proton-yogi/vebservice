import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout>
      <section className="py-20 px-12 bg-warm">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block text-[11px] font-medium letter-spacing uppercase text-sage mb-4">
              Om oss
            </div>
            <h1 className="font-serif font-light text-char text-[64px] leading-tight mb-6">
              VEBSERVICE - Din partner för <em className="text-pine not-italic font-serif">professionell framgång</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Vi är ett svenskt digitalt tjänsteföretag dedikerat till att leverera premium-kvalité inom ett brett spektrum av tjänster.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <h2 className="font-serif font-light text-char text-[28px] mb-4">Vår historia</h2>
                <p className="text-[15px] font-light text-char leading-relaxed mb-4">
                  VEBSERVICE grundades med en vision att göra professionella tjänster tillgängliga, prisvärd och högkvalitativ för alla. Vi tror att excellens inte behöver vara dyr, utan kan levereras effektivt och tillgängligt.
                </p>
                <p className="text-[15px] font-light text-char leading-relaxed">
                  Idag hjälper vi hundratals kunder att nå sina professionella mål, från CV-skrivning till innehållsskapande och AI-tjänster.
                </p>
              </div>

              <div>
                <h2 className="font-serif font-light text-char text-[28px] mb-4">Vår mission</h2>
                <p className="text-[15px] font-light text-char leading-relaxed">
                  Vi kombinerar mänsklig expertis med modern teknik för att leverera resultat som överträffar dina förväntningar. All arbete utförs med noggrannhet och dedikation.
                </p>
              </div>
            </div>

            {/* Values Cards */}
            <div className="space-y-4">
              {[
                { title: "Kvalitet", symbol: "★", desc: "Vi levererar alltid bästa möjliga resultat utan kompromiss" },
                { title: "Ärlighet", symbol: "◆", desc: "Transparenta priser och tydlig kommunikation från början" },
                { title: "Snabbhet", symbol: "→", desc: "Snabb leverans utan att offra kvalitet" },
                { title: "Fokus", symbol: "○", desc: "Vi lyssnar på dina behov och anpassar våra tjänster" },
              ].map((value, idx) => (
                <div
                  key={idx}
                  className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] p-8 hover:border-pine transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-[32px] font-serif font-light text-pine flex-shrink-0 leading-none">{value.symbol}</div>
                    <div>
                      <h3 className="font-serif font-light text-char text-lg mb-1">
                        {value.title}
                      </h3>
                      <p className="text-[13px] font-light text-stone">
                        {value.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[rgba(26,58,46,0.11)] pt-16">
            <div>
              <div className="font-serif font-light text-[34px] text-pine leading-tight mb-2">500+</div>
              <div className="text-[13px] font-light text-stone">Nöjda kunder</div>
            </div>
            <div>
              <div className="font-serif font-light text-[34px] text-pine leading-tight mb-2">1000+</div>
              <div className="text-[13px] font-light text-stone">Projekt genomförda</div>
            </div>
            <div>
              <div className="font-serif font-light text-[34px] text-pine leading-tight mb-2">99%</div>
              <div className="text-[13px] font-light text-stone">Kundnöjdhet</div>
            </div>
            <div>
              <div className="font-serif font-light text-[34px] text-pine leading-tight mb-2">24h</div>
              <div className="text-[13px] font-light text-stone">Snabb respons</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
