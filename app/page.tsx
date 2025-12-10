import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-zinc-900 text-white py-32 px-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              BITES, BEER & BBQ
            </h1>
            <p className="text-xl md:text-2xl text-amber-400 mb-4 font-semibold">
              High-End Efficiency meets Americana
            </p>
            <p className="text-lg text-zinc-300 max-w-2xl mx-auto mb-8">
              Waar ambachtelijke slow cooking en moderne fast service elkaar ontmoeten.
              Geniet van high-end BBQ-gerechten, streetfood en een onderscheidende selectie speciaalbieren.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/menu"
                className="bg-amber-500 text-zinc-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors"
              >
                Bekijk Menu
              </Link>
              <Link
                href="/events"
                className="border-2 border-amber-500 text-amber-500 px-8 py-3 rounded-lg font-semibold hover:bg-amber-500 hover:text-zinc-900 transition-colors"
              >
                Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-zinc-900 mb-4">Ons Concept</h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
              Hop & Bites is een hybride horecaconcept dat de kloof overbrugt tussen
              ambachtelijke 'slow cooking' en moderne 'fast service'.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-amber-500 text-4xl mb-4">🔥</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">High-End BBQ</h3>
              <p className="text-zinc-600">
                Langzaam gerookte BBQ-gerechten bereid met ambacht en passie.
                Van pulled pork tot beef brisket.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-amber-500 text-4xl mb-4">🍺</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">Speciaalbieren</h3>
              <p className="text-zinc-600">
                Een zorgvuldig geselecteerd assortiment speciaalbieren en wijnen
                die perfect harmonieren met onze gerechten.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-amber-500 text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">Fast Service</h3>
              <p className="text-zinc-600">
                Door slim gebruik van moderne kooktechnieken leveren we
                restaurant-kwaliteit met minimale wachttijd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Warmth Section */}
      <section className="bg-zinc-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Industrial Warmth & Americana</h2>
              <p className="text-zinc-300 mb-4 leading-relaxed">
                Geen kitscherige diner, maar een volwassen interpretatie van de Amerikaanse BBQ-cultuur.
                Een samenspel van ruwe bakstenen, staal en warm hout, aangevuld met comfortabele
                lederen booths en sfeervolle verlichting.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                De zaak is ontworpen als een ontmoetingsplek. Een prominente bar met tapwand
                nodigt uit tot borrelen, terwijl de diverse zitplekken ruimte bieden aan zowel
                de snelle hap als een avondvullend programma.
              </p>
            </div>
            <div className="bg-zinc-700 p-12 rounded-lg text-center">
              <p className="text-6xl mb-4">🏭</p>
              <p className="text-2xl font-bold text-amber-400">Binnenkort te bezoeken</p>
              <p className="text-zinc-400 mt-2">Locatie: Drenthe</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-amber-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-zinc-900 mb-6">Klaar voor een unieke BBQ ervaring?</h2>
          <p className="text-xl text-zinc-800 mb-8">
            Kom langs voor lunch, diner, of organiseer je bedrijfsborrel bij ons.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-zinc-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-zinc-800 transition-colors"
          >
            Neem Contact Op
          </Link>
        </div>
      </section>
    </div>
  )
}
