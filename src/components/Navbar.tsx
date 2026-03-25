import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, Menu, X } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/layanan', label: 'Katalog Layanan' },
  { to: '/kontak', label: 'Kontak & Lokasi' },
]

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center" id="navbar-logo">
          <img src="/logo.png" alt="Apotek Pahlawan" className="h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                id={`nav-link-${link.to.replace('/', '') || 'home'}`}
                className={cn(
                  'rounded-md px-4 py-2 text-sm font-medium transition-colors',
                  location.pathname === link.to
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-blue-600'
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* WhatsApp + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/62811263716"
            target="_blank"
            rel="noopener noreferrer"
            id="navbar-whatsapp-btn"
          >
            <Button size="sm" className="hidden sm:inline-flex">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Kami
            </Button>
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="navbar-mobile-toggle"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block rounded-md px-4 py-2.5 text-sm font-medium transition-colors',
                    location.pathname === link.to
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/62811263716"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block sm:hidden"
          >
            <Button className="w-full" size="sm">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Kami
            </Button>
          </a>
        </div>
      )}
    </header>
  )
}
