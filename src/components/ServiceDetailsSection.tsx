"use client";

import React, { useEffect, useRef, useState } from "react";
import { SERVICES, type ProjectItem, type ServiceItem } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { slugify } from "@/lib/validation";
import { AsteriskIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import styles from "./ServiceDetails.module.css";

/* Keep in step with the media query in ServiceDetails.module.css. */
const WIDE_SCREEN = "(min-width: 900px) and (min-height: 560px)";

/* 3D scenes in /public/images/services, keyed by the service names in content.ts. */
const PICTURES: Record<string, string> = {
  "Brand identity": "brand",
  "Social media presence strategy": "plan",
  "Creative concepts": "concept",
  "ATL & OOH campaigns": "ooh",
  "Integrated campaigns": "integrated",
  "Web design & development": "web",
  "Social media management": "feed",
  "Content creation": "content",
  "Community management": "community",
  "Influencer marketing": "influencer",
  "Digital campaigns": "campaigns",
  "Online & offline activations": "booth",
  "Digital advertising strategy": "ads",
  "Analytics & reporting": "analytics",
  "Campaign tracking & optimization": "tracking",
  "Conversion rate optimization (CRO)": "cro",
  SEO: "seo",
  "Email marketing": "email",
};

const TONES: Record<string, string> = {
  "creative-solutions": styles.pink,
  "digital-presence": styles.emerald,
  "performance-growth": styles.forest,
};

/* The Agats "a" in one color per service. `from` and `to` are the share of
   that service's list during which a path fills. */
const LOGO_PATHS = [
  { service: 2, from: 0.834, to: 1, color: "#1d2b25", d: "M165 61 V152" },
  {
    service: 2,
    from: 0,
    to: 0.834,
    color: "#1d2b25",
    d: "M61 100 A52 52 0 0 0 165 100",
  },
  {
    service: 1,
    from: 0,
    to: 1,
    color: "#0f7a55",
    d: "M139 100 A39 39 0 0 0 61 100",
  },
  {
    service: 0,
    from: 0,
    to: 1,
    color: "#ff9ec4",
    d: "M113 100 A13 13 0 0 0 87 100 A26 26 0 0 0 139 100",
  },
];

function LogoBadge({
  service,
  progress,
}: {
  service: number;
  progress: number;
}) {
  return (
    <div className={styles.badge} aria-hidden="true">
      <svg
        viewBox="51 53 122 107"
        fill="none"
        strokeWidth="14"
        strokeLinecap="round"
      >
        <g stroke="#dcd8ce">
          {LOGO_PATHS.map((path) => (
            <path key={path.d} d={path.d} />
          ))}
        </g>
        {LOGO_PATHS.map((path) => {
          const filled =
            path.service < service
              ? 1
              : path.service > service
                ? 0
                : Math.min(
                    1,
                    Math.max(0, (progress - path.from) / (path.to - path.from)),
                  );
          return (
            <path
              key={path.d}
              d={path.d}
              pathLength={1}
              stroke={path.color}
              strokeDasharray={`${filled} 2`}
              className={styles.fill}
              // A zero-length dash still paints its round cap, so hide it.
              visibility={filled > 0 ? "visible" : "hidden"}
            />
          );
        })}
      </svg>
    </div>
  );
}

/** Distance between two neighboring cards in the swiped row. */
const cardStep = (list: HTMLElement) => {
  const [first, second] = list.children as HTMLCollectionOf<HTMLElement>;
  return second.offsetLeft - first.offsetLeft;
};

function ServiceScreen({
  service,
  index,
  projects,
}: {
  service: ServiceItem;
  index: number;
  projects: ProjectItem[];
}) {
  const rootRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(false);
  const steps = service.items.length;
  const work = service.work.flatMap(
    (name) =>
      projects.find((p) => p.name.toLowerCase() === name.toLowerCase()) ?? [],
  );

  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Wide screens: the scroll position inside the section picks the open item.
  // Elsewhere: the card at the left edge of the swiped row is the active one.
  useEffect(() => {
    const list = listRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root || !list) return;
      if (!wide) {
        setActive(
          Math.min(
            steps - 1,
            Math.max(0, Math.round(list.scrollLeft / cardStep(list))),
          ),
        );
        return;
      }
      const rect = root.getBoundingClientRect();
      const progress = -rect.top / (rect.height - window.innerHeight);
      setActive(Math.min(steps - 1, Math.max(0, Math.floor(progress * steps))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    const scroller = wide ? window : list;
    scroller?.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      scroller?.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps, wide]);

  const open = (item: number) => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (!wide) {
      list.scrollTo({ left: item * cardStep(list), behavior });
      return;
    }
    const top = root.getBoundingClientRect().top + window.scrollY;
    const travel = root.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (travel * (item + 0.5)) / steps,
      behavior,
    });
  };

  return (
    <article
      ref={rootRef}
      id={service.id}
      data-cursor-color={index === 0 ? "#0f7a55" : undefined}
      className={`${styles.service} ${TONES[service.id]}`}
      style={{ "--steps": steps } as React.CSSProperties}
    >
      <div className={styles.screen}>
        <div className={styles.copy}>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.who}>{service.forWho}</p>

          <div className={styles.reel}>
            <ul ref={listRef} className={styles.list}>
              {service.items.map((item, i) => (
                <li
                  key={item.name}
                  className={active === i ? styles.on : undefined}
                >
                  <button
                    type="button"
                    aria-expanded={wide ? active === i : undefined}
                    aria-controls={wide ? `${service.id}-${i}` : undefined}
                    onClick={() => open(i)}
                    className={styles.name}
                  >
                    <span>{item.name}</span>
                  </button>
                  <div id={`${service.id}-${i}`} className={styles.detail}>
                    <p>{item.detail}</p>
                  </div>
                  {PICTURES[item.name] && (
                    <div className={styles.picture}>
                      {/* Decorative: the name and sentence above say the same thing. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/services/${PICTURES[item.name]}.webp`}
                        alt=""
                        width={800}
                        height={880}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <LogoBadge service={index} progress={(active + 1) / steps} />
          </div>

          <div className={styles.controls}>
            {([-1, 1] as const).map((step) => (
              <button
                key={step}
                type="button"
                aria-label={step < 0 ? "Previous service" : "Next service"}
                disabled={!service.items[active + step]}
                onClick={() => open(active + step)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={step < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
                </svg>
              </button>
            ))}
            <span>
              {active + 1} of {steps}
            </span>
          </div>

          <div className={styles.foot}>
            <div>
              <p>
                <strong>Order one service or combine a few.</strong>
                <span className={styles.deliverables}>
                  {" "}
                  Depending on what you pick, you get{" "}
                  {service.deliverables
                    .map((item) => item[0].toLowerCase() + item.slice(1))
                    .join("; ")
                    .replace(/; ([^;]*)$/, "; or $1")}
                  .
                </span>
              </p>
              {work.length > 0 && (
                <p className="mt-1">
                  See it in our work:{" "}
                  {work.map((project, i) => (
                    <React.Fragment key={project.id}>
                      {i > 0 && ", "}
                      <TransitionLink
                        href={`/work/${slugify(project.name) || project.id}/`}
                        data-cursor="VIEW"
                      >
                        {project.name}
                      </TransitionLink>
                    </React.Fragment>
                  ))}
                </p>
              )}
              <p className="mt-1">
                Pictures are samples made from our own projects.
              </p>
            </div>
            <a href="#pricing">See prices</a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ServiceDetailsSection({
  projects = [],
}: {
  projects?: ProjectItem[];
}) {
  return (
    <section className="relative bg-[#f3f0ea] text-[#1d2b25]">
      <div className="mx-auto max-w-[1440px] px-[var(--padding-x)] pt-10 pb-12 md:pt-16 md:pb-20">
        <div className="flex items-center gap-1.5">
          <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
          <p className="h3-type">WHAT WE DO</p>
        </div>
        <h2 className="mt-6 max-w-[9.5em] font-headline text-[clamp(3.6rem,6.6vw,6.25rem)] leading-[0.9] uppercase">
          Three services, explained in plain words.
        </h2>
      </div>
      {SERVICES.map((service, i) => (
        <ServiceScreen
          key={service.id}
          service={service}
          index={i}
          projects={projects}
        />
      ))}
    </section>
  );
}
