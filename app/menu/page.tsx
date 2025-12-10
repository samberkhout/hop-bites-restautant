import { prisma } from '@/lib/prisma'

async function getProducts() {
  const products = await prisma.product.findMany({
    where: { available: true },
    orderBy: { category: 'asc' },
  })

  return products
}

export default async function MenuPage() {
  const products = await getProducts()

  // Group products by category
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = []
    }
    acc[product.category].push(product)
    return acc
  }, {} as Record<string, typeof products>)

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-zinc-900 mb-4">Ons Menu</h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Authentieke BBQ-gerechten, langzaam gerookt en met liefde bereid
          </p>
        </div>

        {Object.entries(groupedProducts).map(([category, items]) => (
          <div key={category} className="mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 mb-8 border-b-2 border-amber-500 pb-2">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {items.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-zinc-900">{product.name}</h3>
                    <span className="text-2xl font-bold text-amber-500">
                      €{product.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-zinc-600">{product.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-zinc-600">Menu wordt binnenkort aangevuld...</p>
          </div>
        )}
      </div>
    </div>
  )
}
