import { GraduationCap, Award, Heart } from 'lucide-react'

const credentials = [
  { icon: GraduationCap, label: 'UT Health Science Center, DDS' },
  { icon: Award, label: 'UCLA Cosmetic Dentistry Fellowship' },
  { icon: Heart, label: 'Fellow, Academy of General Dentistry' },
]

export function About() {
  return (
    <section id="about" className="bg-white/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image placeholder */}
          <div className="relative flex justify-center">
            <div className="glass relative h-96 w-full max-w-md overflow-hidden rounded-3xl lg:h-[500px]">
              <div className="flex h-full flex-col items-center justify-center gap-6 p-8">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-5xl font-bold text-primary">EM</span>
                </div>
                <p className="text-center text-lg font-semibold text-foreground">
                  Dr. Elena Marquez, DDS, FAGD
                </p>
                <p className="text-center text-sm text-muted-foreground">
                  12 Years of Excellence in Cosmetic Dentistry
                </p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-accent/20 backdrop-blur-sm" />
            <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full bg-primary/20 backdrop-blur-sm" />
          </div>

          {/* Content */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
              Meet Your Dentist
            </p>
            <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Dr. Elena Marquez
            </h2>
            <p className="mb-6 text-pretty text-muted-foreground">
              With over 12 years of experience in cosmetic and restorative dentistry, 
              Dr. Marquez combines artistic vision with scientific precision. Her 
              patient-first philosophy means you will never feel rushed, and every 
              treatment plan is tailored to your unique goals.
            </p>
            <p className="mb-8 text-pretty text-muted-foreground">
              {'"'}Every patient deserves to feel heard, comfortable, and confident 
              in their smile. My role is to guide you toward the best version of 
              your smile while respecting your comfort every step of the way.{'"'}
            </p>

            {/* Credentials */}
            <div className="space-y-4">
              {credentials.map((credential) => (
                <div key={credential.label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <credential.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {credential.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
