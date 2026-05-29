'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqCategories = [
  {
    category: 'Cost & Value',
    questions: [
      {
        q: 'Why is cosmetic dentistry so expensive?',
        a: 'Quality cosmetic dentistry is an investment in materials, artistry, and expertise. Our veneers are handcrafted by master ceramists using premium porcelain that mimics natural tooth translucency. Combined with Dr. Marquez\'s specialized training and digital planning technology, you receive results that look natural and last decades — not years.',
      },
      {
        q: 'Do you offer payment plans?',
        a: 'Yes. We offer 0% interest financing for up to 24 months through CareCredit and Proceed Finance. Most patients pay between $250–$500 per month for comprehensive smile makeovers.',
      },
      {
        q: 'Will my insurance cover cosmetic procedures?',
        a: 'Most cosmetic procedures are not covered by insurance. However, some restorative work may have partial coverage. We verify your benefits before treatment.',
      },
    ],
  },
  {
    category: 'Quality & Results',
    questions: [
      {
        q: 'How do I know the results will look natural?',
        a: 'We use Digital Smile Design technology to show you a realistic preview of your results before any treatment begins. You approve the design before we proceed.',
      },
      {
        q: 'What if I do not like my results?',
        a: 'Your satisfaction is guaranteed. If you are not happy with your results, we will make adjustments at no additional cost.',
      },
      {
        q: 'How long do veneers last?',
        a: 'With proper care and regular dental visits, our porcelain veneers typically last 15–25 years with a lifetime warranty against defects.',
      },
    ],
  },
  {
    category: 'Comfort & Anxiety',
    questions: [
      {
        q: 'I have dental anxiety. Can you help?',
        a: 'Absolutely. We offer a calm, spa-like environment, noise-canceling headphones, sedation options, and a "raise your hand and we stop immediately" policy.',
      },
      {
        q: 'Will the procedures hurt?',
        a: 'Modern dentistry is virtually painless. We use advanced anesthetics, gentle techniques, and offer sedation for more extensive procedures.',
      },
    ],
  },
  {
    category: 'Process & Timeline',
    questions: [
      {
        q: 'How long does a smile makeover take?',
        a: 'Most Signature Smile Design cases are completed in 2–3 appointments over 4–6 weeks.',
      },
      {
        q: 'I am busy. How much time will this require?',
        a: 'Most patients complete their entire smile transformation in under 8 hours of chair time total.',
      },
      {
        q: 'What is the first step?',
        a: 'Schedule a complimentary Smile Assessment. This 30-minute consultation includes a discussion of your goals and a Digital Smile Preview.',
      },
    ],
  },
]

export function FAQContent() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {faqCategories.map((category) => (
        <div key={category.category} className="rounded-xl bg-white/50 p-4">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            {category.category}
          </h3>
          <Accordion type="single" collapsible className="w-full">
            {category.questions.map((faq, index) => (
              <AccordionItem key={index} value={`${category.category}-${index}`} className="border-border/50">
                <AccordionTrigger className="text-left text-sm text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  )
}
