'use client'

import { ExternalLink } from 'lucide-react'
import type { PortfolioProject } from '@/lib/projects'

interface ProjectsSectionProps {
  projects: PortfolioProject[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="space-y-8">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white md:text-3xl">Other Projects</h2>
        <div className="mb-5 h-1 w-16 rounded-full bg-white" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="h-full min-w-0 rounded-lg border border-border p-4 transition-all hover:border-foreground/50 hover:bg-muted/30 md:p-6"
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title}`}
                  className="shrink-0 text-muted-foreground transition-colors hover:text-white"
                >
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded border border-border/50 bg-muted px-2 py-1 text-xs font-medium text-foreground/70"
                >
                  {technology}
                </span>
              ))}
            </div>

            <ul className="space-y-2">
              {project.description.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
