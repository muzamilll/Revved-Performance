"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { SCENE } from "./markup";
import { createInkScene } from "./animate";

// The home opening's drawing. No words in the picture: the headline beside it does the talking.
// It stops when off screen, has a pause button, and holds one finished frame for reduced motion.
const FINISHED = 15.6;

export function InkScene() {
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
    const s = createInkScene(svg.current, sky.current);
    scene.current = s;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.show(FINISHED);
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
  }, []);

  return (
    <>
      <div ref={sky} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#CFCBD0] opacity-0" />
      <div className="ink-stage">
        <svg
          ref={svg}
          viewBox="-500 -40 940 486"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="A technician works on a yellow car on the owner's drive, through sun, cloud and rain. The owner keeps working indoors. A goose in a cap checks the finished job and nods."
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
