'use client'

import Link from 'next/link'
import { Sparkles, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useModal } from './modal-provider'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#results', label: 'Results' },
  { href: '#pricing', label: 'Pricing' },
]

const socialLinks = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'Facebook' },
  { href: '#', label: 'Google' },
]

export function Footer() {
  const { openModal } = useModal()

  return (
    <footer className="border-t border-primary/10 bg-white/50">
      {/* Contact Info Bar */}
      <div className="border-b border-primary/10 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground md:justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>2847 West Lake Drive, Suite 200, Austin, TX 78703</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="tel:+15125550142" className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4 text-primary" />
                <span>(512) 555-0142</span>
              </a>
              <a href="mailto:hello@luminadental.com" className="flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@luminadental.com</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>Mon-Thu: 8am-6pm | Fri: 8am-3pm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 text-foreground">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-lg font-semibold tracking-tight">Lumina</span>
            </Link>

            {/* Navigation Links */}
            <nav className="flex flex-wrap items-center justify-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => openModal('faq')}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                FAQ
              </button>
              <button
                onClick={() => openModal('contact')}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Contact
              </button>
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Row */}
          <div className="mt-6 flex flex-col items-center gap-4 border-t border-primary/10 pt-6 text-center md:flex-row md:justify-between">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Lumina Dental Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
