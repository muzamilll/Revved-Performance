"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { createDpfStory, DPF_LENGTH } from "./dpf";

// The DPF page's loop: the same ink world as the other loops, in close-ups, because this page is about
// the job itself. Same behaviour as InkClip: stops off screen, pause button, one still frame for
// reduced motion.
const LABEL =
  "At night a car's DPF warning light comes on, beside a dealer's quote of £1,800 for a new DPF. On the drive, a technician reads the soot level on a laptop, puts cleaner in at the exhaust and revs the car. Grey smoke puffs out and the goose watching from behind the car jumps and runs off. The smoke clears, the soot reading drops, and the goose comes back and nods. In the morning the light is still off.";
const STILL = 12.6;

export function DpfClip() {
  const svg = React.useRef<SVGSVGElement>(null);
  const story = React.useRef<ReturnType<typeof createDpfStory> | null>(null);
  const onScreen = React.useRef(true);
  const paused = React.useRef(false);
  const [isPaused, setIsPaused] = React.useState(false);

  const setPaused = (value: boolean) => {
    paused.current = value;
    setIsPaused(value);
    if (value) story.current?.pause();
    else if (onScreen.current) story.current?.play();
  };

  React.useEffect(() => {
    if (!svg.current) return;
    const s = createDpfStory(svg.current);
    story.current = s;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.show(STILL);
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
    <div className="relative isolate overflow-hidden rounded-[22px] bg-[#F6F4F0] text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <div className="ink-clip">
        <svg ref={svg} viewBox="0 0 390 390" role="img" aria-label={LABEL} data-length={DPF_LENGTH} />
      </div>
      <button
        type="button"
        onClick={() => setPaused(!isPaused)}
        aria-label={isPaused ? "Play animation" : "Pause animation"}
        className="absolute bottom-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream text-ink"
      >
        {isPaused ? <Play className="h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
      </button>
    </div>
  );
}
