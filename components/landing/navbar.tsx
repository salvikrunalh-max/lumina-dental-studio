'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Sparkles, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useModal } from './modal-provider'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#results', label: 'Results' },
  { href: '#pricing', label: 'Pricing' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { openModal } = useModal()

  const handleFAQClick = () => {
    setIsOpen(false)
    openModal('faq')
  }

  const handleContactClick = () => {
    setIsOpen(false)
    openModal('contact')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-foreground">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-semibold tracking-tight">Lumina</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => openModal('faq')}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            FAQ
          </button>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button 
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => openModal('contact')}
          >
            Schedule Consultation
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-background">
            <div className="flex flex-col gap-6 pt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={handleFAQClick}
                className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-primary text-left"
              >
                <HelpCircle className="h-5 w-5" />
                FAQ
              </button>
              <Button 
                className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleContactClick}
              >
                Schedule Consultation
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
