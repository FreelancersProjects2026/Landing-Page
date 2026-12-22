import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Clock,
  PackageCheck,
  CircleCheck,
  ChartColumn,
} from 'lucide-react'
import type { LandingContent, Service } from '@modules/company-profile'

type Props = {
  receipt: Service['receipt']
  labels: LandingContent['services']['ticket']
  index: number
  count: number
  select: (index: number) => void
}
const icons = {
  order: Clock,
  pickup: PackageCheck,
  payment: CircleCheck,
  closing: ChartColumn,
}

function CoffeeHills() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 76"
      className="w-full text-[#22599e]"
      stroke="currentColor"
      fill="none"
    >
      <circle cx="204" cy="28" r="19" fill="currentColor" />
      {Array.from({ length: 13 }, (_, i) => (
        <path
          key={i}
          transform={`translate(0 ${i * 3})`}
          d="M0 42 Q42 4 86 29 T175 44 Q230 21 300 42"
        />
      ))}
      <path fill="#f8fbff" d="M0 55Q70 79 129 38T300 58V76H0Z" />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          transform={`translate(0 ${i * 4})`}
          d="M0 55Q70 79 129 38T300 58"
        />
      ))}
    </svg>
  )
}

function TicketControls({
  labels,
  index,
  count,
  select,
}: Omit<Props, 'receipt'>) {
  const last = index === count - 1
  const NextIcon = last ? RotateCcw : ArrowRight
  return (
    <div className="ticket-actions">
      <button
        type="button"
        aria-label={labels.previous}
        disabled={!index}
        onClick={() => select(index - 1)}
      >
        <ArrowLeft aria-hidden size={18} />
      </button>
      <span className="tabular-nums">
        {index + 1} / {count}
      </span>
      <button type="button" onClick={() => select(last ? 0 : index + 1)}>
        {last ? labels.restart : labels.next}
        <NextIcon aria-hidden size={17} />
      </button>
    </div>
  )
}

export function OrderReceipt({ receipt, ...controls }: Props) {
  const Icon = icons[receipt.kind]
  const { labels } = controls
  return (
    <div className="order-stage lg:col-span-7">
      <div className="order-paper">
        <div id="order-slip" role="status" aria-atomic="true">
          <CoffeeHills />
          <div
            className="order-print"
            data-kind={receipt.kind}
            key={receipt.time}
          >
            <div className="flex justify-between items-center gap-2 font-semibold tracking-tight text-xl">
              <span>
                {receipt.kind === 'closing' ? labels.closing : labels.order}
              </span>
              <time>{receipt.time}</time>
            </div>
            <strong>
              <Icon size={16} aria-hidden />
              {receipt.status}
            </strong>
            <dl>
              {receipt.lines.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <TicketControls {...controls} />
      </div>
    </div>
  )
}
