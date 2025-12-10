import { prisma } from '@/lib/prisma'
import Link from 'next/link'

async function getStats() {
  const [productsCount, eventsCount, upcomingEventsCount] = await Promise.all([
    prisma.product.count(),
    prisma.event.count(),
    prisma.event.count({
      where: {
        date: {
          gte: new Date(),
        },
      },
    }),
  ])

  return {
    productsCount,
    eventsCount,
    upcomingEventsCount,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  return (
    <div>
      <h1 className="text-4xl font-bold text-zinc-900 mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-600 text-sm font-medium mb-1">Totaal Producten</p>
              <p className="text-4xl font-bold text-zinc-900">{stats.productsCount}</p>
            </div>
            <div className="text-amber-500 text-5xl">🍔</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-600 text-sm font-medium mb-1">Totaal Events</p>
              <p className="text-4xl font-bold text-zinc-900">{stats.eventsCount}</p>
            </div>
            <div className="text-amber-500 text-5xl">📅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-600 text-sm font-medium mb-1">Aankomende Events</p>
              <p className="text-4xl font-bold text-zinc-900">{stats.upcomingEventsCount}</p>
            </div>
            <div className="text-amber-500 text-5xl">🎉</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link
          href="/admin/dashboard/products"
          className="bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg shadow-lg p-8 transition-colors"
        >
          <h2 className="text-2xl font-bold mb-4">Beheer Producten</h2>
          <p className="text-zinc-300 mb-4">
            Voeg nieuwe menu items toe, bewerk bestaande producten of verwijder items van het menu.
          </p>
          <span className="text-amber-500 font-semibold">Ga naar Producten →</span>
        </Link>

        <Link
          href="/admin/dashboard/events"
          className="bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg shadow-lg p-8 transition-colors"
        >
          <h2 className="text-2xl font-bold mb-4">Beheer Events</h2>
          <p className="text-zinc-300 mb-4">
            Maak nieuwe evenementen aan, pas bestaande events aan of verwijder afgelopen evenementen.
          </p>
          <span className="text-amber-500 font-semibold">Ga naar Events →</span>
        </Link>
      </div>
    </div>
  )
}
