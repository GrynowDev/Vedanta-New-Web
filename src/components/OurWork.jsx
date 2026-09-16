"use client";

import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { Reveal, Overline } from "./Reveal";
import { INSTAGRAM_REELS, CONTACT } from "../data";

export default function OurWork() {
  return (
    <section
      id="our-work"
      className="bg-section px-6 py-16 sm:px-10 lg:py-24"
      data-testid="our-work-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Overline>Our Work</Overline>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-tight text-ivory sm:text-5xl">
              See Our Work On Instagram
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 inline-flex items-center gap-2 font-body text-sm text-ivory/60">
              <Instagram className="h-4 w-4 text-gold" strokeWidth={1.8} />
              Reels from stays, sunrises and evenings at Vedanta
            </p>
          </Reveal>
        </div>

        <div className="reel-row mt-14">
          {INSTAGRAM_REELS.map((reel) => (
            <Reveal key={reel.id} className="reel-item">
              <div className="reel-video-wrap">
                <iframe
                  src={`https://www.instagram.com/reel/${reel.id}/embed?autoplay=1`}
                  allowFullScreen
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                  title={`Vedanta Instagram reel ${reel.id}`}
                />
              </div>
            </Reveal>
          ))}
        </div>

        {CONTACT.instagram && (
          <Reveal delay={0.1} className="mt-12 text-center">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              data-testid="our-work-view-more"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-body text-xs uppercase tracking-[0.25em] text-forest transition-colors duration-300 hover:bg-ivory"
            >
              View More
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
