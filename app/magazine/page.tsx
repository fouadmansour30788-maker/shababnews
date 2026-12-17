"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Band, Invite } from "@/components/Folio";
import Feature from "@/components/Feature";

interface Issue {
  month: string;
  year: number;
  theme: string;
  pages: number;
  desc: string;
}

// Issues from the Shabab News magazine archive.
const issues: Issue[] = [
  {
    month: "December",
    year: 2019,
    theme: "Year-End Special",
    pages: 52,
    desc: "Our biggest issue of the year — a look back at the students, schools and milestones that defined the year across North Lebanon.",
  },
  {
    month: "November",
    year: 2019,
    theme: "Careers & Future",
    pages: 44,
    desc: "Guidance on majors, internships and the paths from classroom to career, with interviews from young professionals.",
  },
  {
    month: "October",
    year: 2019,
    theme: "Campus Life",
    pages: 40,
    desc: "Inside university life — clubs, friendships, events and everything that makes the campus experience unforgettable.",
  },
  {
    month: "September",
    year: 2019,
    theme: "Back to School",
    pages: 48,
    desc: "A fresh start — study tips, new beginnings and the energy of a brand-new academic year for every student.",
  },
  {
    month: "December",
    year: 2018,
    theme: "Winter Edition",
    pages: 40,
    desc: "Life-awareness stories, student achievements and the interviews that empower a flourishing generation.",
  },
];

export default function MagazinePage() {
  const [index, pick] = useState(0);
  const featured = issues[index];
  const [open, setOpen] = useState<Issue | null>(null);

  return (
    <>
      <Feature page="magazine" detail={`${issues.length} issues · 2018–19`} />

      <section id="browse" className="section" style={{ paddingTop: 44 }}>
        <div className="container">
          <div className="rule">02　|　Magazine</div>
          <h2 className="folioHeading">The digital bookshelf.</h2>
          <div className="spread" key={index}>
            <div
              style={{
                backgroundImage:
                  "linear-gradient(#00141514,#001415bb),url(/paper/" +
                  [6, 7, 5, 2, 4][index] +
                  ".webp)",
              }}
            >
              SHABAB
              <br />
              NEWS
            </div>
            <article>
              <img alt="" src={"/paper/" + [5, 2, 3, 7, 6][index] + ".webp"} />
              <small>
                {featured.month} {featured.year}
              </small>
              <h3>{featured.theme}</h3>
              <p>{featured.desc}</p>
              <button className="go" onClick={() => setOpen(featured)}>
                Issue details ↗
              </button>
            </article>
          </div>
          <div className="step">
            <button
              aria-label="Browse archive"
              onClick={() =>
                document
                  .querySelector(".mag-grid")
                  ?.scrollIntoView({ block: "center" })
              }
            >
              ☷
            </button>
            <button
              aria-label="Previous issue"
              onClick={() => pick((index + issues.length - 1) % issues.length)}
            >
              ←
            </button>{" "}
            {index + 1} / {issues.length}{" "}
            <button
              aria-label="Next issue"
              onClick={() => pick((index + 1) % issues.length)}
            >
              →
            </button>
            <button
              aria-label="Enlarge issue"
              onClick={() => setOpen(featured)}
            >
              ⤢
            </button>
          </div>
          <div className="rule">03　|　Back issues</div>
          <h2 className="folioHeading">Magazine Archive.</h2>
          <div className="mag-grid">
            {issues.map((iss, i) => (
              <motion.button
                key={`${iss.month}${iss.year}`}
                className="mag-card"
                onClick={() => {
                  pick(i);
                  setOpen(iss);
                }}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 4) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Cover issue={iss} index={i} />
                <div className="mag-card-cap">
                  <b>
                    {iss.month} {iss.year}
                  </b>
                  <span>{iss.theme}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
      <Band label="04　|　From the newsroom" title="Featured Articles.">
        <div className="routes">
          {[
            ["Education", "Student invention wins recognition", 1],
            ["Culture", "Young chefs win a regional award", 9],
            ["Sports", "Basketball returns to Tripoli", 8],
            ["Technology", "Students honoured for digital innovation", 7],
          ].map(([cat, t, n]) => (
            <a key={cat} href={"/news?category=" + cat + "#browse"}>
              <div
                className="tilePic"
                style={{ backgroundImage: "url(/news/n" + n + ".jpg)" }}
              />
              {cat}
              <h3>{t} ↗</h3>
            </a>
          ))}
        </div>
      </Band>
      <Invite
        title="Share your perspective"
        link="mailto:article@shababnews.net"
        label="Write for us"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            className="sc-overlay"
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="mag-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                className="sc-close"
                onClick={() => setOpen(null)}
                aria-label="Close"
              >
                <i className="fas fa-times" />
              </button>

              {/* Book that opens */}
              <div className="mag-book" key={`${open.month}${open.year}`}>
                <div className="mag-book-page">
                  <span className="mag-book-page-lbl">In this issue</span>
                  <div className="mag-book-page-month">
                    {open.month}
                    <br />
                    {open.year}
                  </div>
                  <span className="mag-book-page-foot">
                    {open.pages} pages · Free
                  </span>
                </div>
                <motion.div
                  className="mag-book-cover"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -162 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.25,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                >
                  <Cover issue={open} index={issues.indexOf(open)} big />
                </motion.div>
              </div>

              {/* Info appears after the book opens */}
              <motion.div
                className="mag-modal-body"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="scf-eyebrow">
                  <i className="far fa-calendar-alt" /> {open.month} {open.year}
                </span>
                <h2 className="mag-feat-title" style={{ fontSize: 24 }}>
                  {open.theme}
                </h2>
                <p className="mag-feat-desc">{open.desc}</p>
                <div className="mag-feat-meta">
                  <span>
                    <i className="far fa-file" /> {open.pages} pages
                  </span>
                  <span>
                    <i className="fas fa-language" /> Arabic · French · English
                  </span>
                </div>
                <div className="sc-mfoot" style={{ padding: 0, marginTop: 8 }}>
                  <a
                    className="btn btn-accent"
                    href={
                      "mailto:Info@shababnews.net?subject=" +
                      encodeURIComponent(
                        "Request for Shabab News, " +
                          open.month +
                          " " +
                          open.year,
                      )
                    }
                  >
                    Request a copy ↗
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Cover({
  issue,
  index,
  big,
}: {
  issue: Issue;
  index: number;
  big?: boolean;
}) {
  const hues = ["#15b3b8", "#0e8f93", "#1ac4ca", "#0b7d81", "#19a9ae"];
  const base = hues[index % hues.length];
  return (
    <div
      className={`mag-cover${big ? " big" : ""}`}
      style={{
        background: `linear-gradient(175deg, #001b24aa, transparent 52%, #001721ed), url(/paper/${[3, 7, 5, 6, 2][index % 5]}.webp) 70% center/cover, ${base}`,
      }}
    >
      <div className="mag-cover-top">
        <span className="mag-cover-brand">SHABAB NEWS</span>
        <span className="mag-cover-free">FREE</span>
      </div>
      <div className="mag-cover-mid">
        <div className="mag-cover-month">{issue.month}</div>
        <div className="mag-cover-year">{issue.year}</div>
      </div>
      <div className="mag-cover-theme">{issue.theme}</div>
      <div className="mag-cover-foot">Youth Magazine · {issue.pages} pages</div>
      <span className="mag-cover-spine" />
    </div>
  );
}
