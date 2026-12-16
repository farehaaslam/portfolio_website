'use client'

export function AboutMeSection() {
  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">About Me</h2>
                      <div className="h-1 w-16 bg-white rounded-full mb-5" />

        <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-md">
          <p>
            Hello! I&apos;m Fareha Aslam, a final-year Computer Engineering student at Jamia Millia Islamia.
          </p>
          <p>
            I&apos;m genuinely fascinated by AI and the idea that we can teach machines to exhibit something resembling human intelligence through mathematics. I love diving deep into how things work under the hood, especially Transformers. It&apos;s fascinating to me how tweaking an architecture, changing an attention mechanism, or rethinking how information is represented can unlock entirely new possibilities.
          </p>
          <p>
            The idea that a mechanism called attention could reshape how machines understand language, see images, interpret videos, and so much more still amazes me. Maybe, in the end, Attention Is All We Needed.
          </p>
          <p>
            I&apos;m here to explore, experiment, read research, build things, and understand just how far these ideas can go.
          </p>
        </div>
      </div>

    </section>
  )
}
