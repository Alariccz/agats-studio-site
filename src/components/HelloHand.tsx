import React from "react";
import styles from "./HelloHand.module.css";

/** Cut-paper hand that waves. Two layers, so only the hand moves. */
export function HelloHand({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={className}>
      <span className={styles.hand}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/hello-back.webp" alt="" width={800} height={760} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/hello-hand.webp" alt="" width={800} height={760} />
      </span>
    </span>
  );
}
