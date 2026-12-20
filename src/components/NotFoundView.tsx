import { TransitionLink } from "@/components/PageTransition";

export function NotFoundView() {
  return (
    <section className="flex min-h-[82vh] flex-col justify-end bg-[#f3f0ea] px-[var(--padding-x)] pt-[112px] pb-16 text-[#1d2b25] md:pt-[152px] md:pb-24">
      <div className="mx-auto w-full max-w-[1440px]">
        <h1 className="display-type text-[clamp(3.6rem,16vw,6.25rem)]! md:text-[120px]! xl:text-[170px]!">
          <span className="block text-[#0f7a55]">404.</span>
          <span className="block">PAGE NOT FOUND.</span>
        </h1>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[#1d2b25]/15 pt-8 md:flex-row md:items-center">
          <p className="max-w-[440px] text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
            The link may be old, or the address may have a typo. Head back
            home or take a look at our work.
          </p>
          <div className="flex flex-wrap gap-3">
            <TransitionLink
              href="/"
              className="inline-flex min-h-12 items-center rounded-full bg-[#0f7a55] px-7 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors hover:bg-[#1d2b25]"
            >
              Back to home
            </TransitionLink>
            <TransitionLink
              href="/work/"
              className="inline-flex min-h-12 items-center rounded-full border border-[#1d2b25]/25 px-7 font-headline text-xl tracking-wider uppercase transition-colors hover:border-[#0f7a55] hover:text-[#0f7a55]"
            >
              View work
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
