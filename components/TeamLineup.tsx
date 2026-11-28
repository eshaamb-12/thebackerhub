"use client";

import { useEffect, useRef } from "react";
import { PLAY_DT, playTracks } from "./teamPlay";

const lineup = [
  { id: "9", role: "YOU", you: true },
  { id: "PM", role: "Project Manager" },
  { id: "1", role: "Sales and Support Specialist" },
  { id: "2", role: "Project Coordinator" },
  { id: "3", role: "Email Marketing Specialist" },
  { id: "4", role: "Copywriter" },
  { id: "5", role: "Graphic Designer" },
  { id: "6", role: "Influencer Marketing Specialist" },
  { id: "7", role: "SMM Specialist" },
  { id: "8", role: "PR Specialist" },
  { id: "10", role: "Advertising Specialist" },
  { id: "11", role: "Partner Relationship Manager" },
];

type PitchPlayer = {
  id: string;
  x: number;
  y: number;
  kit?: "gk" | "pm";
  you?: boolean;
  skin: string;
  hair: string;
};

const players: PitchPlayer[] = [
  { id: "1", x: 270, y: 608.4, kit: "gk", skin: "#e7b48c", hair: "#3a2a22" },
  { id: "2", x: 206, y: 542.4, skin: "#c68642", hair: "#1a1a1a" },
  { id: "3", x: 334, y: 542.4, skin: "#8d5524", hair: "#1a1a1a" },
  { id: "4", x: 119.6, y: 473.6, skin: "#f0c7a0", hair: "#4a3428" },
  { id: "5", x: 420.4, y: 473.6, skin: "#a56b3c", hair: "#1a1a1a" },
  { id: "6", x: 270, y: 402, skin: "#d4a574", hair: "#2a211c" },
  { id: "7", x: 158, y: 333.2, skin: "#6b3f24", hair: "#111" },
  { id: "8", x: 382, y: 333.2, skin: "#e4b48a", hair: "#1a1a1a" },
  { id: "9", x: 270, y: 176.3, you: true, skin: "#e4b48a", hair: "#1a1a1a" },
  { id: "10", x: 417.2, y: 217.6, skin: "#c68642", hair: "#111" },
  { id: "11", x: 122.8, y: 217.6, skin: "#efd0b0", hair: "#5c4030" },
  { id: "PM", x: 510.6, y: 363.5, kit: "pm", skin: "#d4a574", hair: "#1a1a1a" },
];

const END = 16.72;
const GOAL_AT = 9.25;
const BACK_AT = 12.55;
const BALL_BACK = 13.66;
const PAUSE = 0.7;
const CX = 270;
const BALL_OFF: [number, number] = [15.64, -2.76];
const GOALS: [number, number][] = [
  [250.1, 49.3],
  [289.9, 49.3],
];

const swap: Record<string, string> = { "2": "3", "3": "2", "4": "5", "5": "4", "7": "8", "8": "7", "10": "11", "11": "10" };

type Touch = { n: string; r: number; s: number; f: number; h: number; k: number };

const touches: Touch[] = [
  { n: "1", r: 0, s: 0.75, f: 0.312, h: 5.1, k: 1 },
  { n: "2", r: 1.062, s: 1.662, f: 0.427, h: 28.9, k: 0.65 },
  { n: "3", r: 2.089, s: 2.739, f: 0.331, h: 6, k: 0.65 },
  { n: "5", r: 3.07, s: 3.77, f: 0.315, h: 5.2, k: 0.65 },
  { n: "8", r: 4.085, s: 4.305, f: 0.3, h: 4.4, k: 0.65 },
  { n: "6", r: 4.605, s: 5.005, f: 0.324, h: 5.7, k: 0.65 },
  { n: "7", r: 5.33, s: 5.93, f: 0.3, h: 3.5, k: 0.65 },
  { n: "11", r: 6.23, s: 6.51, f: 0.48, h: 4, k: 0.65 },
  { n: "4", r: 6.99, s: 7.65, f: 0.66, h: 34, k: 1 },
  { n: "10", r: 8.31, s: 8.49, f: 0.3, h: 3.1, k: 0.65 },
  { n: "9", r: 8.79, s: 8.91, f: 0.34, h: 5, k: 1 },
];

type CeleMode = "hop" | "pump" | "wings";
const cele: Record<string, [number, number, CeleMode, number][]> = {
  "1": [[0.4, 1.6, "hop", 28], [1.6, 3.3, "pump", 0]],
  "2": [[0.3, 1.5, "hop", 28], [2.55, 3.15, "hop", 28], [3.15, 3.3, "pump", 0]],
  "3": [[0.3, 1.5, "hop", 28], [2.55, 3.15, "hop", 28], [3.15, 3.3, "pump", 0]],
  "4": [[1.48, 1.95, "pump", 0], [1.95, 3.15, "hop", 32], [3.15, 3.3, "pump", 0]],
  "5": [[0.35, 1.55, "hop", 28], [1.55, 2.55, "pump", 0], [2.55, 3.15, "hop", 28], [3.15, 3.3, "pump", 0]],
  "6": [[1.52, 1.95, "pump", 0], [1.95, 3.15, "hop", 32], [3.15, 3.3, "pump", 0]],
  "7": [[1.35, 3.15, "hop", 32], [3.15, 3.75, "pump", 0]],
  "8": [[1.35, 3.15, "hop", 32], [3.15, 3.3, "pump", 0]],
  "9": [[0.12, 1.32, "wings", 0], [1.35, 3.15, "hop", 40], [3.15, 4.2, "pump", 0]],
  "10": [[1.35, 3.15, "hop", 32], [3.15, 3.75, "pump", 0]],
  "11": [[1.71, 1.95, "pump", 0], [1.95, 3.15, "hop", 32], [3.15, 4.2, "pump", 0]],
};

function trackKey(id: string, mirror: boolean) {
  return mirror && swap[id] ? swap[id] : id;
}

function sample(id: string, time: number, mirror: boolean): [number, number] {
  const track = playTracks[trackKey(id, mirror)];
  const last = track.length / 2 - 1;
  const cursor = Math.max(0, Math.min(last, time / PLAY_DT));
  const index = Math.min(last - 1, Math.floor(cursor));
  const amount = cursor - index;
  const read = (point: number, axis: number) => track[2 * Math.max(0, Math.min(last, point)) + axis];
  const spot: [number, number] = [0, 0];
  for (let axis = 0; axis < 2; axis++) {
    const p0 = read(index - 1, axis);
    const p1 = read(index, axis);
    const p2 = read(index + 1, axis);
    const p3 = read(index + 2, axis);
    spot[axis] =
      0.5 *
      (2 * p1 +
        (p2 - p0) * amount +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * amount * amount +
        (3 * p1 - p0 - 3 * p2 + p3) * amount * amount * amount);
  }
  if (mirror) spot[0] = CX * 2 - spot[0];
  return spot;
}

function velocity(id: string, time: number, mirror: boolean): [number, number] {
  const before = sample(id, time - 0.03, mirror);
  const after = sample(id, time + 0.03, mirror);
  return [(after[0] - before[0]) / 0.06, (after[1] - before[1]) / 0.06];
}

function ballOn(id: string, time: number, received: number, mirror: boolean): [number, number] {
  const spot = sample(id, time, mirror);
  const vel = velocity(id, time, mirror);
  const speed = Math.hypot(vel[0], vel[1]);
  const blend = Math.min(1, speed / 40);
  const cycle = (((time - received) / 0.3) % 1 + 1) % 1;
  const reach = 5 + 8 * (cycle < 0.2 ? cycle / 0.2 : (1 - cycle) / 0.8);
  const dirX = speed > 1 ? vel[0] / speed : 0;
  const dirY = speed > 1 ? vel[1] / speed : 0;
  return [
    spot[0] + BALL_OFF[0] + (8 - BALL_OFF[0] + dirX * reach) * blend,
    spot[1] + BALL_OFF[1] + (-1 - BALL_OFF[1] + dirY * reach) * blend,
  ];
}

function actor(index: number, mirror: boolean) {
  const id = touches[index].n;
  return mirror && swap[id] ? swap[id] : id;
}

function celebration(id: string, time: number, mirror: boolean) {
  const clips = cele[trackKey(id, mirror)];
  const since = time - GOAL_AT;
  if (!clips || since < 0) return null;
  for (const clip of clips) {
    if (since >= clip[0] && since < clip[1]) return { mode: clip[2], u: since - clip[0], height: clip[3] };
  }
  return null;
}

type Pose = {
  body: SVGGElement;
  legL: SVGGElement;
  legR: SVGGElement;
  shinL: SVGGElement;
  shinR: SVGGElement;
  armL: SVGGElement;
  armR: SVGGElement;
};

function applyPose(pose: Pose, stride: number, kick: number, bob: number, arms: number, lean: number) {
  pose.body.setAttribute("transform", `translate(0 ${bob.toFixed(2)}) rotate(${lean.toFixed(2)} 20 78)`);
  pose.legL.setAttribute("transform", `rotate(${stride.toFixed(2)} 16 50)`);
  pose.legR.setAttribute("transform", `rotate(${(-stride + kick).toFixed(2)} 24 50)`);
  pose.shinL.setAttribute("transform", `rotate(${(-stride * 0.92).toFixed(2)} 14 66)`);
  pose.shinR.setAttribute("transform", `rotate(${(stride * 0.92 - kick * 0.45).toFixed(2)} 26 66)`);
  pose.armL.setAttribute("transform", `rotate(${(-stride * 0.7 - arms).toFixed(2)} 11 33)`);
  pose.armR.setAttribute("transform", `rotate(${(stride * 0.7 + arms).toFixed(2)} 29 33)`);
}

function hopPose(u: number, height: number) {
  const cycle = (u / 0.6) % 1;
  if (cycle < 0.3) {
    const rise = Math.sin((Math.PI * cycle) / 0.3);
    return { bob: -(6 + (height / 40) * 16 * rise), arms: 20 * rise, stride: 8 * rise };
  }
  const fall = (cycle - 0.3) / 0.7;
  const bounce = Math.min(1, fall / 0.25, (1 - fall) / 0.25);
  return { bob: -(3 + (height / 40) * 8 * bounce), arms: 34 * bounce, stride: 0 };
}

function Figure({ player }: { player: PitchPlayer }) {
  const keeper = player.kit === "gk";
  const shirt = keeper ? "#f2f2f2" : "#161616";
  const shorts = keeper ? "#e4e4e4" : "#101010";
  const socks = keeper ? "#f7f7f7" : "#1a1a1a";
  const collar = player.you ? "#F5B400" : keeper ? "#cfcfcf" : "#fff";
  return (
    <svg viewBox="0 0 40 86" overflow="visible" className="team-fig h-[17cqw] w-[7.6cqw]" aria-hidden="true">
      <ellipse cx="20" cy="82" rx="11" ry="2.2" fill="#000" opacity="0.28" />
      <g data-pose="body">
        <g data-pose="legL">
          <path d="M16 50 L14 66" stroke={player.skin} strokeWidth="5.2" strokeLinecap="round" />
          <g data-pose="shinL">
            <path d="M14 65 L13 80" stroke={socks} strokeWidth="5.4" strokeLinecap="round" />
          </g>
        </g>
        <g data-pose="legR">
          <path d="M24 50 L26 66" stroke={player.skin} strokeWidth="5.2" strokeLinecap="round" />
          <g data-pose="shinR">
            <path d="M26 65 L27 80" stroke={socks} strokeWidth="5.4" strokeLinecap="round" />
          </g>
        </g>
        <path d="M11 46 H29 L26.5 58 H13.5 Z" fill={shorts} />
        <path d="M10.5 30 H29.5 L27.2 48 H12.8 Z" fill={shirt} />
        <path d="M17.2 30 H22.8 L21.6 36.5 H18.4 Z" fill={collar} />
        <g data-pose="armL">
          <path d="M11 33 L5.5 48" stroke={shirt} strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="5.2" cy="49.2" r="2.1" fill={player.skin} />
        </g>
        <g data-pose="armR">
          <path d="M29 33 L34.5 48" stroke={shirt} strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="34.8" cy="49.2" r="2.1" fill={player.skin} />
        </g>
        <circle cx="20" cy="18" r="7.2" fill={player.skin} />
        <path d="M12.6 16.5 Q20 7.5 27.4 16.5 Q24 12.5 20 12.8 Q16 12.5 12.6 16.5" fill={player.hair} />
      </g>
    </svg>
  );
}

export default function TeamLineup() {
  const rootRef = useRef<HTMLElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ball = ballRef.current;
    const trail = trailRef.current;
    if (!root || !ball || !trail) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const marks = new Map<string, HTMLElement[]>();
    root.querySelectorAll<HTMLElement>("[data-n]").forEach((node) => {
      const id = node.dataset.n;
      if (!id) return;
      const group = marks.get(id) ?? [];
      group.push(node);
      marks.set(id, group);
    });

    type Runner = { el: HTMLElement; pose: Pose | null; run: boolean; phase: number; kicked: number };
    const runners = new Map<string, Runner>();
    root.querySelectorAll<HTMLElement>(".team-pl").forEach((el) => {
      const id = el.dataset.n;
      if (!id) return;
      const part = (name: string) => el.querySelector<SVGGElement>(`[data-pose="${name}"]`);
      const body = part("body");
      const legL = part("legL");
      const legR = part("legR");
      const shinL = part("shinL");
      const shinR = part("shinR");
      const armL = part("armL");
      const armR = part("armR");
      const pose =
        body && legL && legR && shinL && shinR && armL && armR ? { body, legL, legR, shinL, shinR, armL, armR } : null;
      runners.set(id, { el, pose, run: false, phase: Math.random(), kicked: -1 });
    });

    const goal = root.querySelector(".team-goal");
    let frame = 0;
    let playing = false;
    let startedAt = 0;
    let lastNow = 0;
    let spin = 0;
    let lastPoint = { x: 285.6, y: 605.6 };
    let holderId = "";
    let passIndex = -1;
    let scored = false;
    let mirror = false;

    const placeBall = (x: number, y: number, lift: number, hidden: boolean) => {
      ball.style.left = `${(x / 540) * 100}%`;
      ball.style.top = `${(y / 690) * 100}%`;
      ball.style.zIndex = String(Math.round(y) + 8);
      ball.style.opacity = hidden ? "0" : "1";
      ball.style.setProperty("--lift", lift.toFixed(3));
      ball.style.setProperty("--spin", `${spin.toFixed(1)}deg`);
    };

    const setHolder = (id: string | null) => {
      const key = id ?? "";
      if (key === holderId) return;
      holderId = key;
      marks.forEach((nodes, mark) => {
        const onPitch = mark === id && mark !== "9";
        const onRow = mark === id;
        nodes.forEach((node) => node.classList.toggle("is-has", node.classList.contains("team-pl") ? onPitch : onRow));
      });
    };

    const tick = (now: number) => {
      if (!playing) return;
      if (!startedAt) {
        startedAt = now;
        lastNow = now;
      }
      const dt = Math.max(0, Math.min(0.05, (now - lastNow) / 1000));
      lastNow = now;
      const elapsed = (now - startedAt) / 1000;
      const cycle = END + PAUSE;
      const loop = Math.floor(elapsed / cycle);
      const local = elapsed - loop * cycle;
      const nextMirror = loop % 2 === 1;
      if (nextMirror !== mirror) {
        mirror = nextMirror;
        passIndex = -1;
        scored = false;
        runners.forEach((runner) => {
          runner.kicked = -1;
          runner.run = false;
        });
      }
      const time = Math.min(local, END);

      runners.forEach((runner, id) => {
        if (!playTracks[id] || !runner.pose) {
          const since = time - GOAL_AT - 0.15;
          const cheering = since >= 0 && time < BACK_AT;
          if (runner.pose) {
            if (cheering) {
              const beat = (since % 0.5) / 0.5;
              const hop = since < 1.5 ? Math.sin(Math.PI * beat) : 0;
              applyPose(runner.pose, 0, 0, -hop * 7, 26 + Math.sin(since * 9) * 10, 0);
            } else {
              applyPose(runner.pose, 0, 0, 0, 0, 0);
            }
          }
          return;
        }

        const spot = sample(id, time, mirror);
        runner.el.style.left = `${(spot[0] / 540) * 100}%`;
        runner.el.style.top = `${(spot[1] / 690) * 100}%`;
        runner.el.style.zIndex = String(Math.round(spot[1]));

        const vel = velocity(id, time, mirror);
        const speed = Math.hypot(vel[0], vel[1]);
        if (runner.run ? speed < 5 : speed > 12) runner.run = !runner.run;

        let kick = 0;
        touches.forEach((touch, index) => {
          if (actor(index, mirror) !== id) return;
          const progress = (time - (touch.s - 0.16)) / 0.3;
          if (progress > 0 && progress < 1) {
            const shaped = progress < 0.25 ? progress / 0.25 : progress > 0.75 ? (1 - progress) / 0.25 : 1;
            const smooth = shaped * shaped * (3 - 2 * shaped);
            kick = Math.min(kick, -68 * smooth * touch.k);
          }
          if (!runner.run && runner.kicked !== index && time >= touch.s - 0.1 && time < touch.s + 0.2) {
            runner.kicked = index;
            runner.el.classList.remove("is-kick");
            void runner.el.offsetWidth;
            runner.el.classList.add("is-kick");
          }
        });

        const cheer = celebration(id, time, mirror);
        let stride = 0;
        let bob = 0;
        let arms = 0;
        let lean = 0;
        if (cheer && cheer.mode !== "wings") {
          if (cheer.mode === "hop") {
            const hop = hopPose(cheer.u, cheer.height);
            stride = hop.stride;
            bob = hop.bob;
            arms = hop.arms;
          } else {
            bob = -2.2 * Math.abs(Math.sin(cheer.u * 9));
            arms = 18 * Math.abs(Math.sin(cheer.u * 9));
          }
        } else if (runner.run) {
          runner.phase += dt * (3.2 + speed / 55);
          const amp = Math.max(0.62, Math.min(1, 0.5 + speed / 100));
          stride = Math.sin(runner.phase * Math.PI * 2) * 54 * amp;
          bob = -Math.abs(Math.sin(runner.phase * Math.PI * 2)) * 3.4 * amp;
          lean = Math.max(-8, Math.min(8, (vel[0] / Math.max(speed, 1)) * 9));
          if (cheer?.mode === "wings") arms = 70 * Math.min(1, cheer.u / 0.18);
        }
        applyPose(runner.pose, stride, kick, bob, arms, lean);
      });

      let holder: string | null = null;
      for (let index = 0; index < touches.length; index++) {
        if (time >= touches[index].r) holder = actor(index, mirror);
      }
      if (time >= touches[touches.length - 1].s) holder = null;

      let point = ballOn(actor(0, mirror), 0, 0, mirror);
      let lift = 0;
      let flying = false;
      let from: [number, number] | null = null;
      let to: [number, number] | null = null;
      let arc = 0;
      let dash = 1;
      let currentPass = -1;

      if (time >= BALL_BACK) {
        const home = sample("1", END, mirror);
        point = [home[0] + BALL_OFF[0], home[1] + BALL_OFF[1]];
      } else {
        for (let index = 0; index < touches.length; index++) {
          const touch = touches[index];
          const last = index === touches.length - 1;
          if (time < touch.s && (index === 0 || time >= touch.r)) {
            point = ballOn(actor(index, mirror), time, touch.r, mirror);
            break;
          }
          const end = last ? touch.s + touch.f : touches[index + 1].r;
          if (time >= touch.s && time < end) {
            const start = ballOn(actor(index, mirror), touch.s, touch.r, mirror);
            const finish = last ? GOALS[mirror ? 1 : 0] : ballOn(actor(index + 1, mirror), end, end, mirror);
            const amount = (time - touch.s) / (end - touch.s);
            const eased = 1 - (1 - amount) * (1 - amount);
            arc = last ? 5 : touch.h;
            point = [start[0] + (finish[0] - start[0]) * eased, start[1] + (finish[1] - start[1]) * eased];
            lift = (4 * arc * eased * (1 - eased)) / 12;
            from = start;
            to = finish;
            dash = 1 - eased;
            flying = true;
            currentPass = index;
            break;
          }
        }
        if (!flying && time >= touches[touches.length - 1].s + touches[touches.length - 1].f) {
          point = [...GOALS[mirror ? 1 : 0]];
        }
      }

      if (time < 0.2) scored = false;
      if (!scored && time >= GOAL_AT) {
        scored = true;
        const nine = runners.get("9")?.el;
        nine?.classList.remove("is-go");
        if (nine) void nine.offsetWidth;
        nine?.classList.add("is-go");
        goal?.classList.remove("is-net");
        goal?.getBoundingClientRect();
        goal?.classList.add("is-net");
      }

      spin += Math.hypot(point[0] - lastPoint.x, point[1] - lastPoint.y) * 2.2;
      lastPoint = { x: point[0], y: point[1] };
      placeBall(point[0], point[1], lift, time >= BACK_AT && time < BALL_BACK);
      setHolder(holder);

      if (flying && from && to) {
        if (currentPass !== passIndex) {
          passIndex = currentPass;
          const controlX = (from[0] + to[0]) / 2;
          const controlY = (from[1] + to[1]) / 2 - 2 * arc;
          trail.setAttribute(
            "d",
            `M${from[0].toFixed(1)} ${from[1].toFixed(1)} Q${controlX.toFixed(1)} ${controlY.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`,
          );
        }
        trail.style.strokeDashoffset = String(dash);
        trail.style.opacity = "0.95";
      } else {
        passIndex = -1;
        trail.style.opacity = "0";
      }

      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        playing = entry.isIntersecting;
        if (playing) {
          startedAt = 0;
          frame = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(frame);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      playing = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="team" ref={rootRef} className="team-lineup bg-[#141414] px-4 py-16 text-white sm:px-6 sm:py-24">
      <style>{`
        .team-lineup .pitch-lines { fill: none; stroke: rgba(255,255,255,.82); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
        .team-lineup .pitch-spots { fill: rgba(255,255,255,.82); }
        .team-lineup .pitch-net { fill: rgba(255,255,255,.1); stroke: rgba(255,255,255,.4); stroke-width: 1; vector-effect: non-scaling-stroke; }
        .team-lineup .pitch-mesh { fill: none; stroke: rgba(255,255,255,.28); stroke-width: 1; vector-effect: non-scaling-stroke; }
        .team-lineup .pitch-post { fill: none; stroke: #fff; stroke-width: 4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
        .team-lineup .team-badge { background: #fff; color: #1a1a1a; }
        .team-lineup .is-you .team-badge,
        .team-lineup .is-has .team-badge,
        .team-lineup .is-hl .team-badge { background: #F5B400; }
        .team-lineup .team-row.is-you .team-no,
        .team-lineup .team-row.is-you .team-role,
        .team-lineup .team-row.is-has .team-no,
        .team-lineup .team-row.is-hl .team-no { color: #F5B400; }
        .team-lineup .team-row.is-hl { background: rgba(255,255,255,.06); }
        .team-lineup .team-fig { transform-origin: 50% 96%; }
        .team-lineup .is-kick .team-fig { animation: team-kick .34s cubic-bezier(.3,.6,.3,1); }
        .team-lineup .is-hl .team-fig { transform: scale(1.08); }
        .team-lineup .team-ball { transform: translate(-50%, -50%) translateY(calc(var(--lift, 0) * -100%)) scale(calc(1 + var(--lift, 0) * .12)) rotate(var(--spin, 0deg)); }
        .team-lineup .is-you.is-go .team-ring { animation: team-ring 1s cubic-bezier(.2,.7,.3,1); }
        .team-lineup .team-goal.is-net { animation: team-net .55s ease; }
        @keyframes team-kick { 40% { transform: translateY(-10%) rotate(-12deg); } }
        @keyframes team-ring { 0% { opacity: 1; transform: translate(-50%, -50%) scale(.35); } to { opacity: 0; transform: translate(-50%, -50%) scale(1.8); } }
        @keyframes team-net { 35% { opacity: .35; } }
        @media (prefers-reduced-motion: reduce) {
          .team-lineup .team-trail { display: none; }
        }
      `}</style>
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="text-[clamp(40px,4.6vw,64px)] leading-none font-medium tracking-[-0.02em]">Team</h2>
            <p className="mt-5 max-w-[640px] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-pretty">
              Every campaign gets 10 to 12 experts, one in each position, coached by your project manager. We build the chances. You score.
            </p>
          </div>
          <a
            href="#team"
            className="group inline-flex items-center gap-2.5 border-b-2 border-[#F5B400] py-2.5 pb-1 text-base font-medium whitespace-nowrap"
          >
            Meet the team
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[minmax(320px,1fr)_minmax(0,560px)] lg:gap-16">
          <div className="order-2 mx-auto w-full max-w-[640px] lg:order-1">
            <p className="mb-3.5 text-[13px] font-medium tracking-[0.14em] text-[#9a9a9a] uppercase">Line-up</p>
            <ul className="list-none border-b border-white/12">
              {lineup.map((player) => (
                <li
                  key={player.id}
                  data-n={player.id}
                  className={`team-row grid grid-cols-[52px_minmax(0,1fr)] items-baseline gap-x-2 border-t border-white/12 px-1.5 py-3.5 ${player.you ? "is-you" : ""}`}
                  onMouseEnter={() => {
                    rootRef.current?.querySelectorAll(`[data-n="${player.id}"]`).forEach((node) => node.classList.add("is-hl"));
                  }}
                  onMouseLeave={() => {
                    rootRef.current?.querySelectorAll(`[data-n="${player.id}"]`).forEach((node) => node.classList.remove("is-hl"));
                  }}
                >
                  <span className="team-no text-[17px] leading-tight font-medium text-[#9a9a9a] tabular-nums transition-colors">
                    {player.id}
                  </span>
                  <span className="team-role text-[19px] leading-tight font-medium max-sm:text-[17.5px]">{player.role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="team-board order-1 mx-auto w-full max-w-[600px] [container-type:inline-size]">
            <div className="relative aspect-[540/690] overflow-hidden rounded-[14px] bg-[#588c3c]">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 540 690" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <pattern id="team-stripes" width="540" height="64" patternUnits="userSpaceOnUse">
                    <rect width="540" height="32" fill="#4c7d32" />
                    <rect y="32" width="540" height="32" fill="#588c3c" />
                  </pattern>
                </defs>
                <rect width="540" height="690" fill="url(#team-stripes)" />
                <g className="pitch-lines">
                  <polygon points="52.4,635.9 52.4,58.0 487.6,58.0 487.6,635.9" />
                  <polyline points="52.4,347.0 487.6,347.0" />
                  <polygon points="270.0,296.6 273.8,296.7 277.6,297.0 281.4,297.6 285.2,298.3 288.8,299.3 292.4,300.4 295.9,301.8 299.3,303.3 302.5,305.1 305.6,307.0 308.6,309.1 311.4,311.3 314.0,313.8 316.5,316.3 318.7,319.0 320.7,321.8 322.5,324.7 324.1,327.7 325.5,330.8 326.6,333.9 327.4,337.1 328.1,340.4 328.4,343.7 328.6,347.0 328.4,350.3 328.1,353.5 327.4,356.8 326.6,360.0 325.5,363.1 324.1,366.2 322.5,369.2 320.7,372.1 318.7,374.9 316.5,377.6 314.0,380.2 311.4,382.6 308.6,384.8 305.6,386.9 302.5,388.8 299.3,390.6 295.9,392.1 292.4,393.5 288.8,394.6 285.2,395.6 281.4,396.4 277.6,396.9 273.8,397.2 270.0,397.3 266.2,397.2 262.4,396.9 258.6,396.4 254.8,395.6 251.2,394.6 247.6,393.5 244.1,392.1 240.7,390.6 237.5,388.8 234.4,386.9 231.4,384.8 228.6,382.6 226.0,380.2 223.5,377.6 221.3,374.9 219.3,372.1 217.5,369.2 215.9,366.2 214.5,363.1 213.4,360.0 212.6,356.8 211.9,353.5 211.6,350.3 211.4,347.0 211.6,343.7 211.9,340.4 212.6,337.1 213.4,333.9 214.5,330.8 215.9,327.7 217.5,324.7 219.3,321.8 221.3,319.0 223.5,316.3 226.0,313.8 228.6,311.3 231.4,309.1 234.4,307.0 237.5,305.1 240.7,303.3 244.1,301.8 247.6,300.4 251.2,299.3 254.8,298.3 258.6,297.6 262.4,297.0 266.2,296.7 270.0,296.6" />
                  <polyline points="141.0,635.9 141.0,545.1 399.0,545.1 399.0,635.9" />
                  <polyline points="211.4,635.9 211.4,605.6 328.6,605.6 328.6,635.9" />
                  <polyline points="223.2,545.1 224.6,543.6 226.1,542.1 227.6,540.7 229.2,539.3 230.8,537.9 232.5,536.7 234.3,535.5 236.1,534.3 238.0,533.2 239.9,532.2 241.8,531.2 243.8,530.3 245.9,529.5 248.0,528.7 250.1,528.0 252.2,527.4 254.4,526.8 256.6,526.4 258.8,525.9 261.0,525.6 263.2,525.4 265.5,525.2 267.7,525.1 270.0,525.0 272.3,525.1 274.5,525.2 276.8,525.4 279.0,525.6 281.2,525.9 283.4,526.4 285.6,526.8 287.8,527.4 289.9,528.0 292.0,528.7 294.1,529.5 296.2,530.3 298.2,531.2 300.1,532.2 302.0,533.2 303.9,534.3 305.7,535.5 307.5,536.7 309.2,537.9 310.8,539.3 312.4,540.7 313.9,542.1 315.4,543.6 316.8,545.1" />
                  <polyline points="141.0,58.0 141.0,148.8 399.0,148.8 399.0,58.0" />
                  <polyline points="211.4,58.0 211.4,88.3 328.6,88.3 328.6,58.0" />
                  <polyline points="316.8,148.8 315.4,150.3 313.9,151.8 312.4,153.3 310.8,154.6 309.2,156.0 307.5,157.2 305.7,158.5 303.9,159.6 302.0,160.7 300.1,161.7 298.2,162.7 296.2,163.6 294.1,164.4 292.0,165.2 289.9,165.9 287.8,166.5 285.6,167.1 283.4,167.6 281.2,168.0 279.0,168.3 276.8,168.6 274.5,168.8 272.3,168.9 270.0,168.9 267.7,168.9 265.5,168.8 263.2,168.6 261.0,168.3 258.8,168.0 256.6,167.6 254.4,167.1 252.2,166.5 250.1,165.9 248.0,165.2 245.9,164.4 243.8,163.6 241.8,162.7 239.9,161.7 238.0,160.7 236.1,159.6 234.3,158.5 232.5,157.2 230.8,156.0 229.2,154.6 227.6,153.3 226.1,151.8 224.6,150.3 223.2,148.8" />
                </g>
                <g className="pitch-spots">
                  <circle cx="270" cy="575.4" r="1.8" />
                  <circle cx="270" cy="347" r="1.8" />
                  <circle cx="270" cy="118.5" r="1.8" />
                </g>
                <g>
                  <rect className="pitch-net" x="230.2" y="635.9" width="79.6" height="15.7" />
                  <path className="pitch-mesh" d="M239 635.9V651.7M247.9 635.9V651.7M256.7 635.9V651.7M265.6 635.9V651.7M274.4 635.9V651.7M283.3 635.9V651.7M292.1 635.9V651.7M301 635.9V651.7M230.2 641.2H309.8M230.2 646.4H309.8" />
                  <polyline className="pitch-post" points="230.2,635.9 309.8,635.9" />
                  <g className="team-goal">
                    <rect className="pitch-net" x="230.2" y="42.3" width="79.6" height="15.7" />
                    <path className="pitch-mesh" d="M239 42.3V58M247.9 42.3V58M256.7 42.3V58M265.6 42.3V58M274.4 42.3V58M283.3 42.3V58M292.1 42.3V58M301 42.3V58M230.2 47.5H309.8M230.2 52.8H309.8" />
                    <polyline className="pitch-post" points="230.2,58 309.8,58" />
                  </g>
                </g>
                <path ref={trailRef} className="team-trail" d="M0 0" pathLength={1} fill="none" stroke="#F5B400" strokeWidth="2.4" strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }} />
              </svg>

              {players.map((player) => (
                <div
                  key={player.id}
                  data-n={player.id}
                  className={`team-pl absolute z-[1] ${player.you ? "is-you" : ""}`}
                  style={{ left: `${(player.x / 540) * 100}%`, top: `${(player.y / 690) * 100}%`, zIndex: Math.round(player.y) }}
                  onMouseEnter={(event) => {
                    rootRef.current?.querySelectorAll(`[data-n="${player.id}"]`).forEach((node) => node.classList.add("is-hl"));
                    event.currentTarget.classList.add("is-hl");
                  }}
                  onMouseLeave={() => {
                    rootRef.current?.querySelectorAll(`[data-n="${player.id}"]`).forEach((node) => node.classList.remove("is-hl"));
                  }}
                >
                  <span className="absolute bottom-[0.4cqw] left-1/2 -translate-x-1/2">
                    <Figure player={player} />
                  </span>
                  {player.you ? (
                    <span className="team-ring pointer-events-none absolute top-1/2 left-1/2 size-[11cqw] rounded-full border-2 border-[#F5B400] opacity-0" />
                  ) : null}
                  <span className="team-badge absolute top-[1.2cqw] left-1/2 grid h-[4.8cqw] min-w-[4.8cqw] -translate-x-1/2 place-items-center rounded-full px-[1cqw] text-[2.4cqw] leading-none font-semibold shadow-[0_3px_8px_-4px_rgba(0,0,0,.55)] tabular-nums">
                    {player.id}
                  </span>
                </div>
              ))}

              <div
                ref={ballRef}
                className="team-ball pointer-events-none absolute top-[87.8%] left-[52.6%] z-[20] size-[2.3cqw]"
                style={{ ["--lift" as string]: 0, ["--spin" as string]: "0deg" }}
              >
                <i className="absolute inset-x-[8%] -bottom-[20%] h-[42%] rounded-full bg-black/40 opacity-[calc(var(--lift)*0.35)]" />
                <svg viewBox="-50 -50 100 100" className="relative h-full w-full drop-shadow-[0_2px_2px_rgba(0,0,0,.4)]">
                  <circle r="46" fill="#fff" />
                  <polygon points="0,-18 17.1,-5.6 10.6,14.6 -10.6,14.6 -17.1,-5.6" fill="#1e1e1e" />
                  <path d="M0 -18 V-40 M17.1 -5.6 L36 -12 M10.6 14.6 L22 34 M-10.6 14.6 L-22 34 M-17.1 -5.6 L-36 -12" stroke="#1e1e1e" strokeWidth="3" fill="none" />
                  <circle r="46" fill="none" stroke="#1e1e1e" strokeWidth="3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
