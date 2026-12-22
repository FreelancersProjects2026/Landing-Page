import { ArrowUpRight } from 'lucide-react'
import type { TeamMember } from '@modules/company-profile'
import { sectionIds } from './section-ids'
import './team.css'

type TeamSectionProps = {
  label: string
  title: string
  intro: string
  members: readonly TeamMember[]
}

function Profile({ member }: { member: TeamMember }) {
  return (
    <article className="group flex flex-col border-t border-white/20 pt-6 focus-within:border-blue-300 hover:border-blue-300">
      <span
        aria-hidden="true"
        className="team-initial"
        data-letter={member.name[0]}
      >
        {member.name[0]}
      </span>
      <h3 className="text-2xl lg:text-[clamp(1.5rem,2.1vw,2rem)]">
        {member.name}
      </h3>
      <p className="mt-3 max-w-md flex-1 leading-relaxed text-muted-foreground">
        {member.role}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6">
        {member.links.map(({ label, url }) => (
          <a
            key={url}
            href={url}
            aria-label={`${label}: ${member.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-blue-300 hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {label}
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        ))}
      </div>
    </article>
  )
}

export function TeamSection({
  label,
  title,
  intro,
  members,
}: TeamSectionProps) {
  return (
    <section id={sectionIds.team} aria-labelledby={`${sectionIds.team}-titulo`}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <span className="font-mono text-sm">{label}</span>
        <div className="mt-5 grid grid-flow-dense items-end gap-6 lg:grid-cols-3 lg:gap-12">
          <h2
            id={`${sectionIds.team}-titulo`}
            className="max-w-[20ch] lg:col-span-2"
          >
            {title}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>
        </div>
        <div className="team-lineup mt-12 grid grid-flow-dense gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {members.map((member) => (
            <Profile key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}
