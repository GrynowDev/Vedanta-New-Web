"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Reveal, Overline } from "../components/Reveal";
import {
  CONTACT,
  MEDIA,
  BROCHURE,
  WELLNESS_PROGRAMS,
  WELLNESS_FACILITIES,
  WELLNESS_SUITS,
  WELLNESS_FAQS,
  DAY_TIMELINE,
  TESTIMONIALS,
} from "../data";

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-gold/15">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="font-serif-display text-xl font-light text-ivory sm:text-2xl">
          {item.q}
        </span>
        <ChevronDown
          className={`mt-1 h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.6}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 font-body text-base font-light leading-relaxed text-ivory/65">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Wellness() {
  const heroRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const waLink = `https://wa.me/${CONTACT.whatsapp}`;
  const reviews = TESTIMONIALS.filter((r) =>
    ["Wellness Traveller", "Returning Guest", "Design Writer"].includes(r.role)
  ).slice(0, 3);

  return (
    <div className="bg-forest-deep" data-testid="wellness-page">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] w-full overflow-hidden"
        data-testid="wellness-hero"
      >
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img
            src={MEDIA.spa}
            alt="Wellness and spa experience at Vedanta in Kufri"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-forest-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-forest-deep/35" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:pb-24"
        >
          <Reveal>
            <Overline>Vedanta Wellness · Kufri near Shimla</Overline>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl font-serif-display text-5xl font-light leading-[1.02] tracking-tight text-ivory sm:text-6xl lg:text-7xl xl:text-8xl">
              Wellness In The Himalayas
            </h1>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-2xl font-body text-lg font-light leading-relaxed text-ivory/80 sm:text-xl">
              Forest therapy, sunrise yoga and Himalayan quiet — the first
              therapy at Vedanta is simply being here, with a dedicated spa
              and treatment programme now in development.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-5 max-w-2xl font-body text-base font-light leading-relaxed text-ivory/65 sm:text-lg">
              At 8,500 feet, the air itself does some of the work. What we add
              is a dedicated yoga site, a meditation point, guided forest
              walks and — coming soon — a full spa and therapy wing.
            </p>
          </Reveal>

          <Reveal
            delay={0.34}
            className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              data-testid="wellness-hero-enquire"
              className="rounded-full bg-ivory px-8 py-3.5 font-body text-sm font-semibold text-forest transition-colors duration-200 hover:bg-white"
            >
              Plan Your Wellness Stay
            </Link>
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 font-body text-sm font-medium text-ivory/85 transition-colors hover:text-ivory"
            >
              See what's offered
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </a>
          </Reveal>
        </motion.div>
      </section>

      {/* PHILOSOPHY */}
      <section
        className="px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-philosophy"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Overline>The Vedanta approach</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
                Wellness Built On Altitude, Not Additives
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 font-body text-base font-light leading-relaxed text-ivory/65 sm:text-lg">
                Most wellness retreats work to create calm. In Kufri, calm is
                already the default — cold clean air, birdsong instead of
                traffic, and nothing scheduled unless you want it. Everything
                we build here is designed to support that, not compete with
                it.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {[
              {
                title: "Clean Air",
                text: "Cool, pine-scented mountain air at 8,500 feet.",
              },
              {
                title: "Silence",
                text: "Filled with birdsong and wind, not traffic.",
              },
              {
                title: "Slowness",
                text: "No fixed schedule — sessions fit around you.",
              },
              {
                title: "Privacy",
                text: "Practice alone or with your own group, not strangers.",
              },
            ].map((point, i) => (
              <Reveal key={point.title} delay={0.06 * i}>
                <div className="border-t border-gold/20 pt-6 text-center sm:text-left">
                  <h3 className="font-serif-display text-2xl font-light text-ivory">
                    {point.title}
                  </h3>
                  <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory/65">
                    {point.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section
        id="programs"
        className="bg-[#0E1C16] px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-programs"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <Reveal>
              <Overline>What's offered</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
                Therapies & Practices
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 font-body text-base font-light leading-relaxed text-ivory/65 sm:text-lg">
                Some of this is available to every guest today. The rest —
                marked below — is part of the dedicated spa and wellness wing
                now being built at Vedanta.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {WELLNESS_PROGRAMS.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * (i % 4)}>
                <article className="img-zoom-wrap group relative h-[380px] overflow-hidden rounded-3xl sm:h-[420px]">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
                  <div className="absolute left-5 top-5">
                    <span
                      className={`rounded-full px-3 py-1 font-body text-[10px] uppercase tracking-[0.2em] ${
                        item.status === "Available now"
                          ? "bg-gold text-forest"
                          : "bg-white text-forest"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif-display text-2xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-body text-sm font-light leading-relaxed text-ivory/65">
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section
        className="px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-facilities"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <Reveal>
              <Overline>On the grounds</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
                Wellness Facilities Already At Vedanta
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WELLNESS_FACILITIES.map((f, i) => (
              <Reveal key={f.title} delay={0.04 * i}>
                <article className="group p-3 h-full overflow-hidden border border-gold/10 bg-forest-deep/40 rounded-xl">
                  <div className="overflow-hidden">
                    <img
                      src={f.img}
                      alt={f.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover rounded-xl"
                    />
                  </div>
                  <div className="p-4">
                    <span className="font-body text-[11px] uppercase tracking-[0.28em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-serif-display text-2xl text-ivory">
                      {f.title}
                    </h3>
                    <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory/65">
                      {f.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A WELLNESS DAY */}
      <section
        className="bg-[#0E1C16] px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-day"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <Reveal>
              <Overline>A sample day</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
                A Day Of Wellness At Vedanta
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 font-body text-base font-light leading-relaxed text-ivory/65 sm:text-lg">
                Nothing here is compulsory — it's simply how an unhurried day
                tends to unfold.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
            {DAY_TIMELINE.map((row, i) => (
              <Reveal
                key={row.time}
                delay={0.05 * i}
                className="bg-forest-deep p-8"
              >
                <p className="font-body text-[11px] uppercase tracking-[0.28em] text-gold">
                  {row.time}
                </p>
                <h3 className="mt-3 font-serif-display text-2xl text-ivory">
                  {row.title}
                </h3>
                <p className="mt-4 font-body text-sm font-light leading-relaxed text-ivory/65">
                  {row.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT SUITS */}
      <section
        className="px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-who-suits"
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="overflow-hidden">
              <img
                src={MEDIA.yoga}
                alt="Yoga practice at Vedanta in Kufri"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <Overline>Who it&apos;s for</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
                Who This Wellness Experience Suits
              </h2>
            </Reveal>
            <ul className="mt-10 space-y-5">
              {WELLNESS_SUITS.map((item, i) => (
                <Reveal key={item} delay={0.04 * i}>
                  <li className="flex items-start gap-4 border-t border-gold/15 pt-5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      strokeWidth={1.6}
                    />
                    <span className="font-body text-base font-light leading-relaxed text-ivory/75">
                      {item}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <p className="mt-8 font-body text-sm font-light italic text-ivory/55">
                Tell us what you're looking to unwind from and we'll shape the
                stay around it.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      {reviews.length > 0 && (
        <section
          className="bg-[#0E1C16] px-6 py-20 sm:px-10 lg:py-28"
          data-testid="wellness-reviews"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <Overline>Guest voices</Overline>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
                Guest Reviews
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {reviews.map((r, i) => (
                <Reveal key={r.name} delay={0.05 * i}>
                  <blockquote className="border-t border-gold/20 pt-8">
                    <p className="font-serif-display text-xl font-light leading-snug text-ivory sm:text-2xl">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <footer className="mt-6 font-body text-sm text-ivory/55">
                      <span className="text-gold">{r.name}</span>
                      <span className="mx-2 text-ivory/25">·</span>
                      {r.role}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section
        className="px-6 py-20 sm:px-10 lg:py-28"
        data-testid="wellness-faqs"
      >
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <Overline>FAQs</Overline>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="mt-12">
            {WELLNESS_FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section
        className="relative overflow-hidden px-6 py-24 sm:px-10 lg:py-32"
        data-testid="wellness-cta"
      >
        <div className="absolute inset-0">
          <img
            src={BROCHURE.forestMist}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-deep/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-[800px] text-center">
          <Reveal>
            <Overline>Ready when you are</Overline>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
              Ready To Plan Your Wellness Stay?
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-6 max-w-lg font-body text-base font-light leading-relaxed text-ivory/70 sm:text-lg">
              Tell us your dates and what you're hoping to unwind from, and
              we'll arrange the yoga, meditation and forest sessions around
              your stay.
            </p>
          </Reveal>
          <Reveal
            delay={0.2}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              data-testid="wellness-enquire-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-9 py-3.5 font-body text-xs uppercase tracking-[0.25em] text-forest transition-colors duration-300 hover:bg-ivory"
            >
              Plan Your Stay
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-8 py-3.5 font-body text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              WhatsApp Now
            </a>
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 font-body text-sm text-ivory/70 transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4" strokeWidth={1.6} />
              {CONTACT.phone}
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
