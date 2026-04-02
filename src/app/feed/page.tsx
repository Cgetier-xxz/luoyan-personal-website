import Image from "next/image";

import { feedItems } from "@/data/feed";

import { Container } from "@/components/ui/container";

export default function FeedPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
            A collection of archived projects, unused concepts, and visual experiments.
          </h1>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {feedItems.map((item) => (
            <article key={`${item.title}-${item.year}`} className="space-y-4">
              <div className="overflow-hidden rounded-[1.5rem] border border-line">
                <Image
                  alt={item.title}
                  className="block aspect-[4/5] h-full w-full object-cover"
                  src={item.cover}
                  width={1200}
                  height={1500}
                />
              </div>
              <div>
                <h2 className="text-lg text-foreground">{item.title}</h2>
                <p className="mt-1 text-sm text-white/[0.54]">{item.year}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
