import { useState } from 'react'
import { faq } from '../../data/content'
import { AccordionItem } from '../ui/AccordionItem'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id="faq" className="bg-white">
      <RevealGroup className="mx-auto max-w-4xl">
        <RevealItem>
          <SectionHeading
            eyebrow={faq.eyebrow}
            heading={faq.heading}
            align="center"
          />
        </RevealItem>

        <RevealItem className="mt-10 rounded-card border border-line bg-white px-5 shadow-sm sm:px-8">
          {faq.items.map((item, index) => (
            <AccordionItem
              key={item.question}
              id={`faq-${index}`}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </RevealItem>
      </RevealGroup>
    </Section>
  )
}
