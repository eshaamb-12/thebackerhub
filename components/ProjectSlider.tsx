"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const projects = [
  {
    name: "BB-777",
    amount: "$7,133,869",
    image: "/new/newcommer06.webp",
    alt: "BB-777 retro boombox on a subway platform",
  },
  {
    name: "Circular Ring 2",
    amount: "$4,078,500",
    image: "/new/newcommer07.webp",
    alt: "Circular Ring 2 smart rings in four finishes",
  },
  {
    name: "Kode Dot",
    amount: "$3,366,566",
    image: "/new/newcommer08.webp",
    alt: "Kode Dot pocket device, front and back",
  },
  {
    name: "Lumia 2 Smart Earrings",
    amount: "$2,030,193",
    image: "/new/newcommer09.webp",
    alt: "Lumia 2 smart earring worn on an ear",
  },
  {
    name: "Kamingo",
    amount: "$1,813,977",
    image: "/new/newcommer10.webp",
    alt: "Kamingo e-bike kit mounted on a bicycle",
  },
  {
    name: "Pico",
    amount: "$1,500,698",
    image: "/new/newcommer11.webp",
    alt: "Pico smart planter with a growing plant",
  },
  {
    name: "Hyphen",
    amount: "$1,761,446",
    image: "/new/newcommer12.webp",
    alt: "Runner wearing Hyphen earbuds",
  },
  {
    name: "AEKE K1",
    amount: "$1,420,168",
    image: "/new/newcommer13.webp",
    alt: "Woman training with the AEKE K1 home gym",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M7 17 17 7M8 7h9v9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Card({
  project,
  loopStart = false,
  hidden = false,
}: {
  project: (typeof projects)[number];
  loopStart?: boolean;
  hidden?: boolean;
}) {
  return (
    <a
      href="#projects"
      data-loop={loopStart ? "" : undefined}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group relative block aspect-[3/4] w-[210px] shrink-0 overflow-hidden rounded-[18px] bg-neutral-100 sm:w-[236px]"
    >
      <Image
        src={project.image}
        alt={hidden ? "" : project.alt}
        fill
        sizes="236px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white text-neutral-950 shadow-sm transition duration-200 group-hover:rotate-45 group-hover:bg-[#F5B400] sm:size-10">
        <ArrowIcon />
      </span>
      <span className="absolute inset-x-2.5 bottom-2.5 flex flex-col gap-0.5 rounded-xl bg-white px-3.5 py-2.5">
        <span className="text-[14px] leading-tight font-medium text-neutral-950">
          {project.name}
        </span>
        <span className="text-[13px] leading-tight text-neutral-500">
          <span className="font-semibold text-neutral-950">{project.amount}</span>{" "}
          raised
        </span>
      </span>
    </a>
  );
}

export default function ProjectSlider() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<(() => void) | null>(null);
  const nextRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.dataset.reduced = "true";
      return;
    }

    const dup = track.querySelector<HTMLElement>("[data-loop]");
    let loop = 0;
    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined;
      loop = dup && first ? dup.offsetLeft - first.offsetLeft : 0;
    };

    let x = 0;
    let paused = false;
    let last = 0;
    let tween: { from: number; to: number; t0: number } | null = null;
    let frame = 0;

    const wrap = (value: number) =>
      loop ? ((value % loop) + loop) % loop : 0;

    const step = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (!loop) measure();

      if (tween) {
        const progress = Math.min((now - tween.t0) / 520, 1);
        const eased = 1 - (1 - progress) ** 3;
        x = tween.from + (tween.to - tween.from) * eased;
        if (progress >= 1) {
          x = wrap(tween.to);
          tween = null;
        }
      } else if (!paused && loop) {
        x = wrap(x + (loop / 52000) * dt);
      }

      track.style.transform = `translate3d(${-wrap(x)}px,0,0)`;
      frame = requestAnimationFrame(step);
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") paused = true;
    };
    const onLeave = () => {
      paused = false;
    };
    const nudge = (direction: number) => {
      const card = track.children[0] as HTMLElement | undefined;
      const following = track.children[1] as HTMLElement | undefined;
      if (!card) return;
      const stride = following
        ? following.offsetLeft - card.offsetLeft
        : card.offsetWidth;
      if (!stride) return;
      const base = tween ? tween.to : x;
      const index = base / stride;
      const target =
        direction > 0
          ? (Math.floor(index + 0.15) + 1) * stride
          : (Math.ceil(index - 0.15) - 1) * stride;
      tween = { from: x, to: target, t0: performance.now() };
    };

    measure();
    prevRef.current = () => nudge(-1);
    nextRef.current = () => nudge(1);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      prevRef.current = null;
      nextRef.current = null;
    };
  }, []);

  const move = (direction: number) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && rootRef.current) {
      rootRef.current.scrollBy({
        left: direction * 240,
        behavior: "smooth",
      });
      return;
    }
    if (direction < 0) prevRef.current?.();
    else nextRef.current?.();
  };

  return (
    <section
      id="projects"
      ref={rootRef}
      aria-label="Launches we ran"
      className="relative mt-4 overflow-hidden data-[reduced=true]:overflow-x-auto"
    >
      <div ref={trackRef} className="flex w-max gap-3 sm:gap-4">
        {projects.map((project) => (
          <Card key={project.name} project={project} />
        ))}
        {projects.map((project, index) => (
          <Card
            key={`${project.name}-loop`}
            project={project}
            loopStart={index === 0}
            hidden
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous launch"
        onClick={() => move(-1)}
        className="absolute top-1/2 left-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-neutral-950 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_18px_-8px_rgba(30,30,30,0.35)] transition hover:bg-[#F5B400]"
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
          <path
            d="M20 12H5M11 6 5 12l6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next launch"
        onClick={() => move(1)}
        className="absolute top-1/2 right-3 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-neutral-950 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_18px_-8px_rgba(30,30,30,0.35)] transition hover:bg-[#F5B400]"
      >
        <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
          <path
            d="M4 12h15M13 6l6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      </button>
    </section>
  );
}
