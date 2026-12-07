import Image from "next/image";
import { Google, Instagram } from "react-bootstrap-icons";

import Action from "@/components/ui/action";
import ScrollRevealInit from "@/components/ui/scroll-reveal-init";

type Testimonial = {
  quote: string;
  name: string;
  location: string;
  tag: string;
};

// Add real client reviews here as they come in; the reviews grid appears
// automatically once there is at least one. Empty until then on purpose.
const TESTIMONIALS: Testimonial[] = [];

export default function TestimonialsPage() {
  return (
    <>
      <ScrollRevealInit />

      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-mvcb-black">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/projects/porch-house-front.webp"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-mvcb-black/70" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col px-8 py-20 sm:px-12 lg:px-16 md:py-28">
          <h1 className="text-4xl font-extrabold tracking-[-0.02em] uppercase text-white sm:text-5xl md:text-6xl">
            Client Testimonials
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
            Real reviews from our clients show up here as they come in.
          </p>
        </div>
      </section>

      {/* REVIEWS GRID (only once real reviews exist) */}
      {TESTIMONIALS.length > 0 && (
        <section className="py-10 md:py-16">
          <div className="mx-auto max-w-6xl px-8 sm:px-12 lg:px-16">
            <div className="grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  data-reveal
                  className="flex h-full flex-col  border border-mvcb-line bg-background p-6"
                >
                  <blockquote className="flex-1 text-sm leading-relaxed text-mvcb-black">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-mvcb-black">
                      {testimonial.name}
                    </span>
                    <span className="block text-muted-foreground">
                      {testimonial.location}
                    </span>
                    <span className="mt-1 block text-xs font-bold tracking-[0.1em] text-mvcb-orange uppercase">
                      {testimonial.tag}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SOCIAL PROOF */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col gap-6 bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-3xl">
            Worked With Us?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-neutral-400">
            A Google review takes a minute and helps the next homeowner pick a
            contractor. You can also follow new projects on Instagram.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Action href="https://www.google.com/search?q=MV+Custom+Builders+Belleville+NJ+reviews">
              <Google className="h-4 w-4" aria-hidden="true" />
              Leave a Google review
            </Action>
            <Action
              href="https://www.instagram.com/mv_custom_builders"
              variant="secondary"
              tone="dark"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow on Instagram
            </Action>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-5xl">
            Planning a Renovation?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
            Tell us about your project and we&apos;ll walk you through scope and
            pricing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Action href="/contact" size="lg" withArrow>
              Get a free quote
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
