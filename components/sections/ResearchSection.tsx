'use client'

import { ExternalLink } from 'lucide-react'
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

      <div className="flex w-full flex-col gap-5">
        {areas.map((area) => (
          <article key={area.title} className="w-full rounded-lg border border-border p-5 md:p-7">
            <div className="mb-5">
              <h3 className="text-xl font-semibold text-white md:text-2xl">{area.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{area.subtitle}</p>
            </div>

            <div className="divide-y divide-border">
              {area.entries.map((paper) => (
                <details key={paper.title} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-sm text-left marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span>
                      <span className="block font-medium leading-relaxed text-foreground">{paper.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {paper.authors} <span aria-hidden="true">·</span> {paper.publication}
                      </span>
                    </span>
                    <span className="mt-1 shrink-0 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                      {paper.type}
                    </span>
                  </summary>
                  <div className="mt-3 max-w-3xl pl-0 sm:pl-1">
                    <p className="text-sm leading-relaxed text-muted-foreground">{paper.description}</p>
                    {paper.url && (
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        Read {paper.type.toLowerCase()}
                        <ExternalLink aria-hidden="true" className="h-4 w-4" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
