'use client'

import { ArrowRight, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useModal } from './modal-provider'

export function FinalCTA() {
  const { openModal } = useModal()

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 text-center lg:p-12">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Transform Your Smile?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-muted-foreground">
            Take the first step toward the confident, radiant smile you deserve. 
            Schedule your complimentary consultation today — no obligation, just possibilities.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => openModal('contact')}
            >
              Schedule Your Complimentary Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => openModal('faq')}
            >
              <HelpCircle className="mr-2 h-4 w-4" />
              View FAQ
            </Button>
          </div>
          
          <p className="mt-6 text-sm text-muted-foreground">
            Or call us directly at{' '}
            <a href="tel:+15125550142" className="font-medium text-primary hover:underline">
              (512) 555-0142
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
