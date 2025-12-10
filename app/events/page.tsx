import { prisma } from '@/lib/prisma'

async function getEvents() {
  const events = await prisma.event.findMany({
    where: {
      active: true,
      date: {
        gte: new Date(),
      },
    },
    orderBy: { date: 'asc' },
  })

  return events
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-zinc-900 mb-4">Events</h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Ontdek onze aankomende evenementen, proeverijen en speciale avonden
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => {
            const eventDate = new Date(event.date)
            const formattedDate = eventDate.toLocaleDateString('nl-NL', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })
            const formattedTime = eventDate.toLocaleTimeString('nl-NL', {
              hour: '2-digit',
              minute: '2-digit',
            })

            return (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-amber-500 text-zinc-900 p-4">
                  <p className="text-sm font-semibold uppercase">{formattedDate}</p>
                  <p className="text-2xl font-bold">{formattedTime}</p>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-zinc-900 mb-3">{event.title}</h3>
                  <p className="text-zinc-600 mb-4">{event.description}</p>
                  <div className="flex justify-between items-center text-sm text-zinc-500">
                    <span>Capaciteit: {event.capacity} personen</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {events.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-lg p-12 max-w-2xl mx-auto">
              <p className="text-2xl font-bold text-zinc-900 mb-4">
                Geen aankomende evenementen
              </p>
              <p className="text-zinc-600">
                Kom binnenkort terug voor nieuwe events en speciale avonden!
              </p>
            </div>
          </div>
        )}

        <div className="mt-16 bg-zinc-800 text-white p-12 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Privé Events & Bedrijfsborrels</h2>
          <p className="text-zinc-300 mb-6">
            Wil je onze locatie huren voor een bedrijfsborrel of privé-evenement?
            Neem contact met ons op voor de mogelijkheden.
          </p>
          <a
            href="/contact"
            className="inline-block bg-amber-500 text-zinc-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors"
          >
            Neem Contact Op
          </a>
        </div>
      </div>
    </div>
  )
}
