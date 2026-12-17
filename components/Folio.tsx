"use client";
import { useState, useRef } from "react";
import { schools } from "@/lib/schools";
import { universities } from "@/lib/universities";
import { BookOpen, GraduationCap, HeartPulse, Landmark, Megaphone, Atom, ArrowUpRight, ChevronDown } from "lucide-react";
import "./folio.css";
import "./major-guide.css";

export function Band({
  label,
  title,
  children,
  id,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="folio" id={id}>
      <div className="folioWrap">
        <div className="rule">{label}</div>
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </section>
  );
}
export function Scene({ n }: { n: number }) {
  return (
    <div aria-hidden className={"scenePic shot" + n}>
      <div />
    </div>
  );
}
export function Invite({
  title,
  link,
  label,
}: {
  title: string;
  link: string;
  label: string;
}) {
  return (
    <section className="invite">
      <Scene n={2} />
      <div>
        <h2>{title}</h2>
        <a className="go" href={link}>
          {label} ↗
        </a>
      </div>
    </section>
  );
}
export function Films({ label }: { label: string }) {
  const clips = [
    ["Campus life", "uni-hero", 2],
    ["Inside schools", "schools-hero", 0],
    ["Meet the team", "team", 4],
    ["Our story", "about-video", 3],
  ] as const;
  const [index, pick] = useState(0);
  const player = useRef<HTMLVideoElement>(null);
  return (
    <Band
      label={label}
      title={
        label.startsWith("05") ? "Student Video Stories" : "Watch on campus"
      }
    >
      <div className="frames">
        {clips.map(([name, , n], i) => (
          <button
            key={name}
            style={{ backgroundImage: "url(/j" + n + ".webp)" }}
            aria-pressed={index === i}
            onClick={() => {
              pick(i);
              const v = player.current;
              if (v) {
                v.src = "/" + clips[i][1] + ".mp4";
                v.scrollIntoView({ block: "center" });
                void v.play().catch(() => {});
              }
            }}
          >
            ▶ {name}
          </button>
        ))}
      </div>
      <video
        className="screen"
        ref={player}
        controls
        playsInline
        preload="none"
        poster={"/j" + clips[index][2] + ".webp"}
        src={"/" + clips[index][1] + ".mp4"}
        aria-label={clips[index][0]}
      />
    </Band>
  );
}
export function Compare({ uni = false }: { uni?: boolean }) {
  const data = uni ? universities : schools;
  const [ids, set] = useState([0, 1, 2]);
  const items = ids.map((i) => data[i]);
  return (
    <Band
      id="comparison"
      label="Compare"
      title={uni ? "Compare universities." : "Schools side by side."}
    >
      <div className="scrollTable">
        <table>
          <thead>
            <tr>
              <th>Choose three</th>
              {items.map((item, i) => (
                <th key={i}>
                  <div style={{ backgroundImage: "url(" + item.image + ")" }} />
                  <select
                    aria-label={"Institution " + (i + 1)}
                    value={ids[i]}
                    onChange={(e) =>
                      set(ids.map((v, j) => (i === j ? +e.target.value : v)))
                    }
                  >
                    {data.map((d, j) => (
                      <option
                        key={d.id}
                        disabled={ids.includes(j) && ids[i] !== j}
                        value={j}
                      >
                        {d.name}
                      </option>
                    ))}
                  </select>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              "Location",
              "Founded",
              uni ? "Type" : "Grades",
              uni ? "Study areas" : "Languages",
              uni ? "Financial aid" : "Admissions",
            ].map((name, k) => (
              <tr key={name}>
                <th>{name}</th>
                {items.map((s, i) => (
                  <td key={i}>
                    {
                      [
                        s.location,
                        s.founded || "—",
                        "type" in s ? s.type : s.grades,
                        ("majors" in s ? s.majors : s.languages).join(", ") ||
                          "Ask admissions",
                        <a
                          key="a"
                          href={
                            ("website" in s ? s.website : s.contact.website) ||
                            "/contact"
                          }
                        >
                          {uni ? "Ask about scholarships" : "Visit school"} ↗
                        </a>,
                      ][k]
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Band>
  );
}
export function Explorer({ uni = false }: { uni?: boolean }) {
  const [i, pick] = useState(0);
  const data = uni ? universities : schools;
  const item = data[i];
  return (
    <Band
      label={uni ? "Campus explorer" : "School finder"}
      title={uni ? "A closer look at campus." : "Explore North Lebanon."}
    >
      <div className="folioPair explorer">
        <div>
          <label>
            Choose {uni ? "a university" : "a school"}
            <select value={i} onChange={(e) => pick(+e.target.value)}>
              {data.map((d, j) => (
                <option key={j} value={j}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
          <h3>{item.name}</h3>
          <p>{item.location}</p>
          <div className="step">
            <button
              aria-label="Previous"
              onClick={() => pick((i + data.length - 1) % data.length)}
            >
              ←
            </button>
            {i + 1} / {data.length}
            <button
              aria-label="Next"
              onClick={() => pick((i + 1) % data.length)}
            >
              →
            </button>
          </div>
        </div>
        <div key={i} className="exploreView">
          {uni ? (
            <div
              className="pan"
              style={{ backgroundImage: "url(" + item.image + ")" }}
              onPointerMove={(e) => {
                let b = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.backgroundPosition =
                  (100 * (e.clientX - b.left)) / b.width + "% 50%";
              }}
            />
          ) : (
            <iframe
              loading="lazy"
              title={item.name + " location"}
              src={
                "https://maps.google.com/maps?q=" +
                encodeURIComponent(
                  item.name + ", " + item.location + ", Lebanon",
                ) +
                "&z=13&output=embed"
              }
            />
          )}
        </div>
      </div>
    </Band>
  );
}
export function Majors({ choose }: { choose: (s: string) => void }) {
  const list = Array.from(
    new Set(universities.flatMap((u) => u.majors)),
  ).sort();
  return (
    <Band id="majors" label="03　|　Academic pathways" title="Explore Majors">
      <div className="majorGuide">
        <div className="majorPortrait">
          <img src="/paper/7.webp" alt="Student studying outdoors on campus" loading="lazy" />
          <div><strong>{list.length}</strong> majors across {universities.length} universities</div>
        </div>
        <div className="majorChoices">
          <label htmlFor="major-choice">Where can I study?</label>
          <p>Choose a major to see which universities offer it.</p>
          <div className="majorMenu">
            <select id="major-choice" value="" onChange={(e) => choose(e.target.value)}>
              <option value="" disabled>Browse all {list.length} majors</option>
              {list.map(m => <option key={m}>{m}</option>)}
            </select>
            <ChevronDown aria-hidden size={19}/>
          </div>
          <div className="majorLinks">
            {([
              ["Education", GraduationCap], ["Communication", Megaphone],
              ["Sciences", Atom], ["Public Health", HeartPulse],
              ["Political Science", Landmark], ["Literature & Humanities", BookOpen],
            ] as const).map(([name, Icon]) => (
              <button key={name} onClick={() => choose(name)}>
                <Icon size={21} aria-hidden />
                {name}
                <ArrowUpRight size={18} aria-hidden/>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Band>
  );
}
export function Life() {
  return (
    <Band label="School life" title="More than classes.">
      <div className="folioPair">
        <div className="scraps">
          {[8, 3, 9].map((n) => (
            <div
              key={n}
              style={{ backgroundImage: "url(/news/n" + n + ".jpg)" }}
            />
          ))}
        </div>
        <div>
          <h3>Students who make a difference.</h3>
          {[
            ["Sports", "Basketball in Tripoli"],
            ["Achievement", "National recognition"],
            ["Culture", "Young chefs in the spotlight"],
          ].map(([cat, t]) => (
            <a
              key={cat}
              className="filmRow"
              href={"/news?category=" + cat + "#browse"}
            >
              {t}
              <b>↗</b>
            </a>
          ))}
        </div>
      </div>
    </Band>
  );
}
export function Mail() {
  return (
    <Band label="Newsletter" title="Stay in the loop.">
      <div className="folioPair">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            location.href =
              "mailto:Info@shababnews.net?subject=Newsletter%20request&body=" +
              encodeURIComponent(
                "Please send Shabab News updates to " +
                  new FormData(e.currentTarget).get("email"),
              );
          }}
        >
          <input
            aria-label="Your email"
            required
            name="email"
            type="email"
            placeholder="Your email address"
          />
          <button className="go">Request updates by email ↗</button>
        </form>
        <div aria-hidden className="letter">
          <b>SHABAB NEWS</b>
        </div>
      </div>
    </Band>
  );
}
export function Strip({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="step">
        <button
          aria-label="Scroll left"
          onClick={() => ref.current?.scrollBy({ left: -330 })}
        >
          ←
        </button>
        <button
          aria-label="Scroll right"
          onClick={() => ref.current?.scrollBy({ left: 330 })}
        >
          →
        </button>
      </div>
      <div ref={ref} className="folioStrip">
        {children}
      </div>
    </>
  );
}
