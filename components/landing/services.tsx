import { Sparkles, SunMedium, Scan, Bone, Stethoscope, AlertCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Sparkles,
    name: 'Signature Smile Design',
    description: 'Complete smile transformation using digital planning and handcrafted porcelain veneers.',
    featured: true,
    features: ['Digital Smile Preview', 'Custom Porcelain Veneers', 'Minimally Invasive', 'Lifetime Warranty'],
  },
  {
    icon: SunMedium,
    name: 'Professional Whitening',
    description: 'In-office and take-home options for a dramatically brighter smile.',
    featured: false,
  },
  {
    icon: Scan,
    name: 'Invisalign',
    description: 'Clear aligner orthodontics for discreet smile correction.',
    featured: false,
  },
  {
    icon: Bone,
    name: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacement solutions.',
    featured: false,
  },
  {
    icon: Stethoscope,
    name: 'Preventive Care',
    description: 'Comprehensive exams, cleanings, and digital X-rays.',
    featured: false,
  },
  {
    icon: AlertCircle,
    name: 'Emergency Dentistry',
    description: 'Same-day urgent care when you need it most.',
    featured: false,
  },
]

export function Services() {
  const featuredService = services.find((s) => s.featured)
  const otherServices = services.filter((s) => !s.featured)

  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Our Services
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Premium Dental Care, Tailored to You
          </h2>
          <p className="text-pretty text-muted-foreground">
            From transformative smile makeovers to essential preventive care, 
            we offer comprehensive dentistry with a personal touch.
          </p>
        </div>

        {/* Featured Service */}
        {featuredService && (
          <div className="glass mb-12 overflow-hidden rounded-3xl p-8 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent">
                  <Sparkles className="h-4 w-4" />
                  <span>Signature Service</span>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-foreground lg:text-3xl">
                  {featuredService.name}
                </h3>
                <p className="mb-6 text-muted-foreground">
                  {featuredService.description}
                </p>
                <ul className="mb-8 grid grid-cols-2 gap-3">
                  {featuredService.features?.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="#contact">
                    Learn More About Smile Design
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              {/* Visual placeholder for featured service */}
              <div className="flex items-center justify-center">
                <div className="relative flex h-64 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/80 shadow-lg">
                    <featuredService.icon className="h-12 w-12 text-primary" />
                  </div>
                  <div className="absolute -right-2 top-4 h-12 w-12 rounded-lg bg-accent/30" />
                  <div className="absolute -left-2 bottom-4 h-8 w-8 rounded-full bg-primary/30" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((service) => (
            <div
              key={service.name}
              className="glass group rounded-2xl p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {service.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
