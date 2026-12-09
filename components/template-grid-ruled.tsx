import { EtsyIcon, InstagramIcon } from '@/components/icons'
import { ETSY_URL, INSTAGRAM_URL, site } from '@/lib/site-content'

export function TemplateGridRuled({
  palette,
  spacious = false,
}: {
  palette: string
  spacious?: boolean
}) {
  const [career, next, photo] = site.sections

  return (
    <div
      className={`${palette} min-h-screen bg-background font-sans text-foreground ${
        spacious ? 'px-6 py-16 md:px-20 md:py-28' : 'px-4 py-10 md:px-8 md:py-16'
      }`}
    >
      <div className="mx-auto w-full max-w-5xl border-t border-border">
        {/* Intro row */}
        <section className="border-b border-border py-10 md:py-14">
          <div className="mb-8 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {site.location}
            </span>
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {site.year}
            </span>
          </div>
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-accent">{site.greeting}</p>
          <h1 className="max-w-3xl text-balance font-serif text-4xl leading-[1.08] tracking-tight md:text-6xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {site.intro}
          </p>
        </section>

        {/* Career + What's next — two columns split by a vertical rule */}
        <div className="grid grid-cols-1 border-b border-border md:grid-cols-2">
          <section
            className={`border-b border-border py-10 md:border-b-0 md:border-r ${
              spacious ? 'md:pr-16 md:pb-16' : 'md:pr-10'
            }`}
          >
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">01</p>
            <h2 className="font-serif text-xl tracking-tight">{career.label}</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{career.body}</p>
          </section>
          <section className={`py-10 ${spacious ? 'md:pl-16' : 'md:pl-10'}`}>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-accent">02</p>
            <h2 className="font-serif text-xl tracking-tight">{next.label}</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{next.body}</p>
          </section>
        </div>

        {/* Photography row */}
        <section className="flex flex-col gap-10 border-b border-border py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">03</p>
            <h2 className="font-serif text-xl tracking-tight">{photo.label}</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{photo.body}</p>
          </div>
          <div className="flex flex-shrink-0 items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center border border-border transition-colors hover:bg-accent hover:text-[color:var(--background)]"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={ETSY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy on Etsy"
              className="inline-flex h-11 items-center justify-center border border-border px-4 transition-colors hover:bg-accent hover:text-[color:var(--background)]"
            >
              <EtsyIcon className="h-4 w-auto" />
            </a>
          </div>
        </section>

        {/* Footer row */}
        <footer className="flex flex-wrap items-center gap-x-2 py-8 text-sm text-muted-foreground">
          <span className="font-serif tracking-tight text-foreground">Thank you for visiting.</span>
          <span>
            &mdash; {site.name}, {site.year}. More to come.
          </span>
        </footer>
      </div>
    </div>
  )
}
