# Hop & Bites - Restaurant Website

Een complete website voor Hop & Bites, een hybride horecaconcept dat de kloof overbrugt tussen ambachtelijke 'slow cooking' en moderne 'fast service'.

## Features

- 🏠 **Homepage** met hero section en concept beschrijving
- 🍔 **Menu pagina** met dynamische producten uit database
- 📅 **Events pagina** met aankomende evenementen
- ℹ️ **About pagina** met informatie over het bedrijf
- 📞 **Contact pagina** met contactinformatie
- 🔐 **Admin dashboard** voor het beheren van producten en events

## Tech Stack

- **Next.js 16** - React framework met App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Prisma 5** - Database ORM
- **SQLite** - Development database
- **NextAuth.js** - Authentication
- **bcryptjs** - Password hashing

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Install dependencies
```bash
npm install
```

2. Set up the database
```bash
npx prisma migrate dev
npm run seed
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Admin Access

### Default Admin Credentials
- **Email**: `admin@hopandbites.nl`
- **Password**: `admin123`

⚠️ **BELANGRIJK**: Wijzig deze credentials na de eerste login in productie!

### Admin Dashboard

Bezoek [http://localhost:3000/admin/login](http://localhost:3000/admin/login) om in te loggen op het admin dashboard.

Het admin dashboard biedt de volgende functionaliteiten:
- ➕ Producten toevoegen, bewerken en verwijderen
- 📅 Events aanmaken, wijzigen en verwijderen
- 📊 Overzicht van alle menu items en events
- ✅ Producten en events activeren/deactiveren

## Database Schema

### User
- Admin gebruikers voor dashboard toegang

### Product
- Menu items met naam, beschrijving, prijs en categorie
- Status om items beschikbaar/niet beschikbaar te maken

### Event
- Evenementen met titel, beschrijving, datum en capaciteit
- Status om events actief/inactief te maken

## Environment Variables

De `.env` file bevat:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## Deployment

### Voor Productie

1. Wijzig NEXTAUTH_SECRET naar een sterke random string
2. Wijzig admin wachtwoorden
3. Schakel over naar PostgreSQL database
4. Deploy naar Vercel, Netlify of andere hosting platform

## Styling & Design

De website gebruikt een **Industrial Warmth & Americana** thema:
- Kleuren: Zinc grays met Amber accenten
- Typography: Inter font voor moderne uitstraling
- Components: Rounded cards met shadows
- Responsive: Mobile-first approach

---

Gemaakt voor Hop & Bites
