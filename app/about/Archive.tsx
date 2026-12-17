"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import "./archive.css";

const chapters = [
  [
    "About us　/　Est. 2001",
    "Look",
    "closer.",
    "Shabab News is a Lebanese student publication founded in Tripoli. We report on life in schools and universities across Lebanon.",
    "/edition/7.webp",
    "/paper/4.webp",
  ],
  [
    "Origins　/　Tripoli",
    "Free to",
    "read.",
    "In 2001, Firas Mawlawi launched Shabab News. Schools distributed free copies of the monthly magazine to students.",
    "/edition/5.webp",
    "/paper/0.webp",
  ],
  [
    "Our founder　/　Firas Mawlawi",
    "A place",
    "to speak.",
    "“Every student deserves a platform that works for them. This is our gift to Lebanon’s next generation.”",
    "/edition/2.webp",
    "/firas.jpg",
  ],
  [
    "On campus　/　Lebanon",
    "In their",
    "words.",
    "Students brought their achievements, questions and ideas to the page. Their stories connected classrooms across Lebanon.",
    "/paper/6.webp",
    "/paper/5.webp",
  ],
  [
    "Digital　/　Our newsroom",
    "Print to",
    "phone.",
    "The magazine moved online. Students can now read an interview between classes or watch a campus story on the way home.",
    "/edition/1.webp",
    "/paper/7.webp",
  ],
  [
    "Our impact　/　The team",
    "50K+",
    "readers.",
    "Our team of 20+ has published over 500 articles. In more than two decades, Shabab News has connected with over 200 institutions.",
    "/edition/4.webp",
    "/edition/0.webp",
  ],
  [
    "Join us　/　Next edition",
    "Your turn",
    "to tell it.",
    "Pitch a story from your school, photograph a campus event or join our student newsroom.",
    "/edition/3.webp",
    "/paper/3.webp",
  ],
];
export default function Archive() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = root.current!;
    const panels = Array.from(el.querySelectorAll<HTMLElement>(".zoomChapter"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const height = panels[0].offsetHeight;
      const animate =
        !reduced.matches &&
        height <= innerHeight + 1 &&
        panels.every((p) => p.offsetHeight === height);
      const progress = -el.getBoundingClientRect().top / height;
      el.classList.toggle("zoomActive", animate);
      panels.forEach((p, i) => {
        const offset = progress - i;
        const enter = Math.max(0, Math.min(1, offset + 1));
        const exit =
          i === panels.length - 1 ? 0 : Math.max(0, Math.min(1, offset));
        p.inert =
          animate &&
          Math.max(0, Math.min(panels.length - 1, Math.round(progress))) !== i;
        p.style.setProperty("--rise", Math.round((1 - enter) * height) + "px");
        p.style.setProperty("--radius", 110 * enter * enter + "vmax");
        p.style.setProperty("--exit", String(exit));
        p.style.visibility =
          animate && (offset < -1 || exit === 1) ? "hidden" : "visible";
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    panels.forEach((p) => observer.observe(p));
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <>
      <div className="zoomStory" ref={root}>
        {chapters.map(([tag, line, end, text, bg, photo], i) => {
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <section
              className="zoomChapter"
              key={tag}
              id={i === 1 ? "browse" : "story-" + i}
            >
              <div
                className="zoomBackdrop"
                style={{ backgroundImage: "url(" + bg + ")" }}
              />
              <div className="zoomCopy">
                <small>{tag}</small>
                <Heading>
                  {line}
                  <br />
                  {end}
                </Heading>
                <p>{text}</p>
                {i === 4 && <Link href="/news">Explore our coverage　↗</Link>}
                {i === 5 && (
                  <button onClick={() => dialog.current?.showModal()}>
                    ▶　Meet our team
                  </button>
                )}
                {i === 6 && (
                  <Link href="/contact?topic=join#message">
                    Join the team　↗
                  </Link>
                )}
              </div>
              <div className="zoomLens">
                <img
                  alt={i === 2 ? "Firas Mawlawi" : ""}
                  src={photo}
                  fetchPriority={i === 0 ? "high" : "auto"}
                />
              </div>
              <div className="zoomFoot">
                <span>0{i + 1}　 ───　 07</span>
                <button
                  onClick={() => {
                    const target =
                      root.current!.children[(i + 1) % chapters.length];
                    if (target)
                      window.scrollTo({
                        top:
                          root.current!.getBoundingClientRect().top +
                          scrollY +
                          Array.from(root.current!.children)
                            .slice(0, (i + 1) % chapters.length)
                            .reduce(
                              (sum, node) =>
                                sum + (node as HTMLElement).offsetHeight,
                              0,
                            ),
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      });
                  }}
                >
                  {i === 6 ? "Back to top ↑" : "Scroll ↓"}
                </button>
              </div>
            </section>
          );
        })}
      </div>
      <dialog
        className="zoomMovie"
        ref={dialog}
        aria-label="Meet our team"
        onClose={(e) => e.currentTarget.querySelector("video")?.pause()}
      >
        <button onClick={() => dialog.current?.close()}>Close　×</button>
        <video
          controls
          playsInline
          preload="none"
          poster="/edition/0.webp"
          src="/team.mp4"
          aria-label="Meet our team"
        />
      </dialog>
    </>
  );
}
