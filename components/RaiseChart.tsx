"use client";

import { useEffect, useRef, useState } from "react";

const MAX = 1_000_000;
const SCALE = 0.8475;

const days: { tcf: number; typical: number }[] = [
  { tcf: 706240, typical: 238266 },
  { tcf: 227741, typical: 74198 },
  { tcf: 171350, typical: 51907 },
  { tcf: 155475, typical: 42697 },
  { tcf: 183324, typical: 46132 },
  { tcf: 269919, typical: 65015 },
  { tcf: 257752, typical: 49669 },
  { tcf: 226601, typical: 38854 },
  { tcf: 221651, typical: 43385 },
  { tcf: 150880, typical: 34989 },
  { tcf: 146174, typical: 32160 },
  { tcf: 230133, typical: 51347 },
  { tcf: 343836, typical: 70653 },
  { tcf: 295789, typical: 44368 },
  { tcf: 393898, typical: 80213 },
  { tcf: 289464, typical: 64226 },
  { tcf: 235534, typical: 44581 },
  { tcf: 676283, typical: 111285 },
  { tcf: 690547, typical: 145815 },
  { tcf: 445671, typical: 103781 },
  { tcf: 310408, typical: 82618 },
  { tcf: 438187, typical: 131721 },
  { tcf: 373221, typical: 99268 },
  { tcf: 379555, typical: 64986 },
  { tcf: 404584, typical: 117329 },
  { tcf: 244849, typical: 38568 },
  { tcf: 187593, typical: 44408 },
  { tcf: 251422, typical: 67934 },
  { tcf: 219655, typical: 48390 },
  { tcf: 176401, typical: 36340 },
  { tcf: 183949, typical: 31991 },
  { tcf: 111803, typical: 27001 },
  { tcf: 173811, typical: 45804 },
  { tcf: 149762, typical: 27458 },
  { tcf: 232728, typical: 58091 },
  { tcf: 177629, typical: 48987 },
  { tcf: 306903, typical: 87506 },
  { tcf: 226610, typical: 62715 },
  { tcf: 152711, typical: 30474 },
  { tcf: 155669, typical: 23350 },
  { tcf: 152858, typical: 32352 },
  { tcf: 106177, typical: 25856 },
  { tcf: 84750, typical: 20927 },
  { tcf: 192308, typical: 55648 },
  { tcf: 329024, typical: 58861 },
  { tcf: 299566, typical: 70407 },
  { tcf: 378166, typical: 92833 },
  { tcf: 443284, typical: 132399 },
  { tcf: 460014, typical: 146695 },
  { tcf: 484854, typical: 167314 },
  { tcf: 548555, typical: 219422 },
];

const grid = [
  { label: "$250,000", at: 0.2119 },
  { label: "$500,000", at: 0.4237 },
  { label: "$750,000", at: 0.6356 },
  { label: "$1,000,000", at: 0.8475 },
];

const ticks = [
  { label: "Day 1", at: 0.98 },
  { label: "Day 10", at: 18.63 },
  { label: "Day 20", at: 38.24 },
  { label: "Day 30", at: 57.84 },
  { label: "Day 40", at: 77.45 },
  { label: "Day 51", at: 99.02 },
];

function money(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

function heightOf(value: number) {
  return (value / MAX) * SCALE * 100;
}

export default function RaiseChart() {
  const plotRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const pointer = useRef<{ x: number; id: number } | null>(null);
  const [split, setSplit] = useState(49.02);
  const [hover, setHover] = useState<number | null>(null);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const tile = tileRef.current;
    if (!tile) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGrown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          requestAnimationFrame(() => setGrown(true));
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(tile);
    return () => observer.disconnect();
  }, []);

  const ratioFrom = (clientX: number) => {
    const rect = plotRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return split / 100;
    return (clientX - rect.left) / rect.width;
  };

  const moveSplit = (clientX: number) => {
    const next = Math.min(100, Math.max(0, ratioFrom(clientX) * 100));
    setSplit(next);
  };

  const dayAt = (clientX: number) => {
    const ratio = Math.min(0.999, Math.max(0, ratioFrom(clientX)));
    return Math.floor(ratio * days.length);
  };

  const startDrag = (event: React.PointerEvent) => {
    dragging.current = true;
    try {
      plotRef.current?.setPointerCapture(event.pointerId);
    } catch {
      // The pointer can already be gone if the gesture ends early.
    }
    setHover(null);
    moveSplit(event.clientX);
  };

  return (
    <section ref={tileRef} className="bg-[#1a1a1a] px-4 py-16 text-white sm:px-6 sm:py-24">
      <h2 className="mx-auto mb-8 max-w-[760px] text-center text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] text-pretty sm:mb-12">
        On average we raise <span className="whitespace-nowrap text-[#F5B400]">60% more</span>{" "}
        than other campaigns
      </h2>

      <figure className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[14px] bg-[#2a2a2a] px-4 pt-6 pb-5 sm:px-8 sm:pt-9 sm:pb-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[30%] -left-[10%] aspect-[1.4] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(245,180,0,0.2),transparent)]"
        />
        <figcaption className="sr-only">
          Pledged per day. TCF campaigns are on the left of the line you drag,
          and typical campaigns are on the right.
        </figcaption>

        <div className="relative mb-3.5 h-9 text-[13px] font-medium sm:text-base">
          <span className="absolute top-0 left-0 inline-flex items-center gap-2 sm:gap-2.5">
            <i className="size-2 rounded-full bg-[#F5B400]" />
            TCF campaigns
          </span>
          <span className="absolute top-0 left-[min(calc(62px+(100%-62px)*25/51),calc(100%-134px))] inline-flex items-center gap-2 text-neutral-400 sm:left-[calc(84px+(100%-84px)*25/51)] sm:gap-2.5">
            <i className="size-2 rounded-full bg-[#d9d9d9]" />
            Typical campaigns
          </span>
        </div>

        <div className="relative pl-[62px] sm:pl-[84px]">
          <div
            ref={plotRef}
            className="relative h-[210px] touch-pan-y cursor-ew-resize select-none sm:h-[280px] lg:h-[340px]"
            onPointerDown={(event) => {
              pointer.current = { x: event.clientX, id: event.pointerId };
              const onHandle = (event.target as HTMLElement).closest("[data-handle]");
              if (event.pointerType === "mouse" || onHandle) {
                startDrag(event);
                if (event.pointerType === "mouse") event.preventDefault();
              }
            }}
            onPointerMove={(event) => {
              if (pointer.current && !dragging.current) {
                if (Math.abs(event.clientX - pointer.current.x) > 6) {
                  startDrag(event);
                }
              }
              if (dragging.current) {
                moveSplit(event.clientX);
                return;
              }
              if (event.pointerType !== "mouse") return;
              if ((event.target as HTMLElement).closest("[data-handle]")) {
                setHover(null);
                return;
              }
              setHover(dayAt(event.clientX));
            }}
            onPointerUp={(event) => {
              if (pointer.current && !dragging.current) {
                const onHandle = (event.target as HTMLElement).closest("[data-handle]");
                if (!onHandle) setHover(dayAt(event.clientX));
              }
              pointer.current = null;
              dragging.current = false;
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && !dragging.current) setHover(null);
            }}
          >
            {grid.map((line) => (
              <span
                key={line.label}
                className="absolute right-0 left-0 border-t border-dashed border-white/10"
                style={{ bottom: `${line.at * 100}%` }}
              >
                <span className="absolute top-0 right-[calc(100%+8px)] -translate-y-1/2 text-[10px] whitespace-nowrap text-neutral-400 tabular-nums sm:right-[calc(100%+12px)] sm:text-xs">
                  {line.label}
                </span>
              </span>
            ))}

            <div className="absolute inset-0 border-b border-white/10">
              <Bars side="tcf" split={split} grown={grown} />
              <Bars side="typical" split={split} grown={grown} />
              {hover !== null ? (
                <span
                  className="pointer-events-none absolute top-[-6px] bottom-0 rounded-t-md bg-white/8"
                  style={{
                    left: `calc(${(hover / days.length) * 100}% - 2px)`,
                    width: `calc(${100 / days.length}% + 4px)`,
                  }}
                />
              ) : null}
            </div>

            <button
              type="button"
              data-handle
              role="slider"
              aria-label="Drag to compare TCF and typical campaigns"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              className="absolute top-[-14px] bottom-[-8px] z-10 w-11 -translate-x-1/2 cursor-ew-resize touch-none outline-none"
              style={{ left: `${split}%` }}
              onKeyDown={(event) => {
                const step = event.shiftKey ? 10 : 2;
                if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                  event.preventDefault();
                  setSplit((value) => Math.min(100, value + step));
                } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                  event.preventDefault();
                  setSplit((value) => Math.max(0, value - step));
                } else if (event.key === "Home") {
                  event.preventDefault();
                  setSplit(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  setSplit(100);
                }
              }}
            >
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/90" />
              <span className="absolute top-1/2 left-1/2 h-9 w-2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white" />
            </button>

            {hover !== null ? (
              <div
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-[10px] bg-white px-3 py-2.5 text-[13px] text-neutral-950 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]"
                style={{
                  left: `${((hover + 0.5) / days.length) * 100}%`,
                  top: `${100 - heightOf(Math.max(days[hover].tcf, days[hover].typical))}%`,
                }}
              >
                <p className="mb-1 text-xs text-neutral-500">Day {hover + 1}</p>
                <p className="flex items-center gap-2">
                  <i className="size-2 rounded-full bg-[#F5B400]" />
                  TCF campaigns
                  <b className="ml-3 text-base font-medium tabular-nums">
                    {money(days[hover].tcf)}
                  </b>
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <i className="size-2 rounded-full bg-neutral-400" />
                  Typical campaigns
                  <b className="ml-3 text-base font-medium tabular-nums">
                    {money(days[hover].typical)}
                  </b>
                </p>
              </div>
            ) : null}
          </div>

          <div className="relative mt-3 h-3 text-[10px] text-neutral-400 sm:text-xs">
            {ticks.map((tick, index) => (
              <span
                key={tick.label}
                className={`absolute whitespace-nowrap ${
                  index === 0
                    ? "left-0"
                    : index === ticks.length - 1
                      ? "right-0"
                      : "max-sm:hidden -translate-x-1/2"
                }`}
                style={
                  index === 0 || index === ticks.length - 1
                    ? undefined
                    : { left: `${tick.at}%` }
                }
              >
                {tick.label}
              </span>
            ))}
          </div>
        </div>
      </figure>
    </section>
  );
}

function Bars({
  side,
  split,
  grown,
}: {
  side: "tcf" | "typical";
  split: number;
  grown: boolean;
}) {
  const gold = side === "tcf";
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-end gap-px sm:gap-[3px]"
      style={{
        clipPath: gold
          ? `inset(0 ${100 - split}% 0 0)`
          : `inset(0 0 0 ${split}%)`,
      }}
    >
      {days.map((day, index) => (
        <span key={index} className="relative h-full min-w-0 flex-1">
          <i
            className={`absolute inset-x-0 bottom-0 origin-bottom rounded-t-[3px] transition-transform duration-700 ease-out ${
              gold
                ? "bg-[linear-gradient(rgba(245,180,0,0.85),rgba(245,180,0,0.25))] shadow-[inset_0_2px_0_#F5B400]"
                : "bg-[linear-gradient(rgba(217,217,217,0.45),rgba(217,217,217,0.1))] shadow-[inset_0_2px_0_#d9d9d9]"
            } ${grown ? "scale-y-100" : "scale-y-0"}`}
            style={{
              height: `${heightOf(gold ? day.tcf : day.typical)}%`,
              transitionDelay: grown ? `${200 + index * 16}ms` : "0ms",
            }}
          />
        </span>
      ))}
    </div>
  );
}
