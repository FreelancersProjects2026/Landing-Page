import { useId } from 'react'
import type { Step } from '@modules/company-profile'

type ProcessStepProps = {
  step: Step
  index: number
  isActive: boolean
  onSelect: () => void
}

export function ProcessStep({
  step,
  index,
  isActive,
  onSelect,
}: ProcessStepProps) {
  const description = useId()
  return (
    <li className="relative pb-9 last:pb-0 pl-16 lg:pl-20 before:absolute before:left-5 before:top-10 before:bottom-0 before:w-px before:bg-blue-400/40 last:before:hidden">
      <h3 className="text-3xl lg:text-4xl">
        <button
          type="button"
          aria-pressed={isActive}
          aria-describedby={description}
          onClick={onSelect}
          className="group cursor-pointer text-left after:absolute after:inset-0 hover:text-blue-200 aria-pressed:text-blue-300 focus-visible:outline-offset-4 motion-safe:transition-colors"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-blue-400/50 tabular-nums text-sm tracking-normal group-hover:border-blue-200 group-aria-pressed:bg-blue-300 group-aria-pressed:text-slate-950 group-aria-pressed:ring-4 group-aria-pressed:ring-blue-400/20 motion-safe:transition-colors"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          {step.title}
        </button>
      </h3>
      <p
        id={description}
        className="mt-2 max-w-lg text-muted-foreground leading-relaxed"
      >
        {step.description}
      </p>
    </li>
  )
}
