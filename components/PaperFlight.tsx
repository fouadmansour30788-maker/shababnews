"use client";
import { useEffect, useRef } from "react";

type Point = [number, number, number];
type Stop = [number, number, number, number, number];
const rad = Math.PI / 180;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Print a single sheet once. Each facet below uses its own local paper coordinates.
function newsprint() {
  const page = document.createElement("canvas");
  page.width = 1000;
  page.height = 640;
  const g = page.getContext("2d")!;
  g.fillStyle = "#fff7e6";
  g.fillRect(0, 0, 1000, 640);
  g.fillStyle = "#202322";
  g.font = "900 92px Georgia,serif";
  g.fillText("Shabab News", 64, 115);
  g.fillRect(38, 135, 900, 6);
  g.fillStyle = "#008d89";
  g.fillRect(38, 146, 900, 8);
  g.font = "bold 23px sans-serif";
  g.fillText("TRIPOLI     /     STUDENT EDITION     •     2001", 60, 187);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = "#353531";
    g.fillRect(35 + 185 * i, 214, 162, 12);
    for (let j = 0; j < 39; j++) {
      g.fillStyle = j % 10 === 9 ? "#877f71" : "#5d594f";
      g.fillRect(
        35 + 185 * i,
        238 + 10 * j,
        j % 8 === 7 ? 90 : 150 + 10 * Math.sin(j * i + 1),
        4,
      );
    }
  }
  g.fillStyle = "#007d7c";
  g.fillRect(0, 600, 1000, 40);
  return page;
}

// Rotate the four paper faces about the longitudinal crease and project them
// into a common view. Shared vertices keep the wings joined during banking.
function drawPlane(
  ctx: CanvasRenderingContext2D,
  paper: HTMLCanvasElement,
  bank: number,
  pitch: number,
) {
  const tip: Point = [0.55, 0, 0];
  const tail: Point = [-0.46, 0, -0.24];
  const near: Point = [-0.34, 0.052, 0],
    far: Point = [-0.34, -0.052, 0];
  const left: Point = [-0.53, -0.41, 0.055],
    right: Point = [-0.53, 0.41, 0.055];
  function project([x, y, z]: Point): Point {
    const h = y * Math.sin(bank) + z * Math.cos(bank);
    const d = x * Math.sin(pitch) + h * Math.cos(pitch);
    const k = 1 / (1 - d * 0.32);
    return [
      (x * Math.cos(pitch) - h * Math.sin(pitch)) * k,
      (y * Math.cos(bank) - z * Math.sin(bank)) * k,
      d,
    ];
  }
  const faces = [
    { verts: [tip, far, tail], color: "#74685a" },
    { verts: [tip, tail, near], color: "#bdb29c" },
    { verts: [tip, left, far], color: "" },
    { verts: [tip, near, right], color: "" },
  ].map(({ verts, color }, i) => ({ v: verts.map(project), color, i }));
  const depth = (f: (typeof faces)[number]) =>
    f.v.reduce((s, p) => s + p[2], 0);
  faces.sort((a, b) => depth(a) - depth(b));
  for (const {
    v: [a, b, c],
    color,
    i,
  } of faces) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.closePath();
    ctx.fillStyle = color || "#fff4dd";
    ctx.fill();
    if (!color) {
      ctx.save();
      ctx.clip();
      const top = i === 2 ? c : b,
        bottom = i === 2 ? b : c;
      // The outer edge is the top of the upper wing, the crease the top of the lower one.
      const origin = i === 2 ? bottom : top;
      const other = i === 2 ? top : bottom;
      ctx.transform(
        (a[0] - origin[0]) / 1000,
        (a[1] - origin[1]) / 1000,
        (other[0] - origin[0]) / 640,
        (other[1] - origin[1]) / 640,
        origin[0],
        origin[1],
      );
      if (i === 2) ctx.drawImage(paper, 0, 195, 1000, 445, 0, 0, 1000, 640);
      else ctx.drawImage(paper, 0, 0);
      ctx.restore();
      ctx.fillStyle =
        "rgba(58,41,18," +
        (0.14 + (i === 2 ? 1 : -1) * Math.sin(bank) * 0.14) +
        ")";
      ctx.fill();
    }
    ctx.strokeStyle = color ? "#716659" : "#fffcf0";
    ctx.lineWidth = 0.003;
    ctx.stroke();
    ctx.restore();
  }
}

export default function PaperFlight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const main = canvas.closest("main")!;
    const paper = newsprint(),
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const parts = [
      ".paperArt",
      "#browse",
      "#message",
      ".pitch",
      ".paperFAQ",
    ].map((s) => main.querySelector<HTMLElement>(s)!);
    let width = 0,
      height = 0,
      dpr = 1,
      path: Stop[] = [],
      frame = 0,
      scroll = window.scrollY,
      mouse = 0,
      lean = 0;
    const start = performance.now();
    function measure() {
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const [hero, browse, form, pitch, faq] = parts.map((el) =>
        el.getBoundingClientRect(),
      );
      const sy = window.scrollY;
      const mobile = width < 761;
      const launch = hero.top + sy + hero.height * 0.47;
      const right = 0.945 * width,
        left = 0.055 * width;
      const edge = Math.min(width * 0.098, 155);
      const at = (r: DOMRect) => r.top + sy;
      const center = width * 0.5;
      const gap = mobile ? 46 : 74;
      // Each stop records document Y, X, wingspan, heading and roll.
      path = [
        [
          launch,
          hero.left + hero.width * 0.53,
          Math.min(hero.width * (mobile ? 0.78 : 0.7), 615),
          -26,
          33,
        ],
        [
          launch + (at(browse) - launch) * 0.68,
          width * 0.88,
          edge * 1.3,
          38,
          57,
        ],
        [at(browse), right, edge, 80, 26],
        [at(browse) + browse.height * 0.62, right, edge * 0.8, 98, -24],
        [at(form) - gap, right, edge, 117, -39],
        [at(form), center, edge * 1.45, 172, -54],
        [at(form) + gap, left, edge, 134, -19],
        [at(form) + form.height * 0.45, left, edge * 0.8, 78, 42],
        [at(pitch) - gap, left, edge, 65, 28],
        [at(pitch) + pitch.height * 0.24, width * 0.24, width * 0.2, 21, 53],
        [
          at(pitch) + pitch.height * 0.68,
          mobile ? left : width * 0.38,
          edge,
          80,
          18,
        ],
        [at(faq) - gap, mobile ? left : width * 0.42, edge, 44, 34],
        [at(faq), width * 0.7, edge * 1.3, 8, 54],
        [at(faq) + gap, right, edge, 63, 20],
        [at(faq) + faq.height * 0.72, right, edge * 0.82, 98, -25],
        [at(faq) + faq.height - 12, width * 0.84, edge, 153, -49],
      ];
      request();
    }
    function sample(y: number) {
      let i = 1;
      while (i < path.length - 1 && path[i][0] < y) i++;
      const a = path[i - 1],
        b = path[i],
        t = clamp((y - a[0]) / Math.max(1, b[0] - a[0]));
      const k = t * t * (3 - 2 * t);
      return a.map((v, j) => v + (b[j] - v) * (j === 0 ? t : k));
    }
    function paint(now: number) {
      frame = 0;
      const delta = window.scrollY - scroll;
      scroll += delta * 0.22;
      lean += (mouse - lean) * 0.12;
      const first = path[0],
        last = path[path.length - 1];
      const y = reduce.matches
        ? first[0]
        : Math.max(
            first[0],
            Math.min(
              last[0],
              scroll +
                first[0] +
                (height * 0.51 - first[0]) *
                  Math.min(1, scroll / Math.max(1, path[2][0] * 0.75)),
            ),
          );
      const [docY, x, size, heading, roll] = sample(y);
      const cy = docY - window.scrollY;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const entry = reduce.matches
        ? 1
        : 1 - (1 - clamp((now - start) / 1450)) ** 3;
      if (cy > -size && cy < height + size) {
        ctx.save();
        ctx.beginPath();
        const len = Math.min(340, width * 0.36);
        for (let n = 0; n <= 70; n++) {
          const t = n / 70;
          const prev = y - len * (1 - t);
          if (prev < first[0]) {
            const u = (first[0] - prev) / len;
            ctx.lineTo(
              first[1] -
                first[2] * (0.32 + 0.37 * u) +
                Math.sin(u * 8) * len * 0.09,
              first[0] -
                window.scrollY +
                first[2] * (0.12 + 0.28 * u) +
                Math.sin(u * 6) * len * 0.13,
            );
          } else {
            const p = sample(prev);
            ctx.lineTo(p[1], p[0] - window.scrollY);
          }
        }
        ctx.strokeStyle = "#008f90";
        ctx.globalAlpha = 0.75;
        ctx.setLineDash([6, 9]);
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.translate(
          x - (1 - entry) * size * 0.54,
          cy + (1 - entry) * size * 0.19,
        );
        ctx.rotate((heading + lean * 5 - (1 - entry) * 16) * rad);
        ctx.scale(size, size);
        ctx.save();
        ctx.translate(0.028, 0.065);
        ctx.filter = "blur(" + Math.min(19, size * 0.04) + "px)";
        ctx.fillStyle = "#38280540";
        ctx.beginPath();
        ctx.moveTo(0.53, 0);
        ctx.lineTo(-0.5, -0.26);
        ctx.lineTo(-0.35, 0);
        ctx.lineTo(-0.52, 0.25);
        ctx.fill();
        ctx.restore();
        drawPlane(
          ctx,
          paper,
          (roll + lean * 13 + Math.max(-15, Math.min(15, delta * 0.15))) * rad,
          (12 + lean * 6) * rad,
        );
        ctx.restore();
      }
      if (
        !reduce.matches &&
        (entry < 1 || Math.abs(delta) > 0.3 || Math.abs(lean - mouse) > 0.003)
      )
        request();
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType === "mouse" && !reduce.matches) {
        mouse = (e.clientX / width) * 2 - 1;
        request();
      }
    }
    const observer = new ResizeObserver(measure);
    parts.forEach((el) => observer.observe(el));
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", pointer);
    reduce.addEventListener("change", request);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", pointer);
      reduce.removeEventListener("change", request);
    };
  }, []);
  return <canvas aria-hidden ref={ref} className="flightCanvas" />;
}
