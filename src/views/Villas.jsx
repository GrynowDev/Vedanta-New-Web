"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import {
  RESIDENCE_PAGE_MEDIA,
  RESIDENCE_STATS,
  RESIDENCE_COLLECTION,
  RESIDENCE_FEATURES,
  RESIDENCE_ARCHITECTURE,
  RESIDENCE_LIFESTYLE,
  LOCATION_DISTANCES,
  RESIDENCE_PAGE_FAQS,
} from "../data";
import styles from "./Villas.module.css";

export default function Villas() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className={styles.page} data-testid="villas-page">
      {/* HERO */}
      <section className={styles.hero} data-testid="villas-hero">
        <div className={styles.heroContent}>
          <Reveal>
            <div className={styles.eyebrow}>
              <span>Private Himalayan Residences · Kufri</span>
              <span className={styles.badgeNew}>New</span>
              <span className={styles.badgeSoon}>Coming Soon</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>A Home Above The Ordinary.</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              Discover private mountain residences where expansive spaces,
              pine-scented silence and panoramic Himalayan views come
              together to create a different way of living.
            </p>
          </Reveal>
          <Reveal
            delay={0.24}
            className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              data-testid="hero-book-btn"
              className="rounded-full bg-ivory px-7 py-3.5 font-body text-sm font-semibold !text-[#0a3d2f] transition-colors duration-200 hover:bg-white"
            >
              Schedule A Visit
            </Link>
            <a
              href="#collection"
              data-testid="hero-explore-btn"
              className="group inline-flex items-center gap-2 font-body text-sm font-medium text-ivory transition-colors duration-200 hover:text-ivory/80"
            >
              Explore Residences
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
          </Reveal>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={`${styles.container} ${styles.introGrid}`}>
          <Reveal className={styles.introText}>
            <div className={styles.sectionLabel}>The Vedanta Collection</div>
            <h2>A Private Address In The Himalayas.</h2>
            <p>
              Vedanta is an intimate collection of private Himalayan
              residences set amidst the forests and valleys of Kufri.
            </p>
            <p>
              Each residence is designed around privacy, generous living
              spaces, natural light and uninterrupted connections with the
              landscape.
            </p>
            <p>
              Here, luxury is not about excess. It is about having the
              space, time and freedom to live at your own pace.
            </p>
          </Reveal>
          <Reveal delay={0.1} className={styles.introImage}>
            <img src={RESIDENCE_PAGE_MEDIA.introImage} alt="Luxury mountain residence" />
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.stats}>
        <div className={`${styles.container} ${styles.statsGrid}`}>
          {RESIDENCE_STATS.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className={styles.stat}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COLLECTION */}
      <section className={styles.collection} id="collection">
        <div className={styles.container}>
          <Reveal className={styles.sectionHeading}>
            <div className={styles.sectionLabel}>The Collection</div>
            <h2>Seven Residences. Seven Ways To Experience The Mountain.</h2>
            <p>
              Each residence has been positioned to embrace a different
              relationship with the surrounding mountains, forests and
              valleys.
            </p>
          </Reveal>

          <div className={styles.residenceGrid}>
            {RESIDENCE_COLLECTION.map((r, i) => (
              <Reveal key={r.slug} delay={0.06 * i}>
                <article className={styles.residenceCard} data-testid={`residence-${r.slug}`}>
                  <img src={r.img} alt={`${r.name} residence`} />
                  <div className={styles.residenceInfo}>
                    <small>{r.tag}</small>
                    <h3>{r.name}</h3>
                    <p>{r.text}</p>
                    <div className={styles.residenceMeta}>
                      {r.meta.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features} id="features">
        <div className={styles.container}>
          <Reveal className={styles.sectionHeading}>
            <div className={styles.sectionLabel}>Residence Experience</div>
            <h2>Designed Around The Way You Live.</h2>
          </Reveal>

          <div className={styles.featureGrid}>
            {RESIDENCE_FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={0.04 * i} className={styles.feature}>
                <span className={styles.featureNumber}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className={styles.architecture} id="architecture">
        <div className={styles.architectureImage} />
        <div className={styles.architectureContent}>
          <Reveal>
            <div className={styles.sectionLabel}>Architecture &amp; Materials</div>
            <h2>Crafted For The Mountains.</h2>
            <p>
              The architecture at Vedanta brings stone, timber and glass
              together to create homes that feel contemporary while
              remaining rooted in their Himalayan surroundings.
            </p>
            <div className={styles.architectureList}>
              {RESIDENCE_ARCHITECTURE.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FLOOR PLANS */}
      <section className={styles.plans}>
        <div className={`${styles.container} ${styles.plansGrid}`}>
          <Reveal className={styles.plansIntro}>
            <div className={styles.sectionLabel}>Space Planning</div>
            <h2>Space That Gives You Room.</h2>
            <p>
              Each residence is planned across three levels, balancing
              private bedrooms with generous gathering spaces and
              indoor-outdoor living.
            </p>
            <div className={styles.plansCta}>
              <Link href="/contact" className={`${styles.btn} ${styles.btnGold}`}>
                Request Floor Plans
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className={styles.planBox}>
            <img src={RESIDENCE_PAGE_MEDIA.floorPlan} alt="Residence floor plan" />
          </Reveal>
        </div>
      </section>

      {/* LIFESTYLE */}
      <section className={styles.lifestyle}>
        <div className={styles.container}>
          <Reveal className={styles.sectionHeading}>
            <div className={styles.sectionLabel}>Life At Vedanta</div>
            <h2>The Days Do Less. You Feel More.</h2>
          </Reveal>

          <div className={styles.lifestyleGrid}>
            {RESIDENCE_LIFESTYLE.map((item, i) => (
              <Reveal key={item.title} delay={0.06 * i} className={styles.lifestyleCard}>
                <img src={item.img} alt={item.title} />
                <div className={styles.lifestyleOverlay}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className={styles.location} id="location">
        <div className={`${styles.container} ${styles.locationGrid}`}>
          <Reveal className={styles.locationImage}>
            <img src={RESIDENCE_PAGE_MEDIA.locationImage} alt="Himalayan mountains near Vedanta" />
          </Reveal>

          <Reveal delay={0.1} className={styles.locationText}>
            <div className={styles.sectionLabel}>The Location</div>
            <h2>Elevated Living In Kufri.</h2>
            <p>
              Set at approximately 8,500 feet in Kufri, Vedanta places you
              within the quiet beauty of the Himalayas while remaining
              connected to Shimla and nearby experiences.
            </p>
            <div className={styles.locationList}>
              {LOCATION_DISTANCES.map((row) => (
                <div key={row.place}>
                  <span>{row.place}</span>
                  <strong>{row.distance}</strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq} id="faq">
        <div className={styles.container}>
          <Reveal className={styles.faqHeading}>
            <div className={styles.sectionLabel}>Frequently Asked Questions</div>
            <h2>Everything You Need To Know.</h2>
          </Reveal>

          <div className={styles.faqContainer}>
            {RESIDENCE_PAGE_FAQS.map((item, i) => {
              const active = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`${styles.faqItem} ${active ? styles.faqItemActive : ""}`}
                >
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => setOpenFaq(active ? -1 : i)}
                    aria-expanded={active}
                  >
                    {item.q}
                    <span>{active ? "−" : "+"}</span>
                  </button>
                  <div className={styles.faqAnswer}>{item.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta} id="contact">
        <div className={styles.ctaContent}>
          <Reveal>
            <div className={styles.sectionLabel}>Vedanta Residences</div>
            <h2>Your Private Himalayan Home Awaits.</h2>
            <p>
              Discover a life surrounded by mountains, silence and timeless
              architecture. Speak with our team to explore the residences.
            </p>
            <Link href="/contact" className={`${styles.btn} ${styles.btnGold}`}>
              Request A Private Consultation
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
