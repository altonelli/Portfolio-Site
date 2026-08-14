import { INSTAGRAM_URL, site } from '@/lib/site-content'

const rows = [
  { no: '01', key: 'career' },
  { no: '02', key: 'next' },
  { no: '03', key: 'photography' },
] as const

export function TemplateGridIndex({ palette }: { palette: string }) {
  const [career, next, photo] = site.sections
  const bodies: Record<string, (typeof site.sections)[number]> = {
    career,
    next,
    photography: photo,
  }

  return (
    <div
      className={`${palette} min-h-screen bg-background px-4 py-10 font-sans text-foreground md:px-8 md:py-16`}
    >
      <div className="mx-auto w-full max-w-4xl border border-border">
        {/* Masthead */}
        <header className="flex flex-col gap-6 border-b border-border p-6 md:flex-row md:items-end md:justify-between md:p-10">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-accent">{site.greeting}</p>
            <h1 className="text-balance font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
              {site.name}
            </h1>
          </div>
          <div className="flex shrink-0 flex-col gap-1 text-xs uppercase tracking-[0.22em] text-muted-foreground md:text-right">
            <span>{site.location}</span>
            <span>{site.year}</span>
          </div>
        </header>

        {/* Intro spanning full width */}
        <p className="border-b border-border p-6 text-pretty text-lg leading-relaxed text-muted-foreground md:p-10">
          {site.intro}
        </p>

        {/* Ledger rows: gutter number + hanging content */}
        <div>
          {rows.map((row, i) => {
            const section = bodies[row.key]
            return (
              <section
                key={row.key}
                className={`flex gap-5 p-6 md:gap-10 md:p-10 ${
                  i < rows.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <span className="shrink-0 font-serif text-sm text-accent">{row.no}</span>
                <div className="flex-1">
                  <h2 className="font-serif text-xl tracking-tight">{section.label}</h2>
                  <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                    {section.body}
                  </p>
                  {row.key === 'photography' && (
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-2 border border-border px-5 py-2.5 text-sm transition-colors hover:bg-accent hover:text-[color:var(--background)]"
                    >
                      View on Instagram
                    </a>
                  )}
                </div>
              </section>
            )
          })}
        </div>

        {/* Footer */}
        <footer className="flex flex-wrap items-center gap-x-2 border-t border-border p-6 text-sm text-muted-foreground md:p-10">
          <span className="font-serif tracking-tight text-foreground">Thank you for visiting.</span>
          <span>
            &mdash; {site.name}, {site.year}. More to come.
          </span>
        </footer>
      </div>
    </div>
  )
}
