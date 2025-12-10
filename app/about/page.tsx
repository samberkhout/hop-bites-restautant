export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-zinc-900 mb-8 text-center">Over Hop & Bites</h1>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-zinc-900 mb-4">Het Verhaal</h2>
          <div className="space-y-4 text-zinc-700 leading-relaxed">
            <p>
              Hop & Bites is een hybride horecaconcept dat de kloof overbrugt tussen ambachtelijke
              'slow cooking' en moderne 'fast service'. Wij vestigen ons als een vaste culinaire
              bestemming waar gasten genieten van high-end BBQ-gerechten en streetfood, ondersteund
              door een onderscheidende selectie speciaalbieren en wijnen.
            </p>
            <p>
              In tegenstelling tot de klassieke horeca, waar de operationele druk op de servicepiek
              ligt, draait Hop & Bites op een ontkoppeld kooksysteem. De voorbereiding (rook- en
              grillprocessen) vindt plaats op rustige momenten, terwijl de service tijdens piekuren
              wordt gedraaid met geavanceerde High-Speed Ovens (Merrychefs).
            </p>
            <p>
              Dit resulteert in een restaurantkwaliteit die constant is, terwijl de loonkosten en
              wachttijden minimaal blijven.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-zinc-800 text-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-amber-400">Onze Missie</h2>
            <p className="text-zinc-300 leading-relaxed">
              Het realiseren van een stabiele, zelfbedruipende horeca-onderneming met een hoge
              winstmarge per vierkante meter. Door interne procesoptimalisatie bouwen we aan een
              fundament van kwaliteit en efficiency.
            </p>
          </div>

          <div className="bg-zinc-800 text-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-amber-400">Onze Visie</h2>
            <p className="text-zinc-300 leading-relaxed">
              Een vaste culinaire bestemming waar gasten genieten van authentieke BBQ-beleving
              in een sfeervolle, industrial warme omgeving. Kwaliteit en efficiency hand in hand.
            </p>
          </div>
        </div>

        <div className="bg-amber-500 rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-zinc-900 mb-4">Industrial Warmth</h2>
          <div className="space-y-4 text-zinc-800 leading-relaxed">
            <p>
              <strong>Interieur:</strong> Een samenspel van ruwe bakstenen, staal en warm hout,
              aangevuld met comfortabele lederen booths en sfeervolle verlichting.
            </p>
            <p>
              <strong>Beleving:</strong> De zaak is ontworpen als een ontmoetingsplek. Een prominente
              bar met tapwand nodigt uit tot borrelen, terwijl de diverse zitplekken ruimte bieden
              aan zowel de snelle hap als een avondvullend programma.
            </p>
            <p>
              <strong>Signatuur:</strong> Visuele elementen zoals neon-quotes ("Bites, Beer & BBQ")
              en subtiele vintage accenten geven de zaak een fotogeniek en herkenbaar karakter.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">Ondernemer</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-xl font-semibold text-zinc-900 mb-2">Mathijs Berkhout</p>
            <p className="text-zinc-600">Oprichter & Chef-kok</p>
          </div>
        </div>
      </div>
    </div>
  )
}
