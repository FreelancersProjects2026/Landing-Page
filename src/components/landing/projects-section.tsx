'use client'

import {
  ArrowUpRight,
  Bus,
  Plus,
  ReceiptText,
  ShoppingBasket,
  Sprout,
} from 'lucide-react'
import type { Project } from '@modules/company-profile'
import { externalLinkProps } from './external-link'
import { sectionIds } from './section-ids'
import { revealClass, useInView } from './use-in-view'

type ProjectsSectionProps = {
  label: string
  title: string
  items: readonly Project[]
}
const symbols = [Sprout, Bus, ReceiptText, ShoppingBasket]

function ProjectTitle({ project }: { project: Project }) {
  if (!project.shortName) return <h3>{project.name}</h3>
  return (
    <details>
      <summary>
        <h3>
          {project.shortName}
          <Plus size={22} aria-hidden />
        </h3>
      </summary>
      <div className="mt-4 text-blue-200">
        <p>{project.name}</p>
        {project.nameTranslation && <p lang="en">{project.nameTranslation}</p>}
      </div>
    </details>
  )
}

function ProjectRow({
  project,
  index,
  visible,
}: {
  project: Project
  index: number
  visible: boolean
}) {
  const Icon = symbols[index] ?? Plus
  return (
    <article
      className={`group transition-[opacity,translate] duration-700 ${revealClass(visible, 'translate-y-4')}`}
    >
      <Icon
        aria-hidden
        strokeWidth={1.35}
        className="mt-1 size-7 text-blue-300 transition-transform duration-700 ease-out group-hover:scale-105 md:size-9"
      />
      <div>
        <ProjectTitle project={project} />
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-slate-300 md:text-lg">
          {project.description}
        </p>
        {project.link && (
          <a
            className="mt-5 inline-flex items-center gap-2 text-blue-300 hover:text-white hover:underline underline-offset-4"
            href={project.link.url}
            {...externalLinkProps}
          >
            {project.link.label}
            <ArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </div>
    </article>
  )
}

function OrbitLines() {
  return (
    <svg
      viewBox="0 0 320 110"
      aria-hidden
      className="project-orbit"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
    >
      {Array.from({ length: 25 }, (_, i) => (
        <ellipse
          key={i}
          cx={64 + i * 8}
          cy="55"
          rx="56"
          ry="18"
          transform={`rotate(${i * 4 - 48} ${64 + i * 8} 55)`}
        />
      ))}
    </svg>
  )
}

export function ProjectsSection({ title, items }: ProjectsSectionProps) {
  const { ref, isVisible } = useInView<HTMLElement>(0.1)
  return (
    <section
      id={sectionIds.projects}
      ref={ref}
      aria-labelledby="proyectos-titulo"
    >
      <div className="project-index mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="project-intro">
          <div
            className={`transition-[opacity,translate] duration-700 ${revealClass(isVisible, 'translate-y-8')}`}
          >
            <h2 id="proyectos-titulo">
              {title}
              <OrbitLines />
            </h2>
          </div>
        </div>
        <div className="project-list">
          {items.map((project, index) => (
            <ProjectRow
              key={project.name}
              project={project}
              index={index}
              visible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
