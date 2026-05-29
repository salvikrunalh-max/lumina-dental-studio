'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { ContactForm } from './contact-form'
import { FAQContent } from './faq-content'

type ModalType = 'contact' | 'faq' | null

interface ModalContextType {
  openModal: (type: ModalType) => void
  closeModal: () => void
}

const ModalContext = createContext<ModalContextType | null>(null)

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null)

  const openModal = (type: ModalType) => setActiveModal(type)
  const closeModal = () => setActiveModal(null)

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {/* Contact Modal */}
      <Dialog open={activeModal === 'contact'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="glass max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl text-foreground">
              Schedule Your Complimentary Consultation
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Take the first step toward your dream smile. Our 30-minute consultation 
              includes a discussion of your goals and a Digital Smile Preview.
            </DialogDescription>
          </DialogHeader>
          <ContactForm onSuccess={closeModal} />
        </DialogContent>
      </Dialog>

      {/* FAQ Modal */}
      <Dialog open={activeModal === 'faq'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="glass max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl text-foreground">
              Frequently Asked Questions
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Everything you need to know about our services, pricing, and what to expect.
            </DialogDescription>
          </DialogHeader>
          <FAQContent />
        </DialogContent>
      </Dialog>
    </ModalContext.Provider>
  )
}
