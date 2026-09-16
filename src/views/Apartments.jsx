"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Reveal } from "../components/Reveal";
import {
  APARTMENT_PAGE_MEDIA,
  APARTMENT_COLLECTION,
  APARTMENT_FEATURES,
  APARTMENT_INTERIOR_LIST,
  APARTMENT_LIFESTYLE,
  LOCATION_DISTANCES,
  APARTMENT_PAGE_FAQS,
} from "../data";
import styles from "./Apartments.module.css";

const PLAN_TABS = ["Studio", "2 Bedroom", "3 Bedroom"];

export default function Apartments() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activePlan, setActivePlan] = useState(0);

  return (
    <div className={styles.page} data-testid="apartments-page">
      {/* HERO */}
      <section className={styles.hero} data-testid="apartments-hero">
        <div className={styles.heroContent}>
          <Reveal>
            <div className={styles.eyebrow}>
              <span>Vedanta Apartments · Kufri</span>
              <span className={styles.badgeNew}>New</span>
              <span className={styles.badgeSoon}>Coming Soon</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>Elevated Everyday Living.</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p>
              Thoughtfully designed mountain apartments where contemporary
              interiors, natural light and breathtaking Himalayan
              surroundings come together.
            </p>
          </Reveal>
          <Reveal delay={0.24} className={styles.buttons}>
            <a href="#apartments" className={`${styles.btn} ${styles.btnGold}`}>
              Explore Apartments
            </a>
            <Link href="/contact" className={`${styles.btn} ${styles.btnOutline}`}>
              Request Brochure
            </Link>
          </Reveal>
        </div>
      </section>

      {/* INTRO */}
      <section className={styles.intro}>
        <div className={`${styles.container} ${styles.introGrid}`}>
          <Reveal>
            <div className={styles.label}>Mountain Apartments</div>
            <h2>Luxury That Feels Effortless.</h2>
            <p>
              Vedanta Apartments are envisioned as refined mountain homes
              designed for people who want the beauty of the Himalayas
              without compromising on everyday comfort.
            </p>
            <p>
              Large windows, warm materials, thoughtful layouts and
              connections to the outdoors create spaces that feel calm,
              contemporary and deeply connected to nature.
            </p>
            <p>
              Whether it becomes a weekend retreat, a family escape or your
              home above the valley, Vedanta is designed around a slower way
              of living.
            </p>
          </Reveal>
          <Reveal delay={0.1} className={styles.introImage}>
            <img src={APARTMENT_PAGE_MEDIA.introImage} alt="Luxury apartment interior" />
          </Reveal>
        </div>
      </section>

      {/* APARTMENT COLLECTION */}
      <section className={styles.apartments} id="apartments">
        <div className={styles.container}>
          <Reveal className={styles.heading}>
            <div className={styles.label}>The Collection</div>
            <h2>A Space For Every Kind Of Escape.</h2>
            <p>
              Explore thoughtfully planned apartment configurations. Final
              configuration, areas and availability will be updated
              according to the approved project inventory.
            </p>
          </Reveal>

          <div className={styles.apartmentGrid}>
            {APARTMENT_COLLECTION.map((apt, i) => (
              <Reveal key={apt.slug} delay={0.06 * i}>
                <article className={styles.apartmentCard} data-testid={`apartment-${apt.slug}`}>
                  <img src={apt.img} alt={`${apt.name} apartment`} />
                  <div className={styles.apartmentContent}>
                    <small>{apt.tag}</small>
                    <h3>{apt.name}</h3>
                    <p>{apt.text}</p>
                    <div className={styles.details}>
                      <span>Configuration</span>
                      <strong>{apt.config}</strong>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTERIORS */}
      <section className={styles.interiors} id="interiors">
        <div className={styles.interiorImage} />
        <div className={styles.interiorContent}>
          <Reveal>
            <div className={styles.label}>Interior Design</div>
            <h2>Interiors Inspired By Nature.</h2>
            <p>
              The interiors are imagined around warmth, natural materials,
              generous daylight and views that become part of the
              architecture.
            </p>
            <div className={styles.interiorList}>
              {APARTMENT_INTERIOR_LIST.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.features}>
        <div className={styles.container}>
          <Reveal className={styles.heading}>
            <div className={styles.label}>Apartment Living</div>
            <h2>Everything You Need. Nothing You Don&apos;t.</h2>
          </Reveal>

          <div className={styles.featureGrid}>
            {APARTMENT_FEATURES.map((f, i) => (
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

      {/* FLOOR PLANS */}
      <section className={styles.plans} id="plans">
        <div className={`${styles.container} ${styles.plansGrid}`}>
          <Reveal>
            <div className={styles.label}>Floor Plans</div>
            <h2>Designed Around Real Life.</h2>
            <p>
              Explore the apartment layouts and understand how every space
              has been planned for comfort, privacy and natural light.
            </p>

            <div className={styles.planTabs}>
              {PLAN_TABS.map((tab, i) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActivePlan(i)}
                  className={`${styles.planTab} ${
                    activePlan === i ? styles.planTabActive : ""
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <Link href="/contact" className={`${styles.btn} ${styles.btnGold}`}>
              Request Detailed Plans
            </Link>
          </Reveal>

          <Reveal delay={0.1} className={styles.planImage}>
            <img src={APARTMENT_PAGE_MEDIA.floorPlan} alt={`${PLAN_TABS[activePlan]} floor plan`} />
          </Reveal>
        </div>
      </section>

      {/* VIEW */}
      <section className={styles.viewSection}>
        <div className={`${styles.container} ${styles.viewGrid}`}>
          <Reveal className={styles.viewImage}>
            <img src={APARTMENT_PAGE_MEDIA.viewImage} alt="Himalayan mountain view from apartment" />
          </Reveal>
          <Reveal delay={0.1} className={styles.viewText}>
            <div className={styles.label}>The View</div>
            <h2>Windows That Frame The Himalayas.</h2>
            <p>
              At Vedanta, the landscape isn&apos;t something you leave home
              to experience. It becomes part of the home itself.
            </p>
            <p>
              Morning mist, changing mountain light, forests turning green
              after rain and winter skies all become part of everyday life.
            </p>
            <p>Every view is an invitation to pause.</p>
          </Reveal>
        </div>
      </section>

      {/* LIFESTYLE */}
      <section className={styles.lifestyle}>
        <div className={styles.container}>
          <Reveal className={styles.heading}>
            <div className={styles.label}>Life At Vedanta</div>
            <h2>A Different Pace Of Living.</h2>
          </Reveal>

          <div className={styles.lifeGrid}>
            {APARTMENT_LIFESTYLE.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * i} className={styles.lifeCard}>
                <img src={item.img} alt={item.title} />
                <div className={styles.lifeCardOverlay}>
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
          <Reveal>
            <div className={styles.label}>The Location</div>
            <h2>Connected To Nature. Close To Shimla.</h2>
            <p>
              Located in Kufri, Vedanta combines the tranquillity of the
              mountains with convenient access to Shimla and the region&apos;s
              experiences.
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
          <Reveal delay={0.1} className={styles.locationImage}>
            <img src={APARTMENT_PAGE_MEDIA.locationImage} alt="Kufri Himalayan landscape" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <Reveal className={styles.faqHeading}>
            <div className={styles.label}>Frequently Asked Questions</div>
            <h2>Before You Make The Journey.</h2>
          </Reveal>

          <div className={styles.faqContainer}>
            {APARTMENT_PAGE_FAQS.map((item, i) => {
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
            <div className={styles.label}>Vedanta Apartments</div>
            <h2>Live Closer To The Mountains.</h2>
            <p>
              Discover thoughtfully designed mountain apartments surrounded
              by the timeless beauty of Kufri.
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
