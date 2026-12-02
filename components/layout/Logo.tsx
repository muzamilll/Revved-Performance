import * as React from "react";
import Link from "next/link";
import { cn } from "../../lib/utils";
import { WORDMARK as W } from "./wordmarkPaths";

type Tone = "plum" | "cream" | "dark";

// The Revved wordmark: REVVED with the second V picked out, PERFORMANCE spaced out underneath.
// On plum and dark the V is yellow; on cream it turns plum-gold so it still reads.
const colours: Record<Tone, { main: string; v: string; perf: string }> = {
  plum: { main: "#F4F2F0", v: "#FFD500", perf: "#E3C2D3" },
  dark: { main: "#F4F2F0", v: "#FFD500", perf: "#E3C2D3" },
  cream: { main: "#693C56", v: "#C9A227", perf: "#693C56" },
};

// Sized by font-size: the logo is 1.6em tall, so existing text-[..] classes keep working.
export function Wordmark({ tone = "plum", className }: { tone?: Tone; className?: string }) {
  const c = colours[tone];
  return (
    <span className={cn("inline-flex leading-none", className)}>
      <svg
        viewBox={`0 0 ${W.width} ${W.height}`}
        style={{ height: "1.6em", width: "auto" }}
        role="img"
        aria-label="Revved Performance"
      >
        <g transform={`translate(${W.revX} 0)`}>
          <path d={W.main} fill={c.main} />
          <path d={W.v} fill={c.v} />
        </g>
        <g transform={`translate(${W.perfX} ${W.perfY}) scale(${W.perfScale})`}>
          <path d={W.perf} fill={c.perf} />
        </g>
      </svg>
    </span>
  );
}

type LogoProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: Tone };

export function Logo({ className, tone = "plum", ...props }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Revved Performance home"
      className={cn("inline-flex min-h-[44px] items-center rounded-sm", className)}
      {...props}
    >
      <Wordmark tone={tone} className="text-[21px] min-[400px]:text-[23px] xl:text-[25px]" />
    </Link>
  );
}
