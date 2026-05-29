'use client'

import Link from 'next/link'
import { ArrowRight, Award, Clock, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useModal } from './modal-provider'
import { useState, useEffect } from 'react'

export function Hero() {
  const { openModal } = useModal()
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Parallax floating shapes background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Left top floating shape - teal */}
        <div 
          className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl transition-transform duration-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px) translateX(${Math.sin(scrollY * 0.01) * 20}px)`,
            animation: 'float 8s ease-in-out infinite'
          }}
        />
        
        {/* Right bottom floating shape - gold */}
        <div 
          className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl transition-transform duration-0"
          style={{
            transform: `translateY(${scrollY * 0.3}px) translateX(${Math.cos(scrollY * 0.01) * 30}px)`,
            animation: 'float 10s ease-in-out infinite 2s'
          }}
        />

        {/* Center accent shape - subtle teal */}
        <div 
          className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-primary/10 blur-3xl transition-transform duration-0"
          style={{
            transform: `translateY(${scrollY * 0.4}px) rotate(${scrollY * 0.1}deg)`,
            animation: 'float 12s ease-in-out infinite 1s'
          }}
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-primary">
              <Award className="h-4 w-4" />
              <span>Trusted by 2,400+ patients in Austin</span>
            </div>
            
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Where Science Meets{' '}
              <span className="text-primary">Your Smile</span>
            </h1>
            
            <p className="mb-8 max-w-xl text-pretty text-lg text-muted-foreground">
              Experience boutique cosmetic dentistry with Dr. Elena Marquez. 
              Personalized care, cutting-edge technology, and results that 
              transform not just your smile, but your confidence.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => openModal('contact')}
              >
                Schedule Your Complimentary Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#services">Explore Services</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>Satisfaction Guaranteed</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                <span>Same-Day Consultations</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual placeholder */}
          <div className="relative flex items-center justify-center">
            <div className="glass animate-float relative h-80 w-80 rounded-3xl p-8 sm:h-96 sm:w-96">
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/20">
                  <Award className="h-12 w-12 text-primary" />
                </div>
                <p className="text-center text-lg font-semibold text-foreground">
                  12+ Years of Excellence
                </p>
                <p className="text-center text-sm text-muted-foreground">
                  Transforming smiles with precision and artistry
                </p>
              </div>
            </div>
            {/* Floating accent shapes */}
            <div className="absolute -right-4 -top-4 h-20 w-20 rounded-2xl bg-accent/30 backdrop-blur-sm" />
            <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-primary/30 backdrop-blur-sm" />
          </div>
        </div>
      </div>
    </section>
  )
}
