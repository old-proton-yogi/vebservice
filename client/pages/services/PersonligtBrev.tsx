import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function PersonligtBrev() {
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
              Personligt <em className="text-pine not-italic font-serif">brev</em>
            </h1>
            <p className="text-[17px] font-light text-char leading-relaxed max-w-2xl">
              Ett anpassat personligt brev som ökar dina chanser att få ett intervjutillfälle och visar att du är den rätta kandidaten.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="font-serif font-light text-char text-[32px] mb-6">Vad som ingår</h2>
                <ul className="space-y-4">
                  {[
                    "Originalskrivet personligt brev anpassat för varje tjänst",
                    "Professionell och personlig ton",
                    "Fokus på dina relevanta kompetenser",
                    "Levererat som Word och PDF",
                    "En revidering ingår",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 text-[15px] font-light text-char">
                      <span className="text-pine font-serif text-xl">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-cream border border-[rgba(26,58,46,0.11)] rounded-[18px] p-8 sticky top-32 hover:border-pine transition-colors">
                <p className="text-[11px] font-medium letter-spacing uppercase text-sage mb-3">Pris</p>
                <div className="font-serif font-light text-[48px] text-pine leading-none mb-8">399 kr</div>
                <Link
                  to="/order?service=personligt-brev"
                  className="w-full block text-center px-6 py-3.25 bg-pine text-cream font-medium rounded-full hover:opacity-90 transition-opacity text-[14px] mb-6"
                >
                  Beställ nu
                </Link>
                <div className="text-[13px] font-light text-stone space-y-2 border-t border-[rgba(26,58,46,0.11)] pt-6">
                  <p>✓ Snabb leverans</p>
                  <p>✓ Word + PDF</p>
                  <p>✓ En revidering</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
