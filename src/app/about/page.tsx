import { siteConfig } from "@/data/site";

import { Container } from "@/components/ui/container";

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-5xl">
          <h1 className="font-display text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
            {siteConfig.about.intro}
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-white/[0.68] sm:text-lg">
            {siteConfig.about.body}
          </p>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section aria-labelledby="work-experience-heading">
            <h2
              className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]"
              id="work-experience-heading"
            >
              Work Experience
            </h2>
            <div className="mt-8 space-y-10">
              {siteConfig.experience.map((item) => (
                <article key={`${item.period}-${item.title}`}>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/[0.42]">
                    {item.period}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/[0.54]">{item.company}</p>
                  <p className="mt-4 text-sm leading-7 text-white/[0.66]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="focus-areas-heading">
            <h2
              className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]"
              id="focus-areas-heading"
            >
              Focus Areas
            </h2>
            <div className="mt-8 space-y-10">
              {siteConfig.focusAreas.map((item) => (
                <article key={item.title}>
                  <h3 className="font-display text-2xl text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/[0.66]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}
