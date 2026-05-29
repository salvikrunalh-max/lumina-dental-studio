import { Shield, Award, Heart, Lock } from 'lucide-react'

const guarantees = [
  {
    icon: Shield,
    title: 'Satisfaction Guarantee',
    description: 'Your complete satisfaction is our priority. If you are not happy with your results, we will make it right — no questions asked.',
  },
  {
    icon: Award,
    title: 'Lifetime Craftsmanship Warranty',
    description: 'Our Signature Smile Design veneers come with a lifetime warranty against defects in materials and craftsmanship when you maintain regular preventive care visits.',
  },
  {
    icon: Heart,
    title: 'Comfort Commitment',
    description: 'We are committed to your comfort. If at any point during treatment you feel anxious or uncomfortable, raise your hand and we will stop immediately. Your pace, your comfort, always.',
  },
  {
    icon: Lock,
    title: 'Price Lock Guarantee',
    description: 'The price quoted in your treatment plan is the price you pay. No hidden fees, no surprises.',
  },
]

export function Guarantee() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Our Promise
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            The Lumina Promise
          </h2>
          <p className="text-pretty text-muted-foreground">
            We stand behind our work with comprehensive guarantees that give 
            you confidence in your investment.
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {guarantees.map((guarantee) => (
            <div key={guarantee.title} className="glass rounded-2xl p-6 lg:p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20">
                <guarantee.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {guarantee.title}
              </h3>
              <p className="text-muted-foreground">
                {guarantee.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
