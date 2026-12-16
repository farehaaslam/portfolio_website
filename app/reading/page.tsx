import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Research & Reading | Fareha Aslam',
  description: 'Notes and reflections on research papers read by Fareha Aslam.',
}

interface ReadingEntry {
  title: string
  authors: string
  publication: string
  problem: string
  contributions: string[]
  architecture: string
  learning: string
  observations: string
}

const readingEntries: ReadingEntry[] = [
  {
    title: 'Paper title goes here',
    authors: 'Author names',
    publication: 'Conference or journal name, year',
    problem:
      'Placeholder: describe the challenge this paper addresses and why it matters.',
    contributions: [
      'Placeholder: summarize the paper’s first main contribution.',
      'Placeholder: add another key result, method, or dataset.',
    ],
    architecture:
      'Placeholder: explain the approach in your own words, from inputs through the major components to the output.',
    learning:
      'Placeholder: note the idea, technique, or perspective you learned from this paper.',
    observations:
      'Placeholder: add your critique, questions, or an implementation you tried.',
  },
  {
    title: 'Another paper title goes here',
    authors: 'Author names',
    publication: 'Conference or journal name, year',
    problem:
      'Placeholder: explain the problem setting, who it affects, and what existing approaches miss.',
    contributions: [
      'Placeholder: describe a novel idea or improvement introduced by the authors.',
      'Placeholder: summarize the evidence or evaluation that supports their claims.',
    ],
    architecture:
      'Placeholder: walk through the system design or model components without copying the paper’s wording.',
    learning:
      'Placeholder: capture your main takeaway and how it connects to your interests.',
    observations:
      'Placeholder: record limitations you noticed or ideas for reproducing and extending the work.',
  },
]

export default function ReadingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="mx-auto max-w-4xl px-6 pt-28 pb-16 md:px-8">
        <header className="mb-10">
          <a
            href="/"
            className="mb-6 inline-flex text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to portfolio
          </a>
          <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
            Research &amp; Reading
          </h1>
          <div className="mb-5 h-1 w-16 rounded-full bg-white" />
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Notes on papers I’ve been reading: the problems they tackle, how
            their approaches work, and what I take away from them.
          </p>
        </header>

        <div className="space-y-6">
          {readingEntries.map((entry) => (
            <article
              key={entry.title}
              className="space-y-6 rounded-lg border border-border bg-background/50 p-5 md:p-7"
            >
              <header className="border-b border-border pb-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Paper notes
                </p>
                <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                  {entry.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {entry.authors} <span aria-hidden="true">·</span>{' '}
                  {entry.publication}
                </p>
              </header>

              <section>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  What problem does it solve?
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {entry.problem}
                </p>
              </section>

              <section>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  Key contributions
                </h3>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {entry.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  Architecture in my own words
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {entry.architecture}
                </p>
              </section>

              <section>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  What I learned
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {entry.learning}
                </p>
              </section>

              <section>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  Observations &amp; implementation
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {entry.observations}
                </p>
              </section>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
