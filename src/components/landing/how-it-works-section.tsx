'use client'

import { useState } from 'react'
import type { Step } from '@modules/company-profile'
import { ProcessStep } from './process-step'
import { sectionIds } from './section-ids'
import { useInView } from './use-in-view'

type HowItWorksSectionProps = {
  label: string
  title: string
  steps: readonly Step[]
  differentiatorsTitle: string
  differentiators: readonly string[]
}

export function HowItWorksSection({
  label,
  title,
  steps,
  differentiatorsTitle,
  differentiators,
}: HowItWorksSectionProps) {
  const [activeStep, setActiveStep] = useState(0)
  const { ref: sectionRef, isVisible } = useInView<HTMLElement>(0.1)

  return (
    <section
      id={sectionIds.process}
      aria-labelledby={`${sectionIds.process}-titulo`}
      ref={sectionRef}
      className="overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-flow-dense lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-2">
            <div
              className={`motion-safe:transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}
            >
              <span className="inline-block text-sm font-mono mb-5">
                {label}
              </span>
            </div>

            <h2
              id={`${sectionIds.process}-titulo`}
              aria-label={title}
              className={`w-full max-w-6xl motion-safe:transition-all duration-700 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-16 opacity-0'
              }`}
            >
              {title.split(' ').map((word, i) => (
                <span data-word key={i}>
                  {i > 0 ? ' ' : ''}
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <div
            className={`relative hidden lg:block h-[30rem] overflow-hidden motion-safe:transition-opacity duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src="/ComoTrabajamos/como-trabajamos.webp"
              srcSet="/ComoTrabajamos/como-trabajamos-640.webp 640w, /ComoTrabajamos/como-trabajamos.webp 1212w"
              sizes="(min-width: 1024px) 600px, 300px"
              width={1212}
              height={1298}
              alt=""
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="absolute bottom-0 left-0 w-full h-full object-contain object-bottom"
            />
          </div>
          <ol aria-label={label}>
            {steps.map((step, index) => (
              <ProcessStep
                key={step.title}
                step={step}
                index={index}
                isActive={activeStep === index}
                onSelect={() => setActiveStep(index)}
              />
            ))}
          </ol>
        </div>
        <div className="mt-14 border-t border-white/20 pt-8 grid grid-flow-dense lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <span className="text-sm font-mono">{differentiatorsTitle}</span>
          </div>
          <ul className="lg:col-span-8 grid grid-flow-dense md:grid-cols-2 gap-6">
            {differentiators.map((differentiator) => (
              <li
                key={differentiator}
                className="text-lg lg:text-xl leading-snug border-l-2 border-blue-400 pl-5"
              >
                {differentiator}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
