"use client";
import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import "./feature.css";

const chapters = {
  about: [
    0,
    "About us",
    "Our",
    "story",
    "Since 2001, a magazine founded in Tripoli has given students across North Lebanon a place to tell their stories.",
    "Our journey",
  ],
  news: [
    1,
    "The newsroom",
    "Student inventors earn",
    "a national patent",
    "Students receive a patent from Lebanon’s Ministry of Economy and Trade.",
    "Story details",
  ],
  schools: [
    2,
    "School directory",
    "Find your",
    "school",
    "Explore North Lebanon’s schools, from teaching languages to special programmes.",
    "Search schools",
  ],
  universities: [
    3,
    "University guide",
    "Where to",
    "next?",
    "Discover campuses, explore majors and compare your options across North Lebanon.",
    "Search universities",
  ],
  events: [
    4,
    "Events archive",
    "What’s",
    "on",
    "Relive a summer of performances, exhibitions and open days in Tripoli.",
    "Event calendar",
  ],
  magazine: [
    5,
    "Magazine archive",
    "The",
    "magazine",
    "Explore student voices, interviews and campus life in our print archive.",
    "Preview issue",
  ],
  contact: [
    6,
    "Contact",
    "Get in",
    "touch",
    "Pitch a story, share an event or ask our newsroom a question.",
    "Write to us",
  ],
} as const;
export default function Feature({
  page,
  detail,
  onSearch,
  onStory,
}: {
  page: keyof typeof chapters;
  detail?: string;
  onSearch?: (q: string) => void;
  onStory?: () => void;
}) {
  const [id, label, title, end, body, cta] = chapters[page];
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.19]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const still = useReducedMotion();
  return (
    <header className={"issueHero issue-" + page} ref={root}>
      <motion.div
        className="editionBackdrop"
        style={{
          backgroundImage: "url(/edition/" + id + ".webp)",
          ...(still ? {} : { scale, y }),
        }}
      >
        {onSearch && (
          <video
            ref={video}
            muted
            playsInline
            loop
            preload="none"
            hidden={!playing}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            src={page === "schools" ? "/schools-hero.mp4" : "/uni-hero.mp4"}
          />
        )}
      </motion.div>
      <div className="editionIntro">
        <small>{label}</small>
        <h1>
          {title} <em>{end}</em>
        </h1>
        <p>{body}</p>
        {onStory ? (
          <button className="editionButton" onClick={onStory}>
            {cta} →
          </button>
        ) : (
          !onSearch && (
            <a className="editionButton" href="#browse">
              {cta} ↓
            </a>
          )
        )}
        {onSearch && (
          <button
            className="editionPlay"
            onClick={() => {
              const v = video.current;
              if (v)
                playing
                  ? v.pause()
                  : void v.play().catch(() => setPlaying(false));
            }}
          >
            {playing ? "Ⅱ Pause" : "▶ Play campus film"}
          </button>
        )}
      </div>
      {onSearch && (
        <form
          role="search"
          className="editionSearch"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(
              String(new FormData(e.currentTarget).get("query") || "").trim(),
            );
            document.getElementById("browse")?.scrollIntoView();
          }}
        >
          <input
            type="search"
            name="query"
            aria-label={cta}
            placeholder={
              page === "schools"
                ? "School name or location"
                : "University, major or city"
            }
          />
          <span>{detail}</span>
          <button className="editionButton">Search →</button>
        </form>
      )}
      {page === "events" && (
        <a className="editionTicket" href="#browse">
          <small>SHABAB NEWS　/　SUMMER ’26</small>
          <strong>
            Student
            <br />
            Talent Show
          </strong>
          <b>TRIPOLI　 •　 20 JUN</b>
        </a>
      )}
    </header>
  );
}
