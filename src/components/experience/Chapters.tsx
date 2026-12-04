import Link from "next/link";

import { timings, tracking } from "@/lib/fitx/knowledge";

import { FILM_COACHES, type FilmContent } from "./content";
import { HeroSlides } from "./HeroSlides";

/**
 * Text that plays over the film. Every chapter is a fixed, full-screen frame;
 * the frame loop in Experience.tsx fades frames (and their `data-sub` beats)
 * in and out from the same chapter time that drives the camera.
 *
 * `data-sub="center,width"` marks a beat inside a chapter: it is fully shown
 * when the chapter's local progress is within `width` of `center`.
 */

/** tel: link for a local Pakistani number (0322-… → +92322…). */
const telHref = (n: string) => `tel:${n.replace(/\D/g, "").replace(/^0/, "+92")}`;

const pad = (n: number) => String(n).padStart(2, "0");

function Tag({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <p className="film-mono flex items-center gap-3 text-[11px] text-white/60">
      <span className="text-accent">[ {pad(index)} ]</span>
      <span className="h-px w-8 bg-white/30" />
      <span data-scramble>{children}</span>
    </p>
  );
}

export const programBeat = (k: number) => 0.135 + k * 0.185;
export const coachBeat = (k: number) => 0.165 + k * 0.22;

export function Chapters({ content }: { content: FilmContent }) {
  const services = content.services.slice(0, 5);
  const coaches = content.coaches.slice(0, FILM_COACHES);
  const whatsapp = content.whatsapp.replace(/\D/g, "").replace(/^0(?=3)/, "92");
  const reviews = content.reviews;

  const studioRows = [
    content.studio.slice(0, Math.ceil(content.studio.length / 2)),
    content.studio.slice(Math.ceil(content.studio.length / 2)),
  ];

  return (
    <div className="film-frames">
      {/* 00 · Origin */}
      <section data-frame="0" className="film-frame" aria-label="FITX">
        <HeroSlides />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-10 px-5 pb-24 sm:px-10 md:flex-row md:items-end md:justify-between md:pb-24">
          <div>
            <Tag index={0}>Personal training gym · Sahiwal</Tag>
            <h1 className="film-display mt-5 type-hero">
              <span className="sr-only">FITX – personal training gym in Sahiwal: </span>
              <span className="block" data-scramble>
                The Most Premium
              </span>
              <span className="block text-accent" data-scramble>
                Training Center
              </span>
            </h1>
          </div>
          <div className="max-w-xs md:mb-16 md:text-right">
            <p className="text-sm leading-relaxed text-white/70">
              One-on-one coaching built around your body, your schedule and your goals.
            </p>
            <p className="film-mono mt-6 flex items-center gap-3 text-[11px] text-white/50 md:justify-end">
              <span className="film-scroll-cue" aria-hidden="true" />
              Scroll to enter
            </p>
          </div>
        </div>
      </section>

      {/* 01 · Forge */}
      <section data-frame="1" className="film-frame" aria-label="Disciplines">
        <div className="absolute left-5 top-28 sm:left-10">
          <Tag index={1}>The forge</Tag>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          {["Strength", "Boxing", "Yoga"].map((word, i) => (
            <h2
              key={word}
              data-sub={`${0.18 + i * 0.27},0.13`}
              className="film-display absolute type-statement"
            >
              {word}
            </h2>
          ))}
        </div>
        <p className="absolute bottom-24 left-1/2 w-[min(90vw,28rem)] -translate-x-1/2 text-center text-sm leading-relaxed text-white/70 md:bottom-14">
          Every session is programmed and tracked, so progress is never left to chance.
        </p>
      </section>

      {/* 02 · Programs */}
      <section data-frame="2" className="film-frame" aria-label="Programs">
        <div className="absolute left-5 top-28 sm:left-10">
          <Tag index={2}>What we do</Tag>
          {/* Fixed-width index column: the program titles start after it, so the
              two never sit on top of each other. */}
          <ol className="film-mono mt-8 hidden w-56 space-y-2 text-[11px] text-white/40 lg:block">
            {services.map((s, k) => (
              <li key={s.title} data-sub-highlight={`${programBeat(k)},0.0925`} className="flex gap-3 transition-colors">
                <span>{pad(k + 1)}</span>
                <span>{s.title}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="absolute inset-x-5 bottom-24 sm:left-10 sm:right-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 lg:left-[19rem]">
          {services.map((s, k) => (
            <article key={s.title} data-sub={`${programBeat(k)},0.06`} className="film-beat max-w-xl">
              <p className="film-mono text-[11px] text-accent">
                {pad(k + 1)} / {pad(services.length)}
              </p>
              <h2 className="film-display mt-3 type-title">{s.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70 md:text-base">{s.description}</p>
              <Link href={s.href} className="film-link mt-6">
                Explore program
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 03 · Studio */}
      <section data-frame="3" className="film-frame" aria-label="Inside FITX">
        <div className="absolute left-5 top-28 sm:left-10">
          <Tag index={3}>The studio</Tag>
        </div>
        <div className="absolute inset-x-5 top-36 sm:inset-x-10 md:top-40">
          <h2 className="film-display type-title">
            Inside <span className="text-accent">FITX</span>
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/70 md:text-base">
            The studio, the sessions and the community — straight from the floor.
          </p>
        </div>
        <div className="studio-strips" aria-label="Photos from the FITX studio">
          {studioRows.map((row, r) => (
            <div key={r} className="studio-row">
              {/* Each row is rendered twice so the loop is seamless. */}
              <div className={`studio-track ${r === 1 ? "is-reverse" : ""}`}>
                {[...row, ...row].map((photo, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={photo.src + i}
                    src={photo.src}
                    alt={
                      i < row.length
                        ? photo.transformation
                          ? "FITX client transformation"
                          : "Inside the FITX studio"
                        : ""
                    }
                    aria-hidden={i < row.length ? undefined : true}
                    loading="lazy"
                    className={`studio-photo ${photo.transformation ? "is-transformation" : ""}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <dl className="absolute inset-x-5 bottom-24 grid grid-cols-3 gap-4 sm:inset-x-10 md:bottom-14">
          {[
            ["500+", "Clients trained"],
            ["10", "Years coaching"],
            ["05", "Disciplines"],
          ].map(([n, label]) => (
            <div key={label} className="border-t border-white/20 pt-3">
              <dt className="film-mono text-[10px] text-white/50">{label}</dt>
              <dd className="film-display text-3xl md:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 04 · Coaches */}
      <section data-frame="4" className="film-frame" aria-label="Coaches">
        <div className="absolute left-5 top-28 sm:left-10">
          <Tag index={4}>Your coaches</Tag>
        </div>
        <div className="absolute inset-x-5 bottom-24 sm:left-10 sm:right-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2">
          {coaches.map((c, k) => (
            <article key={c.name + k} data-sub={`${coachBeat(k)},0.1`} className="film-beat max-w-md">
              <p className="film-mono text-[11px] text-accent">{c.role}</p>
              <h2 className="film-display mt-3 type-title">{c.name}</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">{c.bio}</p>
              <Link href={c.href} className="film-link mt-6">
                {c.href.startsWith("/trainers/") ? "View profile" : "Meet the team"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 05 · Progress */}
      <section data-frame="5" className="film-frame" aria-label="Progress tracking">
        <div className="absolute left-5 top-28 sm:left-10">
          <Tag index={5}>Progress</Tag>
        </div>
        <div className="absolute inset-x-5 bottom-16 max-w-2xl sm:bottom-20 sm:left-10 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
          <h2 className="film-display text-[clamp(2.5rem,5vw,4rem)]">
            <span className="block" data-scramble>
              Measured,
            </span>
            <span className="block text-accent" data-scramble>
              not guessed
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
            Phone-based body-composition tracking with progress graphs. We review your trends weekly or about every
            10 days and adjust your plan.
          </p>
          <ul className="film-mono mt-6 flex flex-wrap gap-2.5 text-xs text-accent sm:text-sm">
            {tracking.metrics.slice(0, 8).map((m) => (
              <li
                key={m}
                className="whitespace-nowrap rounded-full border border-accent/60 bg-accent/10 px-4 py-2 shadow-[0_0_18px_rgba(255,106,26,0.18)]"
              >
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-xl text-xs leading-relaxed text-white/60 sm:text-sm">{tracking.disclaimer}</p>
          <Link href="/transformations" className="film-link mt-6">
            See real transformations
          </Link>
        </div>
      </section>

      <section data-frame="6" className="film-frame" aria-label="Client reviews">
        <div className="absolute inset-x-4 top-20 bottom-20 flex flex-col justify-center gap-5 sm:inset-x-10 sm:gap-8 md:top-24 md:bottom-16">
          <div className="text-center">
            <div className="flex justify-center">
              <Tag index={6}>Client reviews</Tag>
            </div>
            <h2 className="film-display mt-4 type-heading">
              Real members. <span className="text-accent">Real results.</span>
            </h2>
          </div>
          <div className="mx-auto grid w-full max-w-6xl gap-2.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {reviews.map((review, i) => (
              <figure
                key={review.name}
                className={`film-glass h-full flex-col p-4 sm:flex sm:p-6 ${i > 1 ? "hidden" : "flex"}`}
              >
                <span className="film-display text-3xl leading-none text-accent">“</span>
                <blockquote className="mt-3 flex-1 whitespace-pre-line text-[12px] leading-relaxed text-white/75 sm:text-sm">
                  {review.text}
                </blockquote>
                <figcaption className="film-mono mt-5 border-t border-white/10 pt-3 text-[10px] uppercase tracking-wide text-white/55">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="text-center">
            <Link href="/success-stories" className="film-link">
              More client reviews
            </Link>
          </div>
        </div>
      </section>

      {/* 07 · Join */}
      <section data-frame="7" className="film-frame" aria-label="Start training">
        <div className="absolute inset-x-0 bottom-[20svh] flex flex-col items-center px-5 text-center [@media(min-width:48rem)_and_(min-height:760px)]:bottom-[15rem]">
          <Tag index={7}>Your move</Tag>
          <h2 className="film-display mt-5 type-title">
            <span className="block" data-scramble>
              Start
            </span>
            <span className="block text-accent" data-scramble>
              training
            </span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="film-btn film-btn-hot">
              Book a consultation
            </Link>
            {content.phones.slice(0, 2).map((n) => (
              <a key={n} href={telHref(n)} className="film-btn">
                Call {n}
              </a>
            ))}
            {whatsapp ? (
              <a href={`https://wa.me/${whatsapp}`} className="film-btn" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            ) : null}
          </div>
          <nav
            aria-label="Pages"
            className="film-mono mt-5 flex max-w-2xl flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-white/55"
          >
            {content.nav.map((n) => (
              <Link key={n.href} href={n.href} className="transition hover:text-accent">
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="film-mono mt-5 max-w-[26rem] text-[11px] leading-relaxed text-white/55">
            Designed &amp; developed by{" "}
            <a href="https://rafey.me" target="_blank" rel="noopener" className="text-white/85 underline-offset-4 hover:text-accent hover:underline">
              Xast Solutions
            </a>
          </p>
        </div>
        {/* Address/timings only show where the join copy has been lifted clear of them. */}
        <footer className="absolute inset-x-5 bottom-16 hidden gap-6 text-sm text-white/80 sm:left-10 sm:right-28 md:grid-cols-4 [@media(min-width:48rem)_and_(min-height:760px)]:grid">
          <p>
            <span className="footer-label mb-1 block">Visit</span>
            {content.address}
            <span className="mt-1 block text-white/60">Sat–Thu · Friday closed</span>
          </p>
          {(["Male", "Female", "Family"] as const).map((group) => (
            <p key={group}>
              <span className="footer-label mb-1 block">{group === "Family" ? "Family Hour" : `${group} sessions`}</span>
              {timings
                .filter((t) => t.group === group)
                .map((t) => `${t.start} – ${t.end}`)
                .join(" · ")}
            </p>
          ))}
        </footer>
      </section>
    </div>
  );
}
