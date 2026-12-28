"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { SCENE } from "./markup";
import { createInkScene } from "./animate";

type Clip = "batteries" | "servicing" | "brakes" | "diagnostics";

// The ink line drawing. No words in the picture: the headline beside it does the talking.
// With no clip it is the home opening's full story; with one, that service's job as a short loop.
// It stops when off screen, has a pause button, and holds one finished frame for reduced motion.
const STORY = {
  finished: 15.6,
  label: "A technician works on a yellow car on the owner's drive, through sun, cloud and rain. The owner keeps working indoors. A goose in a cap checks the finished job and nods.",
};
const CLIPS: Record<Clip, { finished: number; label: string }> = {
  batteries: { finished: 6.2, label: "On a cloudy day a technician carries a new battery to a yellow car on the drive and fits it. The headlights come on and a goose in a cap nods." },
  servicing: { finished: 5.6, label: "In the sun a technician works under the bonnet of a yellow car on the drive. A goose in a cap checks the finished job and nods." },
  brakes: { finished: 5.9, label: "In the rain a technician works under a tent, taking a wheel off a yellow car to reach the brakes. A goose in a cap watches from the window and nods." },
  diagnostics: { finished: 6.8, label: "A technician plugs a laptop into a yellow car on the drive. A goose in a cap walks over, he turns the screen round to show it, and the goose nods." },
};

export function InkScene({ clip }: { clip?: Clip }) {
  const { finished, label } = clip ? CLIPS[clip] : STORY;
  const svg = React.useRef<SVGSVGElement>(null);
  const sky = React.useRef<HTMLDivElement>(null);
  const scene = React.useRef<ReturnType<typeof createInkScene> | null>(null);
  const onScreen = React.useRef(true);
  const paused = React.useRef(false);
  const [isPaused, setIsPaused] = React.useState(false);

  const setPaused = (value: boolean) => {
    paused.current = value;
    setIsPaused(value);
    if (value) scene.current?.pause();
    else if (onScreen.current) scene.current?.play();
  };

  React.useEffect(() => {
    if (!svg.current || !sky.current) return;
    const s = createInkScene(svg.current, sky.current, clip);
    scene.current = s;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.show(finished);
      paused.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the setting is only known in the browser
      setIsPaused(true);
    }
    const io = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
      if (onScreen.current && !paused.current) s.play();
      else s.pause();
    });
    io.observe(svg.current);
    return () => {
      io.disconnect();
      s.pause();
    };
  }, [clip, finished]);

  return (
    <>
      <div ref={sky} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#CFCBD0] opacity-0" />
      <div className={clip ? "ink-clip" : "ink-stage"}>
        <svg
          ref={svg}
          viewBox={clip ? "0 28 390 390" : "-500 -40 940 486"}
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label={label}
          dangerouslySetInnerHTML={{ __html: SCENE }}
        />
      </div>
      <button
        type="button"
        onClick={() => setPaused(!isPaused)}
        aria-label={isPaused ? "Play animation" : "Pause animation"}
        className="absolute bottom-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream text-ink"
      >
        {isPaused ? <Play className="h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
      </button>
    </>
  );
}

/** A service page's own short loop, in a card. */
export function InkClip({ clip }: { clip: Clip }) {
  return (
    <div className="relative isolate overflow-hidden rounded-[22px] bg-[#F6F4F0] text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <InkScene clip={clip} />
    </div>
  );
}
