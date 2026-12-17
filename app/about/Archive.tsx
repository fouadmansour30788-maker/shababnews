"use client";
import { useState, useRef, useEffect } from "react";
import "./archive.css";
import Link from "next/link";
import Counter from "@/components/ui/Counter";
const history = [
  [
    "2001",
    "The beginning",
    "Firas Mawlawi launches Shabab News in Tripoli.",
    "/paper/0.webp",
  ],
  [
    "Print",
    "Free monthly issues",
    "Schools distribute free copies to students.",
    "/edition/2.webp",
  ],
  [
    "Campus",
    "Student voices",
    "Students share their achievements across Lebanon.",
    "/paper/5.webp",
  ],
  [
    "Online",
    "A digital newsroom",
    "The website brings interviews and news to more readers.",
    "/edition/0.webp",
  ],
  [
    "Mobile",
    "News on the go",
    "Students can follow coverage on their phones.",
    "/edition/1.webp",
  ],
  [
    "Today",
    "A wider community",
    "Contributors share stories on video and social media.",
    "/paper/4.webp",
  ],
];
export default function About() {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!,
      book = el.querySelector<HTMLElement>(".aJourney")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function paint() {
      frame = 0;
      const top = book.getBoundingClientRect().top;
      const t = reduce.matches
        ? 1
        : Math.min(
            1,
            Math.max(
              0,
              -top /
                Math.max(
                  1,
                  book.offsetHeight - book.firstElementChild!.clientHeight,
                ),
            ),
          );
      el.style.setProperty("--fold", String(t));
      el.style.setProperty(
        "--shift",
        Math.min(innerHeight, window.scrollY) * 0.4 + "px",
      );
      el.style.setProperty(
        "--progress",
        String(
          Math.min(1, scrollY / Math.max(1, el.offsetHeight - innerHeight)),
        ),
      );
    }
    function tick() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", tick);
    window.addEventListener("resize", tick);
    reduce.addEventListener("change", tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      reduce.removeEventListener("change", tick);
    };
  }, []);
  function chapter(n: number) {
    setIndex(n);
    const book = root.current!.querySelector<HTMLElement>(".aJourney")!;
    if (book.getBoundingClientRect().top + book.offsetHeight > innerHeight + 1)
      book.scrollIntoView({
        block: "end",
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  const [date, title, copy, src] = history[index];
  return (
    <div className="living" ref={root}>
      <div className="aMeter" />
      <section className="aOpening">
        <img alt="" src="/edition/7.webp" fetchPriority="high" />
        <div>
          <small>About Shabab News　 /　 Lebanon</small>
          <h1>
            Born&nbsp;in
            <br />
            Tripoli<span>.</span>
          </h1>
          <p>
            In 2001, a free student magazine began making its way through the
            schools of Tripoli. This is how it grew.
          </p>
          <a href="#browse">Open the archive　↓</a>
        </div>
        <strong aria-hidden>2001</strong>
      </section>
      <section className="aJourney" id="browse">
        <div className="aStage">
          <small>01　/　Our journey</small>
          <div className="aBook">
            <div className="aPhoto">
              <img key={src} src={src} alt="" />
            </div>
            <div className="aPage" aria-live="polite">
              <small>Shabab News　 /　 0{index + 1}</small>
              <strong>{date}</strong>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
            <div className="aCover" aria-hidden>
              <img src="/paper/0.webp" alt="" />
            </div>
          </div>
          <div className="aControls">
            <button
              aria-label="Previous chapter"
              onClick={() => chapter((index + 5) % 6)}
            >
              ←
            </button>
            {history.map(([name], i) => (
              <button
                key={name}
                aria-label={name}
                aria-pressed={index === i}
                onClick={() => chapter(i)}
              >
                <span>{name}</span>
              </button>
            ))}
            <button
              aria-label="Next chapter"
              onClick={() => chapter((index + 1) % 6)}
            >
              →
            </button>
          </div>
        </div>
      </section>
      <section className="aFounder">
        <figure>
          <img src="/firas.jpg" alt="Firas Mawlawi" />
        </figure>
        <div>
          <small>02　/　Our founder</small>
          <blockquote>
            “Every student deserves a platform that works for them. This is our
            gift to Lebanon’s next generation.”
          </blockquote>
          <b>Firas Mawlawi</b>
          <p>Founder &amp; CEO, Shabab News</p>
        </div>
      </section>
      <section className="aDigital">
        <img src="/edition/1.webp" alt="" />
        <div>
          <small>03　/　The digital edition</small>
          <h2>
            From print
            <br />
            to phone<span>.</span>
          </h2>
          <p>
            Today, students can read a classmate’s story on the way to school,
            watch a campus interview or send us news from their own classroom.
          </p>
          <Link href="/news">Read our coverage　↗</Link>
        </div>
      </section>
      <section className="aReach">
        <small>04　/　Our impact</small>
        <h2>
          Beyond Tripoli<span>.</span>
        </h2>
        <div>
          {[
            "Years active",
            "Articles published",
            "Readers",
            "Institutions",
            "Team members",
          ].map((name, i) => (
            <div key={name}>
              <strong>
                <Counter
                  target={[24, 500, 50, 200, 20][i]}
                  suffix={i === 2 ? "K+" : "+"}
                />
              </strong>
              {name}
            </div>
          ))}
        </div>
      </section>
      <section className="aCrew">
        <small>05　/　Our team</small>
        <h2>
          Behind the bylines<span>.</span>
        </h2>
        <p>
          Meet the student journalists, photographers and editors who bring each
          story to life.
        </p>
        <video
          controls
          playsInline
          preload="none"
          poster="/edition/0.webp"
          src="/team.mp4"
          aria-label="Meet our team"
        />
      </section>
      <section className="aClose">
        <img src="/paper/5.webp" alt="" />
        <div>
          <small>06　/　Join us</small>
          <h2>
            Your story
            <br />
            goes here.
          </h2>
          <Link href="/contact?topic=join#message">Join the team　↗</Link>
        </div>
      </section>
    </div>
  );
}
