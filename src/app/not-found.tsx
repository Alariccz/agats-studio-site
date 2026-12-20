import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found",
};

// Unmatched URLs only get the root layout, so this one adds SiteShell itself.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundView />
    </SiteShell>
  );
}
