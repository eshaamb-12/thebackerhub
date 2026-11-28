"use client";

import { useEffect, useState } from "react";

const INITIAL = "whole campaign";

const WORDS = [
  "advertising",
  "influencer marketing",
  "PR",
  "social media marketing",
  "email marketing",
  "lead generation",
  "campaign page creation",
  "content creation",
  "pledge management",
  "sales and support",
];

const SEQUENCE = [...WORDS, INITIAL];

export default function TypeLine() {
  const [text, setText] = useState(INITIAL);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    let index = -1;
    let current = INITIAL;
    let target = "";
    let phase: "hold" | "del" | "type" = "hold";
    let timer = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      setTyping(true);

      if (phase === "hold") {
        index += 1;
        target = SEQUENCE[index % SEQUENCE.length];
        phase = "del";
        timer = window.setTimeout(tick, index === 0 ? 1800 : 1400);
        return;
      }

      if (phase === "del") {
        current = current.slice(0, -1);
        setText(current);
        if (current.length === 0) {
          phase = "type";
          timer = window.setTimeout(tick, 200);
        } else {
          timer = window.setTimeout(tick, 24);
        }
        return;
      }

      current = target.slice(0, current.length + 1);
      setText(current);
      if (current.length >= target.length) {
        phase = "hold";
        timer = window.setTimeout(tick, 1);
      } else {
        timer = window.setTimeout(tick, 50);
      }
    };

    timer = window.setTimeout(tick, 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span
      aria-hidden="true"
      className="inline-block whitespace-nowrap bg-[linear-gradient(transparent_46%,#f6c431_46%,#f6c431_92%,transparent_92%)] [box-decoration-break:clone]"
    >
      <style>{`
        @keyframes type-blink { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .type-caret { animation: none; }
        }
      `}</style>
      {text},
      <span
        className={`type-caret ml-[0.08em] inline-block h-[0.78em] w-[0.07em] bg-current align-[-0.06em] ${typing ? "[animation:type-blink_1s_steps(1)_infinite]" : "hidden"}`}
      />
    </span>
  );
}
