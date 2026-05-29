import { Star, Award, Shield, BadgeCheck } from 'lucide-react'

const trustItems = [
  {
    icon: Star,
    label: 'Google Reviews',
    value: '5.0',
    sublabel: '380+ reviews',
  },
  {
    icon: Award,
    label: 'Invisalign',
    value: 'Diamond',
    sublabel: 'Provider',
  },
  {
    icon: BadgeCheck,
    label: 'AACD',
    value: 'Member',
    sublabel: 'Since 2014',
  },
  {
    icon: Shield,
    label: 'BBB',
    value: 'A+',
    sublabel: 'Accredited',
  },
]

export function TrustBar() {
  return (
    <section className="border-y border-primary/10 bg-white/50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {trustItems.map((item, index) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <item.icon className="h-6 w-6 text-accent" />
              <div>
                <p className="text-2xl font-bold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground">
                  {item.label} {item.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
