'use client'

import { ExternalLink } from 'lucide-react'
import type { PortfolioProject } from '@/lib/projects'

interface FeaturedProjectsSectionProps {
  projects: PortfolioProject[]
}

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  return (
    <section id="featured-projects" className="w-full space-y-8">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white md:text-3xl">Featured Projects</h2>
        <div className="mb-5 h-1 w-16 rounded-full bg-white" />
      </div>

      <div className="flex w-full flex-col gap-5">
        {projects.map((project) => (
          <article
            key={project.title}
            className="w-full rounded-lg border border-border p-5 transition-colors hover:border-foreground/50 hover:bg-muted/30 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-white md:text-2xl">{project.title}</h3>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="shrink-0 text-muted-foreground transition-colors hover:text-white"
                >
                  <ExternalLink aria-hidden="true" className="h-5 w-5" />
                </a>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded border border-border/50 bg-muted px-2 py-1 text-xs font-medium text-foreground/70"
                >
                  {technology}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-3">
              {project.description.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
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
