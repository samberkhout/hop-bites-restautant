'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <nav className="bg-zinc-900 text-white sticky top-0 z-50 border-b border-amber-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tight text-amber-500">
              HOP & BITES
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link
              href="/"
              className={`${
                isActive('/') ? 'text-amber-500' : 'text-white'
              } hover:text-amber-400 transition-colors`}
            >
              Home
            </Link>
            <Link
              href="/menu"
              className={`${
                isActive('/menu') ? 'text-amber-500' : 'text-white'
              } hover:text-amber-400 transition-colors`}
            >
              Menu
            </Link>
            <Link
              href="/events"
              className={`${
                isActive('/events') ? 'text-amber-500' : 'text-white'
              } hover:text-amber-400 transition-colors`}
            >
              Events
            </Link>
            <Link
              href="/about"
              className={`${
                isActive('/about') ? 'text-amber-500' : 'text-white'
              } hover:text-amber-400 transition-colors`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`${
                isActive('/contact') ? 'text-amber-500' : 'text-white'
              } hover:text-amber-400 transition-colors`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
