"use client";

import React, { useEffect, useState } from "react";
import {
  PRICING_ADDONS,
  PRICING_PLANS,
  SERVICES,
  type ProjectItem,
} from "@/lib/content";
import { slugify } from "@/lib/validation";
import { AsteriskIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

const addonPrice = (name: string) =>
  PRICING_ADDONS.find((addon) => addon.name === name)?.price;

const PRICES: Record<string, { label: string; price?: string }> = {
  "creative-solutions": {
    label: "Brand identity kit",
    price: addonPrice("Brand identity kit"),
  },
  "digital-presence": {
    label: "Websites from",
    price: PRICING_PLANS.find((plan) => plan.id === "starter")?.price,
  },
  "performance-growth": {
    label: "SEO content, 4 articles",
    price: addonPrice("SEO content, 4 articles"),
  },
};

/* Same colors as the stacked cards on the home page. */
const PANELS: Record<string, { panel: string; button: string }> = {
  "creative-solutions": {
    panel: "bg-[#ff9ec4] text-[#1d2b25]",
    button: "bg-[#1d2b25] text-[#f3f0ea] hover:bg-[#0f7a55]",
  },
  "digital-presence": {
    panel: "bg-[#0f7a55] text-[#f3f0ea]",
    button: "bg-[#ff9ec4] text-[#1d2b25] hover:bg-[#f3f0ea]",
  },
  "performance-growth": {
    panel: "bg-[#1d2b25] text-[#f3f0ea]",
    button: "bg-[#ff9ec4] text-[#1d2b25] hover:bg-[#f3f0ea]",
  },
};

export function ServiceDetailsSection({
  projects = [],
}: {
  projects?: ProjectItem[];
}) {
  const [active, setActive] = useState(SERVICES[0].id);
  // Phones only: large screens always show every service.
  const [open, setOpen] = useState<string[]>([SERVICES[0].id]);

  // Links such as /about/#digital-presence arrive with that service open.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (SERVICES.some((service) => service.id === id)) {
        setOpen((prev) => (prev.includes(id) ? prev : [...prev, id]));
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60%" }
    );
    for (const service of SERVICES) {
      const el = document.getElementById(service.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const toggle = (id: string) =>
    setOpen((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

  return (
    <section className="relative bg-[#f3f0ea] px-[var(--padding-x)] pt-10 pb-16 text-[#1d2b25] md:pt-16 md:pb-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center gap-1.5">
          <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
          <p className="h3-type">WHAT WE DO</p>
        </div>
        <h2 className="h1-type mt-6 max-w-[760px] leading-[0.9]!">
          THREE SERVICES, EXPLAINED IN PLAIN WORDS.
        </h2>

        <div className="mt-10 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-10">
          <nav aria-label="Services" className="hidden lg:col-span-4 lg:block">
            <ul className="sticky top-[110px] space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    aria-current={active === service.id ? "true" : undefined}
                    className={`font-headline text-4xl leading-none uppercase transition-colors duration-300 hover:text-[#0f7a55] ${
                      active === service.id ? "text-[#0f7a55]" : "text-[#1d2b25]/60"
                    }`}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-8 lg:space-y-28">
            {SERVICES.map((service) => {
              const isOpen = open.includes(service.id);
              const style = PANELS[service.id];
              const cost = PRICES[service.id];
              const work = service.work.flatMap(
                (name) =>
                  projects.find(
                    (p) => p.name.toLowerCase() === name.toLowerCase()
                  ) ?? []
              );
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-20 border-t border-[#1d2b25]/20 last:border-b lg:scroll-mt-[110px] lg:border-0 lg:last:border-b-0"
                >
                  <h3 className="font-headline text-[2.1rem] leading-none uppercase lg:text-[4.25rem]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${service.id}-details`}
                      onClick={() => toggle(service.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left uppercase lg:hidden"
                    >
                      {service.title}
                      <svg
                        viewBox="0 0 24 24"
                        className={`size-5 shrink-0 text-[#0f7a55] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                    <span className="hidden lg:block">{service.title}</span>
                  </h3>

                  <div
                    id={`${service.id}-details`}
                    className={`pb-8 lg:block lg:pb-0 ${isOpen ? "block" : "hidden"}`}
                  >
                    <p className="max-w-[52ch] text-lg leading-snug font-medium lg:mt-5 lg:text-2xl">
                      {service.forWho}
                    </p>

                    <dl className="mt-6 lg:mt-10">
                      {service.items.map((item) => (
                        <div
                          key={item.name}
                          className="border-t border-[#1d2b25]/15 py-3.5 sm:grid sm:grid-cols-[2fr_3fr] sm:gap-6 lg:py-4"
                        >
                          <dt className="text-base font-bold">{item.name}</dt>
                          <dd className="mt-1 text-[15px] leading-relaxed text-[#1d2b25]/80 sm:mt-0">
                            {item.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div
                      className={`mt-4 grid gap-8 rounded-[24px] p-6 sm:grid-cols-2 md:rounded-[30px] md:p-8 ${style.panel}`}
                    >
                      <div>
                        <h4 className="h3-type">WHAT YOU GET</h4>
                        <ul className="mt-3 space-y-1.5 text-base leading-snug font-medium">
                          {service.deliverables.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col items-start justify-between gap-6">
                        {cost?.price && (
                          <p>
                            <span className="block text-sm font-medium">{cost.label}</span>
                            <span className="mt-1 block font-headline text-4xl leading-none">
                              {cost.price}
                            </span>
                            <a
                              href="#pricing"
                              className="mt-2 inline-block text-sm font-semibold underline underline-offset-4"
                            >
                              See all prices
                            </a>
                          </p>
                        )}
                        <TransitionLink
                          href="/contact/"
                          data-cursor="TALK"
                          className={`inline-flex items-center rounded-full px-6 py-3 font-headline text-xl tracking-wider uppercase transition-colors duration-200 ${style.button}`}
                        >
                          START A PROJECT
                        </TransitionLink>
                      </div>
                    </div>

                    {work.length > 0 && (
                      <p className="mt-5 text-[15px]">
                        See it in our work:{" "}
                        {work.map((project, idx) => (
                          <React.Fragment key={project.id}>
                            {idx > 0 && ", "}
                            <TransitionLink
                              href={`/work/${slugify(project.name) || project.id}/`}
                              data-cursor="VIEW"
                              className="font-semibold text-[#0f7a55] underline underline-offset-4 hover:text-[#1d2b25]"
                            >
                              {project.name}
                            </TransitionLink>
                          </React.Fragment>
                        ))}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
