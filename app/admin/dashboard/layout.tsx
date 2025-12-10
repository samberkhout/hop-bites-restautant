'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path || pathname?.startsWith(path + '/')
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/admin/dashboard" className="text-2xl font-bold text-amber-500">
                HOP & BITES Admin
              </Link>

              <div className="hidden md:flex space-x-4">
                <Link
                  href="/admin/dashboard"
                  className={`${
                    pathname === '/admin/dashboard' ? 'text-amber-500' : 'text-white'
                  } hover:text-amber-400 transition-colors px-3 py-2 rounded-md`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin/dashboard/products"
                  className={`${
                    isActive('/admin/dashboard/products') ? 'text-amber-500' : 'text-white'
                  } hover:text-amber-400 transition-colors px-3 py-2 rounded-md`}
                >
                  Products
                </Link>
                <Link
                  href="/admin/dashboard/events"
                  className={`${
                    isActive('/admin/dashboard/events') ? 'text-amber-500' : 'text-white'
                  } hover:text-amber-400 transition-colors px-3 py-2 rounded-md`}
                >
                  Events
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-white hover:text-amber-400 transition-colors"
              >
                Bekijk Website
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: '/admin/login' })}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition-colors"
              >
                Uitloggen
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  )
}
