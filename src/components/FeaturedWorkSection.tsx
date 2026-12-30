"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ProjectItem } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { slugify } from "@/lib/validation";
import { PlaceholderArtwork } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import styles from "./FeaturedWork.module.css";

const LIMIT = 5;
const ROTATE_MS = 3200;
/* Keep in step with the media query in FeaturedWork.module.css. */
const WIDE_SCREEN = "(min-width: 900px)";

const two = (n: number) => String(n).padStart(2, "0");
const hrefOf = (project: ProjectItem) =>
  `/work/${slugify(project.name) || project.id}/`;

function Artwork({ project }: { project: ProjectItem }) {
  return (
    <PlaceholderArtwork
      photo={project.photo}
      palette={project.palette}
      alt=""
      variant="project"
    />
  );
}

export function FeaturedWorkSection({
  projects,
}: {
  projects?: ProjectItem[];
}) {
  // The first projects, in the order set in the admin panel.
  const items = (projects ?? []).slice(0, LIMIT);
  const count = items.length;
  const workRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  // True while someone points at the list or tabs through it.
  const [held, setHeld] = useState(false);

  // Shows each project in turn, only on wide screens and only while visible.
  useEffect(() => {
    const work = workRef.current;
    if (!work || held || count < 2 || prefersReducedMotion()) return;
    const wide = window.matchMedia(WIDE_SCREEN);
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(work);
    const timer = window.setInterval(() => {
      if (visible && wide.matches && !document.hidden) {
        setActive((current) => (current + 1) % count);
      }
    }, ROTATE_MS);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [held, count]);

  if (count === 0) return null;
  const current = items[active] ?? items[0];

  return (
    <section
      id="work"
      className="relative bg-[#f3f0ea] px-[var(--padding-x)] pt-8 pb-12 text-[#1d2b25] sm:py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className={styles.head}>
          <h2>Featured work</h2>
          <TransitionLink href="/work/" data-cursor="VIEW">
            All work
          </TransitionLink>
        </div>

        <div
          ref={workRef}
          className={styles.work}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <ul className={styles.list}>
            {items.map((project, i) => (
              <li
                key={project.id}
                className={active === i ? styles.on : undefined}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <TransitionLink
                  href={hrefOf(project)}
                  data-cursor="VIEW"
                  className={styles.row}
                >
                  <span className={styles.thumb}>
                    <Artwork project={project} />
                  </span>
                  <span className={styles.number} aria-hidden="true">
                    {two(i + 1)}
                  </span>
                  <h3>{project.name}</h3>
                  <span className={styles.category}>{project.category}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>

          {/* Same link as the active row, so it stays out of the tab order. */}
          <TransitionLink
            href={hrefOf(current)}
            data-cursor="VIEW"
            tabIndex={-1}
            aria-hidden="true"
            className={styles.dock}
          >
            {items.map((project, i) => (
              <span
                key={project.id}
                className={`${styles.picture} ${active === i ? styles.shown : ""}`}
              >
                <Artwork project={project} />
              </span>
            ))}
            <span className={styles.count}>
              {two(active + 1)} / {two(count)}
            </span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
