"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { SCENE } from "./markup";
import { createDpfStory, DPF_LENGTH } from "./dpf";

// The DPF page's loop: inside the car at night, out on the same drive as the other loops, then inside
// again as the week goes by. Same behaviour as InkClip: stops off screen, pause button, one still frame
// for reduced motion.
const LABEL =
  "At night a DPF warning light comes on in a car parked on the drive, beside a dealer's quote of £1,800 for a new DPF. Outside, a technician plugs a laptop into the yellow car and revs it; grey smoke puffs out and the goose behind the car jumps and runs round the front. The smoke clears, the goose comes back and nods. Inside, in the morning, a hand folds the quote into the glovebox, the days go by on the car's screen, and the light stays off. Still off.";
const STILL = 20.4;

export function DpfClip() {
  const out = React.useRef<SVGSVGElement>(null);
  const inside = React.useRef<SVGSVGElement>(null);
  const sky = React.useRef<HTMLDivElement>(null);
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
    if (!out.current || !inside.current || !sky.current) return;
    const s = createDpfStory(out.current, sky.current, inside.current);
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
    io.observe(out.current);
    return () => {
      io.disconnect();
      s.pause();
    };
  }, []);

  return (
    <div className="relative isolate overflow-hidden rounded-[22px] bg-[#F6F4F0] text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)]">
      <div ref={sky} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#CFCBD0] opacity-0" />
      <div className="ink-clip" role="img" aria-label={LABEL} data-length={DPF_LENGTH}>
        <svg ref={out} viewBox="0 28 390 390" preserveAspectRatio="xMidYMax slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SCENE }} />
        <svg ref={inside} viewBox="0 0 390 390" aria-hidden="true" className="absolute inset-0 h-full w-full" />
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
