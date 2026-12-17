"use client";
import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import "./feature.css";
import "./paper.css";
const pages = {
  about: [
    "01 | About us",
    "It Began",
    "in Tripoli",
    "Shabab News is a Lebanese student publication founded in Tripoli in 2001. What started as a printed magazine now connects students, schools and universities across Lebanon.",
    "Our story",
    "/paper/0.webp",
  ],
  contact: [
    "07 | Contact",
    "Let’s",
    "connect",
    "Get in touch with the Shabab News team. Ask a question, pitch an idea, collaborate, or share a story from your school or community in Lebanon.",
    "Reach out",
    "/paper/1.webp",
  ],
  universities: [
    "04 | Universities",
    "Universities",
    "Your future starts here",
    "The Lebanese student guide to universities, majors, scholarships and campus life across North Lebanon.",
    "Explore universities",
    "/paper/2.webp",
  ],
  magazine: [
    "01 | Shabab News",
    "The voice of",
    "Lebanese students",
    "Student stories, campus life and fresh perspectives from schools and universities across Lebanon.",
    "Explore the magazine",
    "/paper/3.webp",
  ],
  schools: [
    "03 | Schools",
    "Find your",
    "school",
    "Compare schools, explore programmes and find a learning community in North Lebanon.",
    "Explore schools",
    "/edition/2.webp",
  ],
  news: [
    "02 | The newsroom",
    "Student inventors earn",
    "a national patent",
    "Students receive a patent from Lebanon’s Ministry of Economy and Trade.",
    "Story details",
    "/edition/1.webp",
  ],
  events: [
    "05 | Events",
    "What’s on",
    "in Tripoli",
    "Explore the summer 2026 archive of student performances, exhibitions and university open days.",
    "Event calendar",
    "/edition/4.webp",
  ],
} as const;
export default function Feature({
  page,
  onStory,
  onSearch,
  detail,
}: {
  page: keyof typeof pages;
  onStory?: () => void;
  onSearch?: (v: string) => void;
  detail?: string;
}) {
  const [label, first, last, body, cta, img] = pages[page];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const reduced = useReducedMotion();
  const [play, set] = useState(false);
  return (
    <header ref={ref} className={"issueHero paperHero issue-" + page}>
      <div className="paperCopy">
        <small>
          <b>{label.slice(0, 2)}</b>
          {label.slice(2)}
        </small>
        <h1>
          {first}{" "}
          <span>
            {last}
            <b>.</b>
          </span>
        </h1>
        <p>{body}</p>
        {onStory ? (
          <button className="inkBtn" onClick={onStory}>
            {cta}　→
          </button>
        ) : (
          <a className="inkBtn" href="#browse">
            {cta}　→
          </a>
        )}
        {page === "magazine" && (
          <a className="paperLink" href="/about">
            About us →
          </a>
        )}
        {onSearch && (
          <button className="paperLink" onClick={() => set(!play)}>
            {play ? "Close film ×" : "Campus film ▶"}
          </button>
        )}
      </div>
      <motion.div className="paperArt" style={reduced || play ? {} : { y }}>
        {play ? (
          <video
            autoPlay
            controls
            playsInline
            src={page === "schools" ? "/schools-hero.mp4" : "/uni-hero.mp4"}
          />
        ) : (
          <>
            <img src={img} alt="" />
            {page === "magazine" && (
              <div className="mast">
                <strong>
                  ◆ SHABAB
                  <br />　 NEWS
                </strong>
                <span>
                  <b>06</b>
                  <br />
                  MAGAZINE<small>The student edition</small>
                </span>
              </div>
            )}
            {page === "contact" && (
              <svg viewBox="0 0 500 200" aria-hidden>
                <path d="M0 180 Q65 102 190 130 C335 158 325 4 285 30 S308 141 390 7" />
              </svg>
            )}
            {page === "events" && (
              <a className="editionTicket" href="#browse">
                <small>SHABAB NEWS</small>
                <strong>
                  Student
                  <br />
                  Talent Show
                </strong>
                TRIPOLI • 20 JUN
              </a>
            )}
          </>
        )}
      </motion.div>
    </header>
  );
}
export function Panorama() {
  const views = [
    "/paper/2.webp",
    "/paper/5.webp",
    "/edition/3.webp",
    "/paper/7.webp",
    "/paper/6.webp",
  ];
  const [index, pick] = useState(0);
  return (
    <section className="paperSplit panorama">
      <div>
        <small>01　 ─────────</small>
        <h2>
          Panoramic
          <br />
          Campus Explorer
        </h2>
        <p>
          Move across the image or swipe to explore illustrated views of campus
          life and the Lebanese coast.
        </p>
        <a href="#browse" className="outlineBtn">
          Explore campuses　→
        </a>
      </div>
      <div>
        <div
          key={index}
          className="pano"
          tabIndex={0}
          aria-label="Scrollable campus illustration"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              const el = e.currentTarget;
              el.scrollLeft =
                ((el.scrollWidth - el.clientWidth) *
                  (e.clientX - el.getBoundingClientRect().left)) /
                el.clientWidth;
            }
          }}
        >
          <img src={views[index]} alt="Campus life illustration" />
        </div>
        <div className="miniViews">
          {views.map((v, i) => (
            <button
              aria-pressed={index === i}
              aria-label={"View " + (i + 1)}
              key={v}
              onClick={() => pick(i)}
            >
              <img src={v} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
