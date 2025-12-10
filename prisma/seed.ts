import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@hopandbites.nl' },
    update: {},
    create: {
      email: 'admin@hopandbites.nl',
      password: hashedPassword,
      name: 'Mathijs Berkhout',
    },
  })

  console.log('Admin user created:', admin.email)

  // Create sample products
  const products = [
    {
      name: 'Pulled Pork Sandwich',
      description: 'Langzaam gerookte pulled pork met huisgemaakte BBQ-saus en coleslaw',
      price: 14.50,
      category: 'BBQ Classics',
    },
    {
      name: 'Beef Brisket',
      description: '12-uur gerookte beef brisket met gekaramelliseerde uien',
      price: 18.95,
      category: 'BBQ Classics',
    },
    {
      name: 'Loaded Fries BBQ',
      description: 'Crispy fries beladen met pulled pork, kaas, jalapeños en BBQ-saus',
      price: 11.50,
      category: 'Loaded Fries',
    },
    {
      name: 'Hop & Bites Burger',
      description: 'Signature burger met bacon jam, cheddar en truffelmayo',
      price: 15.95,
      category: 'Burgers',
    },
    {
      name: 'Smoked Wings',
      description: '8 gerookte kippenvleugels met buffalo of BBQ-saus',
      price: 10.95,
      category: 'Bites',
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.name },
      update: {},
      create: product,
    })
  }

  console.log('Sample products created')

  // Create sample events
  const events = [
    {
      title: 'BBQ & Beer Pairing Night',
      description: 'Proef onze signature BBQ-gerechten gecombineerd met speciaalbieren uit de regio',
      date: new Date('2025-06-20T19:00:00'),
      capacity: 40,
    },
    {
      title: 'Whiskey & Smoke Workshop',
      description: 'Leer de kunst van het roken en combineer met premium whiskeys',
      date: new Date('2025-07-05T18:00:00'),
      capacity: 25,
    },
  ]

  for (const event of events) {
    await prisma.event.create({
      data: event,
    })
  }

  console.log('Sample events created')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
