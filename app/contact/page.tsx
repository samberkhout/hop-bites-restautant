export default function ContactPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-zinc-900 mb-8 text-center">Contact</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Neem Contact Op</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-zinc-700 mb-1">Locatie</h3>
                <p className="text-zinc-600">
                  Binnenkort bekend gemaakt
                  <br />
                  Focusregio: Drenthe, Nederland
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-700 mb-1">Ondernemer</h3>
                <p className="text-zinc-600">Mathijs Berkhout</p>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-700 mb-1">Opening</h3>
                <p className="text-zinc-600">Opening wordt binnenkort bekend gemaakt</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-800 text-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-amber-400">Interesse?</h2>
            <div className="space-y-4 text-zinc-300">
              <p>
                Wij zijn momenteel in de conceptfase en bereiden de opening van onze eerste
                locatie voor in Drenthe.
              </p>
              <p>
                Bent u geïnteresseerd in:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Bedrijfsborrels of privé-events</li>
                <li>Samenwerking of partnership</li>
                <li>Algemene vragen over het concept</li>
              </ul>
              <p className="mt-6">
                Neem dan contact met ons op. We horen graag van u!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-500 rounded-lg shadow-lg p-12 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-4">
            Blijf op de hoogte
          </h2>
          <p className="text-xl text-zinc-800 mb-8">
            Wil je als eerste horen wanneer we openen? Volg onze social media kanalen of
            neem contact met ons op.
          </p>
          <div className="text-zinc-700">
            <p className="text-lg font-semibold">Binnenkort beschikbaar</p>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-zinc-900 mb-4">Bedrijfsborrels & Events</h2>
          <p className="text-zinc-600 mb-4">
            Hop & Bites is de perfecte locatie voor uw bedrijfsborrel, teambuilding of privé-event.
            Onze ruimte is flexibel inzetbaar en kan worden aangepast aan uw wensen.
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-600 mb-6">
            <li>Capaciteit tot 80 personen</li>
            <li>Volledig verzorgde BBQ-buffetten</li>
            <li>Uitgebreide drankarrangementen</li>
            <li>Flexibele ruimte-indeling</li>
          </ul>
          <p className="text-zinc-700 font-semibold">
            Neem contact op voor een vrijblijvende offerte en de mogelijkheden.
          </p>
        </div>
      </div>
    </div>
  )
}
