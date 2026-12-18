'use client'

import { ChevronDown, ExternalLink } from 'lucide-react'
import type { ResearchArea } from '@/lib/research'

interface ResearchSectionProps {
  areas: ResearchArea[]
}

export function ResearchSection({ areas }: ResearchSectionProps) {
  return (
    <section id="research" className="w-full space-y-8">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-white text-balance md:text-3xl">
          Areas of Interest — Research &amp; Reading
        </h2>
        <div className="mb-5 h-1 w-16 rounded-full bg-white" />
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Topics I&apos;m exploring through research papers and books, from efficient inference to multimodal and video understanding.
        </p>
      </div>

      <div className="flex w-full flex-col gap-4">
        {areas.map((area) => (
          <details key={area.title} className="group w-full rounded-lg border border-border p-5 md:p-7">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span>
                <span className="block text-xl font-semibold text-foreground md:text-2xl">{area.title}</span>
                <span className="mt-2 block max-w-3xl text-sm leading-relaxed text-muted-foreground">{area.subtitle}</span>
                <span className="mt-3 block text-xs font-medium text-muted-foreground">
                  {area.entries.length} {area.entries.length === 1 ? 'reading' : 'readings'}
                </span>
              </span>
              <ChevronDown aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>

            <div className="mt-5 divide-y divide-border border-t border-border">
              {area.entries.map((paper) => (
                <article key={paper.title} className="py-4 first:pt-5 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-medium leading-relaxed text-foreground">{paper.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {paper.authors} <span aria-hidden="true">·</span> {paper.publication}
                      </p>
                    </div>
                    <span className="mt-1 shrink-0 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                      {paper.type}
                    </span>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{paper.description}</p>
                  {paper.url && (
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      Read {paper.type.toLowerCase()}
                      <ExternalLink aria-hidden="true" className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
