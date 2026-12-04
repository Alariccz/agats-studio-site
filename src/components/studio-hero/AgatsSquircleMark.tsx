"use client";

import React from "react";
import { AGATS_CREAM, AGATS_EMERALD } from "./logoGeometry";

interface AgatsSquircleMarkProps {
  className?: string;
  bgColor?: string;
  strokeColor?: string;
  spiralGroupRef?: React.RefObject<SVGGElement | null>;
  spiralPathRef?: React.RefObject<SVGPathElement | null>;
  stemPathRef?: React.RefObject<SVGPathElement | null>;
  "aria-hidden"?: boolean;
}

export function AgatsSquircleMark({
  className = "size-8",
  bgColor = AGATS_EMERALD,
  strokeColor = AGATS_CREAM,
  spiralGroupRef,
  spiralPathRef,
  stemPathRef,
  "aria-hidden": ariaHidden = true,
}: AgatsSquircleMarkProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
    >
      <rect width="512" height="512" rx="112" fill={bgColor} />
      <svg x="116" y="124" width="280" height="264" viewBox="40 40 140 132">
        <g
          ref={spiralGroupRef}
          stroke={strokeColor}
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            ref={spiralPathRef}
            d="M113 100 A13 13 0 0 0 87 100 A26 26 0 0 0 139 100 A39 39 0 0 0 61 100 A52 52 0 0 0 165 100"
          />
          <path ref={stemPathRef} d="M165 61 V152" />
        </g>
      </svg>
    </svg>
  );
}
