import { Check, CreditCard, Building, Wallet } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const pricingItems = [
  { service: 'Signature Smile Design (6-10 veneers)', price: 'From $12,000' },
  { service: 'Single Porcelain Veneer', price: 'From $1,500' },
  { service: 'Professional Whitening', price: 'From $350' },
  { service: 'Invisalign Treatment', price: 'From $4,500' },
  { service: 'Dental Implant (single)', price: 'From $3,200' },
  { service: 'Comprehensive Exam & Cleaning', price: '$275' },
]

const paymentOptions = [
  {
    icon: CreditCard,
    title: 'Flexible Financing',
    description: '0% interest payment plans up to 24 months through CareCredit',
  },
  {
    icon: Building,
    title: 'Insurance Accepted',
    description: 'We accept most major PPO dental plans and maximize your benefits',
  },
  {
    icon: Wallet,
    title: 'HSA/FSA Welcome',
    description: 'Use your health savings or flexible spending accounts',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-white/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Transparent Pricing
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Investment in Your Smile
          </h2>
          <p className="text-pretty text-muted-foreground">
            We believe in transparent pricing with no surprises. During your consultation, 
            you will receive a complete treatment plan with itemized costs before any work begins.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Pricing Table */}
          <div className="glass rounded-2xl p-6 lg:p-8">
            <h3 className="mb-6 text-xl font-semibold text-foreground">
              Service Investment Ranges
            </h3>
            <div className="space-y-4">
              {pricingItems.map((item) => (
                <div
                  key={item.service}
                  className="flex items-center justify-between border-b border-border/50 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-foreground">{item.service}</span>
                  <span className="font-semibold text-primary">{item.price}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              * Final pricing determined during consultation based on your specific needs.
            </p>
          </div>

          {/* Payment Options */}
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold text-foreground">
              Flexible Payment Options
            </h3>
            {paymentOptions.map((option) => (
              <div key={option.title} className="glass rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <option.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-foreground">{option.title}</h4>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                  </div>
                </div>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">
              Most patients pay between $250-$500/month for comprehensive smile makeovers. 
              We will work with you to find a plan that fits your budget.
            </p>
          </div>
        </div>

        {/* Price Lock Guarantee */}
        <div className="mt-12 rounded-2xl bg-primary/5 p-6 text-center lg:p-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <Check className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Price Lock Guarantee</h3>
            <p className="text-muted-foreground">
              The price quoted in your treatment plan is the price you pay. 
              No hidden fees, no surprises. We verify your insurance benefits before 
              your appointment so you know exactly what to expect.
            </p>
            <Button asChild className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#contact">Get Your Personalized Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
