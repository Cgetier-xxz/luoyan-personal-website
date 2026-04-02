import { siteConfig } from "@/data/site";

import { Container } from "@/components/ui/container";

export default function ProfilePage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-5xl">
          <p className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]">
            Profile
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
            {siteConfig.about.intro}
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-white/[0.68] sm:text-lg">
            {siteConfig.about.body}
          </p>
        </div>

        <div className="mt-20 grid gap-12 border-t border-line pt-10 lg:grid-cols-3">
          <article>
            <p className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]">
              Current
            </p>
            <p className="mt-5 text-xl text-foreground">
              {siteConfig.home.current}
            </p>
          </article>

          <article>
            <p className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]">
              Role
            </p>
            <p className="mt-5 text-xl text-foreground">{siteConfig.role}</p>
          </article>

          <article>
            <p className="display-kicker text-[0.68rem] font-semibold uppercase text-white/[0.44]">
              Location
            </p>
            <p className="mt-5 text-xl text-foreground">{siteConfig.location}</p>
          </article>
        </div>
      </Container>
    </section>
  );
}
