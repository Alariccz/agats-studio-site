"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ProjectItem } from "@/lib/content";
import { PlaceholderArtwork, unsplashUrl } from "@/components/Icons";
import styles from "./ProjectStage.module.css";

type Device = "desktop" | "mobile";

const PHONE = "(max-width: 767px)";
const VIEWPORT: Record<Device, number> = { desktop: 1440, mobile: 390 };

/** On phones, long names break into two lines so the letters stay big. */
function titleLines(name: string): string[] {
  const words = name.trim().split(/\s+/);
  if (words.length < 2 || name.length < 9) return [words.join(" ")];
  const splits = words
    .slice(1)
    .map((_, i) => [
      words.slice(0, i + 1).join(" "),
      words.slice(i + 1).join(" "),
    ]);
  const longest = (lines: string[]) => Math.max(...lines.map((l) => l.length));
  return splits.reduce((best, lines) =>
    longest(lines) < longest(best) ? lines : best,
  );
}

/** The project picture stays until the site is really there. */
function Cover({ photo, hidden }: { photo?: string; hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className={`${styles.cover} ${hidden ? styles.ready : ""}`}
    >
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={unsplashUrl(photo, 1400)} alt="" />
      )}
      <span className={styles.note}>Loading live site</span>
    </div>
  );
}

function LiveSite({
  url,
  title,
  device,
  photo,
}: {
  url: string;
  title: string;
  device: Device;
  photo?: string;
}) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [loaded, setLoaded] = useState(false);
  const [exploring, setExploring] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () =>
      setSize({ width: box.clientWidth, height: box.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // The frame takes scrolling only while the visitor explores it.
  useEffect(() => {
    if (!exploring) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setExploring(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploring(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [exploring]);

  const scale = size.width / VIEWPORT[device];

  return (
    <div
      ref={boxRef}
      data-lenis-prevent={exploring ? "" : undefined}
      onMouseLeave={() => setExploring(false)}
      className={`${styles.device} ${styles[device]}`}
    >
      {scale > 0 && (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          tabIndex={exploring ? 0 : -1}
          onLoad={() => setLoaded(true)}
          style={{
            width: VIEWPORT[device],
            height: Math.ceil(size.height / scale),
            transform: `scale(${scale})`,
            pointerEvents: exploring ? "auto" : "none",
          }}
        />
      )}

      {loaded && !exploring && (
        <button
          type="button"
          data-cursor="EXPLORE"
          aria-label={`Explore ${title}`}
          onClick={() => setExploring(true)}
          className={styles.explore}
        >
          <span className={styles.note}>Click to explore</span>
        </button>
      )}
      {exploring && (
        <button
          type="button"
          onClick={() => setExploring(false)}
          className={`${styles.note} ${styles.done}`}
        >
          Done
        </button>
      )}

      <Cover photo={photo} hidden={loaded} />
    </div>
  );
}

export function ProjectStage({
  project,
  screens,
  onZoom,
}: {
  project: ProjectItem;
  screens: string[];
  onZoom: (index: number) => void;
}) {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [device, setDevice] = useState<Device | null>(null);
  const [screen, setScreen] = useState(0);
  const [fontSize, setFontSize] = useState<number | null>(null);
  const lines = titleLines(project.name);

  // Phones start with the phone view, everything else with the desktop view.
  useEffect(() => {
    setDevice(window.matchMedia(PHONE).matches ? "mobile" : "desktop");
  }, []);

  // Fit the longest line to the panel, whatever the name is.
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const range = document.createRange();
    const widthOf = (node: Node) => {
      range.selectNodeContents(node);
      return range.getBoundingClientRect().width;
    };
    const fit = () => {
      const phone = window.matchMedia(PHONE).matches;
      const current = parseFloat(getComputedStyle(title).fontSize);
      const widest = phone
        ? Math.max(...[...title.children].map(widthOf))
        : widthOf(title);
      if (!current || !widest) return;
      const width = title.clientWidth;
      const tallest = phone
        ? (width * 0.84) / title.children.length
        : width * 0.42;
      setFontSize(Math.floor(Math.min((current * width) / widest, tallest)));
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(title);
    return () => observer.disconnect();
  }, [project.name]);

  const vars = {
    "--chars": project.name.length,
    "--longest": Math.max(...lines.map((line) => line.length)),
    "--lines": lines.length,
    ...(fontSize ? { "--size": `${fontSize}px` } : {}),
  } as React.CSSProperties;
  const shownScreen = screens[screen] ?? screens[0];

  return (
    <div data-case-reveal data-orange-section="true" className={styles.panel}>
      <h1 ref={titleRef} className={styles.title} style={vars}>
        {lines.map((line, i) => (
          <span key={line}>
            {line}
            {i < lines.length - 1 && " "}
          </span>
        ))}
      </h1>

      <div className={styles.stage} style={vars}>
        {project.liveUrl ? (
          device ? (
            <LiveSite
              key={`${project.liveUrl}-${device}`}
              url={project.liveUrl}
              title={`${project.name} live site, ${device} size`}
              device={device}
              photo={project.photo}
            />
          ) : (
            (["desktop", "mobile"] as const).map((option) => (
              <div
                key={option}
                className={`${styles.device} ${styles[option]} ${styles.waiting}`}
              >
                <Cover photo={project.photo} />
              </div>
            ))
          )
        ) : (
          <div className={`${styles.device} ${styles.desktop}`}>
            {shownScreen ? (
              <button
                type="button"
                data-cursor="ZOOM"
                aria-label={`Enlarge ${project.name} picture ${screen + 1}`}
                onClick={() => onZoom(screens.indexOf(shownScreen))}
                className={styles.explore}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={unsplashUrl(shownScreen, 1800)}
                  alt=""
                  className="size-full object-cover object-top"
                />
              </button>
            ) : (
              <PlaceholderArtwork
                photo={project.photo}
                palette={project.palette}
                label={project.name}
                sublabel={project.accentLabel}
                variant="project"
              />
            )}
          </div>
        )}
      </div>

      {project.liveUrl ? (
        <div className={styles.bar}>
          <div className={styles.switch} role="group" aria-label="Screen size">
            {(["desktop", "mobile"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={device === option}
                onClick={() => setDevice(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VISIT"
            className={styles.live}
          >
            <span>
              Live
              <br />
              site
            </span>
          </a>
        </div>
      ) : (
        screens.length > 1 && (
          <div className={styles.bar}>
            <div className={styles.strip}>
              {screens.map((item, i) => (
                <button
                  key={item}
                  type="button"
                  aria-label={`Show picture ${i + 1}`}
                  aria-pressed={screen === i}
                  onClick={() => setScreen(i)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={unsplashUrl(item, 300)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
