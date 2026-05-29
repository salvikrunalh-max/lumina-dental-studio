'use client'

import { useRef } from 'react'
import { Star, Quote, TrendingUp, Users, Clock, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const stats = [
  { icon: Users, value: '2,400+', label: 'Smiles Transformed' },
  { icon: Star, value: '380+', label: '5-Star Reviews' },
  { icon: Clock, value: '12', label: 'Years Experience' },
  { icon: ThumbsUp, value: '98.7%', label: 'Satisfaction Rate' },
]

const testimonials = [
  {
    quote: 'I had been hiding my smile for 15 years. After my consultation with Dr. Marquez, I felt heard for the first time. Six weeks later, I have a smile I cannot stop showing off.',
    author: 'Sarah M.',
    role: 'Marketing Director',
    service: 'Smile Design',
  },
  {
    quote: 'I avoided dentists for a decade because of anxiety. Dr. Marquez and her team were so patient with me. I am no longer afraid of dental visits.',
    author: 'James T.',
    role: 'Software Engineer',
    service: 'General Care',
  },
  {
    quote: 'I am very particular about aesthetics. Dr. Marquez understood exactly what I wanted. My veneers look completely natural.',
    author: 'Amanda R.',
    role: 'Interior Designer',
    service: 'Smile Design',
  },
  {
    quote: 'Time is my scarcest resource. Lumina Dental respects that. Appointments start on time, treatment is efficient.',
    author: 'David K.',
    role: 'Finance Executive',
    service: 'Invisalign',
  },
]

const beforeAfterCases = [
  { id: 1, title: '8 Veneers - Spacing Correction', duration: '4-6 weeks' },
  { id: 2, title: '6 Veneers - Discoloration Treatment', duration: '4-6 weeks' },
  { id: 3, title: 'Full Smile Makeover', duration: '6-8 weeks' },
]

export function SocialProof() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="results" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Real Results
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Trusted by Thousands of Patients
          </h2>
        </div>

        {/* Stats - Compact Row */}
        <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-4 text-center">
              <stat.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Before/After - Horizontal Scroll */}
        <div className="mb-12">
          <h3 className="mb-4 text-center text-lg font-semibold text-foreground">
            Smile Transformations
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {beforeAfterCases.map((item) => (
              <div key={item.id} className="glass flex-shrink-0 w-64 overflow-hidden rounded-xl">
                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                  <div className="text-center">
                    <TrendingUp className="mx-auto mb-1 h-6 w-6 text-primary/40" />
                    <p className="text-xs text-muted-foreground">Before & After</p>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials - Horizontal Scrolling Carousel */}
        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">What Our Patients Say</h3>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => scroll('left')}
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Scroll left</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => scroll('right')}
              >
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Scroll right</span>
              </Button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="glass flex-shrink-0 w-80 snap-start rounded-xl p-5"
              >
                <Quote className="mb-3 h-6 w-6 text-accent/40" />
                <p className="mb-4 text-sm text-foreground line-clamp-4">
                  {'"'}{testimonial.quote}{'"'}
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-xs font-semibold text-primary">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role} | {testimonial.service}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
