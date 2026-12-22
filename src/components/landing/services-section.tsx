'use client'

import { useState } from 'react'
import { ArrowRight, Bean } from 'lucide-react'
import type { LandingContent } from '@modules/company-profile'
import { sectionIds } from './section-ids'
import { OrderReceipt } from './order-receipt'
import './services.css'

type Props = LandingContent['services'] & { label: string }

export function ServicesSection({ title, intro, items, label, ticket }: Props) {
  const [selected, select] = useState(0)
  return (
    <section id={sectionIds.services} aria-labelledby="servicios-titulo">
      <div className="order-demo mx-auto grid grid-flow-dense max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <h2 id="servicios-titulo">
            {title}
            <Bean
              aria-hidden
              className="ml-3 inline-block size-[.65em] text-blue-300"
            />
          </h2>
          <p className="my-7 max-w-lg text-lg leading-relaxed text-slate-300">
            {intro}
          </p>
          <div role="group" aria-label={label} className="order-steps">
            {items.map(({ title, description }, index) => (
              <article key={title} aria-labelledby={`order-step-${index}`}>
                <h3 id={`order-step-${index}`}>
                  <button
                    type="button"
                    aria-controls="order-slip"
                    aria-pressed={selected === index}
                    onClick={() => select(index)}
                  >
                    {title}
                    <ArrowRight aria-hidden size={20} />
                  </button>
                </h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
        {items[selected] && (
          <OrderReceipt
            receipt={items[selected].receipt}
            labels={ticket}
            index={selected}
            count={items.length}
            select={select}
          />
        )}
      </div>
    </section>
  )
}
