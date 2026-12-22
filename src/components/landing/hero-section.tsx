import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import type { LandingContent, Locale } from '@modules/company-profile'
import { externalLinkProps } from './external-link'
import { HeroPetals } from './hero-petals'
import { RotatingSlogan } from './rotating-slogan'
import { sectionIds } from './section-ids'

const entrance =
  'motion-safe:animate-in slide-in-from-bottom-4 duration-1000 fill-mode-both'
const action =
  'group inline-flex items-center justify-center rounded-full gap-2 sm:gap-4 h-12 sm:h-14 px-4 sm:px-7 font-medium text-sm sm:text-base transition-[translate,background-color] hover:-translate-y-1'

type HeroProps = {
  hero: LandingContent['hero']
  whatsappUrl: string
  locale?: Locale
}

function Horizon() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      <img
        src="/hero/hero.webp"
        srcSet="/hero/hero-960.webp 960w, /hero/hero.webp 1672w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_33%,#04071077,transparent_45%)]" />
      <HeroPetals />
    </div>
  )
}

export function HeroSection({ hero, whatsappUrl, locale = 'es' }: HeroProps) {
  const split = hero.heading.indexOf('software') + 'software'.length
  return (
    <section
      id={sectionIds.home}
      aria-labelledby="inicio-titulo"
      className="relative isolate min-h-[max(100svh,700px)] overflow-hidden text-center text-white flex flex-col justify-center pb-[19svh]"
    >
      <Horizon />
      <div className="relative mt-12 px-3">
        <div className={entrance}>
          <h1
            id="inicio-titulo"
            className="mx-auto w-full max-w-6xl font-[550] tracking-[-.065em] leading-[1.04] text-[min(9vw,9.8svh,6.5rem)] whitespace-nowrap"
          >
            {hero.heading.slice(0, split)}{' '}
            <span className="block bg-linear-to-r from-[#b0d5ff] via-[#70b1ff] to-[#9ccaff] text-transparent bg-clip-text pb-[.09em]">
              {hero.heading.slice(split + 1)}
            </span>
          </h1>
        </div>
        <p
          className={`${entrance} mt-5 text-base sm:text-xl text-[#c0ccdf] text-balance leading-relaxed`}
        >
          <RotatingSlogan slogan={hero.slogan} words={hero.sloganWords} />.
        </p>
        <p
          className={`${entrance} text-base sm:text-xl text-[#c0ccdf] text-balance leading-relaxed`}
        >
          {hero.subtitle}
        </p>
        <div className="mt-8 flex justify-center gap-2 sm:gap-4">
          <a
            href={whatsappUrl}
            {...externalLinkProps}
            className={`${action} bg-[#87bfff] text-[#04132a] hover:bg-blue-200`}
          >
            {hero.cta}
            <ArrowUpRight size={19} aria-hidden />
          </a>
          <a
            href={`#${sectionIds.projects}`}
            className={`${action} border border-white/30 bg-[#0b172c]/80 text-white hover:bg-[#1f385c]`}
          >
            {locale === 'es' ? 'Ver proyectos' : 'View projects'}
            <ArrowDown size={17} aria-hidden />
          </a>
        </div>
      </div>
      <a
        className="absolute bottom-8 self-center text-sm flex flex-col items-center gap-2 text-blue-100 hover:text-white"
        href={`#${sectionIds.services}`}
      >
        {locale === 'es' ? 'Explorar' : 'Explore'}
        <ChevronDown size={20} className="motion-safe:animate-bounce" />
      </a>
    </section>
  )
}
