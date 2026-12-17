"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Band, Compare, Majors, Films } from "@/components/Folio";
import Feature, { Panorama } from "@/components/Feature";
import { universities, uniTypes, type University } from "@/lib/universities";

const TEAL = "#15b3b8";

// Real logos available in /public/logos (others fall back to initials).
const LOGOS: Record<number, string> = {
  1: "jinan.jpg",
  3: "aou.png",
  4: "aul.jpg",
  5: "auce.png",
  7: "bau.jpg",
  8: "cityu.jpg",
  9: "usek.jpg",
  10: "antonine.jpg",
  11: "usj.jpg",
  12: "liu.jpg",
  13: "ndu.jpg",
  14: "ulf.jpg",
  15: "usf.jpg",
  16: "balamand.jpg",
};
const logoOf = (u: University) => (LOGOS[u.id] ? `/logos/${LOGOS[u.id]}` : "");

function mapSrc(u: University) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${u.name}, ${u.location}, Lebanon`)}&output=embed`;
}

/* eslint-disable @next/next/no-img-element */
export default function UniversitiesPage() {
  const [major, setMajor] = useState("");
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");
  const [active, setActive] = useState<University | null>(null);

  const filtered = useMemo(
    () =>
      universities.filter((u) => {
        const okType = type === "All" || u.type === type;
        const okQ =
          q.trim() === "" ||
          `${u.name} ${u.short} ${u.location} ${u.majors.join(" ")}`
            .toLowerCase()
            .includes(q.toLowerCase());
        return okType && okQ && (!major || u.majors.includes(major));
      }),
    [type, q, major],
  );

  const totalMajors = useMemo(
    () => universities.reduce((s, u) => s + u.majors.length, 0),
    [],
  );
  const gridKey = `${type}-${q}-${major}`;
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <Feature
        page="universities"
        onSearch={(v) => {
          setQ(v);
          setMajor("");
          setType("All");
        }}
        detail={`${universities.length} universities · ${totalMajors} major listings`}
      />

      <Panorama />
      <section id="browse" className="section" style={{ paddingTop: 44 }}>
        <div className="container">
          {/* Hero */}

          {/* Search + type filter */}
          <div className="rule">02　|　Directory</div>
          <h2 className="folioHeading">Find Your University</h2>
          <div className="sc-toolbar">
            <div className="sc-search">
              <i className="fas fa-search" />
              <input
                type="search"
                aria-label="Search universities"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by university, city or major…"
              />
            </div>
            <select
              className="editionFilter"
              aria-label="Filter by major"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
            >
              <option value="">All majors</option>
              {Array.from(new Set(universities.flatMap((u) => u.majors)))
                .sort()
                .map((m) => (
                  <option key={m}>{m}</option>
                ))}
            </select>
            <div className="sc-langs">
              {uniTypes.map((t) => (
                <button
                  key={t}
                  aria-pressed={type === t}
                  className={`sc-lang${type === t ? " on" : ""}`}
                  onClick={() => setType(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 && (
            <div className="sc-grid-head" id="uni-grid-top">
              <h2>{`${filtered.length} ${filtered.length === 1 ? "university" : "universities"}`}</h2>
              <span>North Lebanon directory</span>
            </div>
          )}

          <div className="uniCards" key={gridKey}>
            {filtered.slice(0, expanded ? filtered.length : 4).map((u) => (
              <button key={u.id} onClick={() => setActive(u)}>
                <div
                  style={{
                    backgroundImage:
                      "url(" + u.image + "),url(/edition/3.webp)",
                  }}
                />
                <strong>{u.short}</strong>
                <span>{u.name}</span>
              </button>
            ))}
          </div>
          {!filtered.length && <p>No universities match these filters.</p>}
          {filtered.length > 4 && (
            <button
              className="outlineBtn"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded
                ? "Show fewer ↑"
                : "View all " + filtered.length + " universities ↓"}
            </button>
          )}
        </div>
      </section>
      <Majors
        choose={(m) => {
          setType("All");
          setQ("");
          setMajor(m);
          document.getElementById("browse")?.scrollIntoView();
        }}
      />
      <section className="paperSplit aid">
        <img src="/paper/6.webp" alt="" />
        <div>
          <small>04　────────</small>
          <h2>Compare &amp; Scholarships</h2>
          <p>
            Compare programmes and ask each admissions office about its tuition,
            scholarship deadlines and student support.
          </p>
          <a className="outlineBtn" href="#comparison">
            Compare universities ↓
          </a>
        </div>
      </section>
      <Compare uni />
      <Films label="05　|　Student video stories" />
      <Band title="Before you apply" label="Admissions">
        <div className="campusList">
          {[
            [
              "What documents should I prepare?",
              "Ask admissions for the programme checklist. Have your transcript, secondary certificate and identification ready.",
            ],
            [
              "When should I apply?",
              "Check each campus website for intake dates and earlier scholarship deadlines.",
            ],
            [
              "How do I compare costs?",
              "Request tuition per credit, registration fees and lab costs. Ask about financial aid before budgeting for transport and housing.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Band>

      <AnimatePresence>
        {active && <UniModal uni={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
}

function MajorRow({ major }: { major: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`uni-major${open ? " open" : ""}`}>
      <button className="uni-major-head" onClick={() => setOpen((o) => !o)}>
        <span>{major}</span>
        <i className={`fas fa-${open ? "minus" : "plus"}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="uni-major-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="uni-major-inner">
              <div>
                <strong>Degree</strong>
                <span>Bachelor&apos;s (BA / BS)</span>
              </div>
              <div>
                <strong>Language</strong>
                <span>English · French · Arabic</span>
              </div>
              <div>
                <strong>Credits &amp; fees</strong>
                <span>Available from admissions</span>
              </div>
              <div>
                <strong>Entrance exam</strong>
                <span>Subject &amp; date set by faculty</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UniModal({ uni, onClose }: { uni: University; onClose: () => void }) {
  const [more, setMore] = useState(false);
  const logo = logoOf(uni);
  const short =
    uni.description.length > 240 && !more
      ? uni.description.slice(0, 240) + "…"
      : uni.description;

  return (
    <motion.div
      className="sc-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="sc-modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="sc-close" onClick={onClose} aria-label="Close">
          <i className="fas fa-times" />
        </button>
        <div
          className="sc-mbanner"
          style={{ backgroundImage: `url('${uni.image}')` }}
        />

        <div className="sc-mhead">
          <span className="sc-mlogo">
            {logo ? (
              <img src={logo} alt={uni.name} />
            ) : (
              <span className="sc-logo-txt big">{uni.short}</span>
            )}
          </span>
          <div>
            <h2 className="sc-mtitle">{uni.name}</h2>
            <div className="sc-msub">
              {uni.short} University · {uni.type}
            </div>
            <div className="sc-mtags">
              {uni.founded && (
                <span>
                  <i className="fas fa-calendar" /> Est. {uni.founded}
                </span>
              )}
              {uni.programs && (
                <span>
                  <i className="fas fa-layer-group" /> {uni.programs} programs
                </span>
              )}
              <span>
                <i className="fas fa-book" /> {uni.majors.length || "—"} majors
              </span>
            </div>
          </div>
        </div>

        <div className="sc-mgrid">
          <div>
            <p className="sc-desc">{short}</p>
            {uni.description.length > 240 && (
              <button
                className="sc-readmore"
                onClick={() => setMore((m) => !m)}
              >
                {more ? "…Read Less" : "Read More…"}
              </button>
            )}

            <table className="sc-table">
              <thead>
                <tr>
                  <th>Address</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{uni.location}</td>
                  <td>
                    {uni.phone ? (
                      <a href={`tel:${uni.phone}`}>{uni.phone}</a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>
                    {uni.email ? (
                      <a href={`mailto:${uni.email}`}>{uni.email}</a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>
                    {uni.website ? (
                      <a href={uni.website} target="_blank" rel="noreferrer">
                        Visit
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <aside className="sc-panel">
            <div className="sc-panel-head">
              Majors &amp; Faculties{" "}
              {uni.majors.length ? `(${uni.majors.length})` : ""}
            </div>
            <div className="uni-majors">
              {uni.majors.length ? (
                uni.majors.map((m) => <MajorRow key={m} major={m} />)
              ) : (
                <p className="sc-field-val" style={{ padding: 14 }}>
                  Programs available across multiple faculties — contact the
                  university for the full list of majors.
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="sc-map">
          <iframe src={mapSrc(uni)} title={`${uni.name} map`} loading="lazy" />
        </div>

        {uni.website && (
          <div className="sc-mfoot">
            <a
              className="btn btn-accent"
              style={{ background: TEAL }}
              href={uni.website}
              target="_blank"
              rel="noreferrer"
            >
              <i className="fas fa-globe" /> Visit website
            </a>
            {uni.phone && (
              <a className="btn btn-ghost" href={`tel:${uni.phone}`}>
                <i className="fas fa-phone" /> Call
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
