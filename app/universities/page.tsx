'use client';

import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {Explorer,Compare,Majors,Films} from '@/components/Folio';
import Feature from '@/components/Feature';
import { universities, uniTypes, type University } from '@/lib/universities';

const TEAL = '#15b3b8';

// Real logos available in /public/logos (others fall back to initials).
const LOGOS: Record<number, string> = {
  1: 'jinan.jpg', 3: 'aou.png', 4: 'aul.jpg', 5: 'auce.png', 7: 'bau.jpg', 8: 'cityu.jpg',
  9: 'usek.jpg', 10: 'antonine.jpg', 11: 'usj.jpg', 12: 'liu.jpg', 13: 'ndu.jpg',
  14: 'ulf.jpg', 15: 'usf.jpg', 16: 'balamand.jpg',
};
const logoOf = (u: University) => (LOGOS[u.id] ? `/logos/${LOGOS[u.id]}` : '');

function mapSrc(u: University) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${u.name}, ${u.location}, Lebanon`)}&output=embed`;
}

/* eslint-disable @next/next/no-img-element */
export default function UniversitiesPage() {
  const [type, setType] = useState('All');
  const [q, setQ] = useState('');
  const [active, setActive] = useState<University | null>(null);

  const filtered = useMemo(
    () =>
      universities.filter((u) => {
        const okType = type === 'All' || u.type === type;
        const okQ =
          q.trim() === '' ||
          `${u.name} ${u.short} ${u.location} ${u.majors.join(' ')}`.toLowerCase().includes(q.toLowerCase());
        return okType && okQ;
      }),
    [type, q]
  );

  const totalMajors = useMemo(() => universities.reduce((s, u) => s + u.majors.length, 0), []);
  const gridKey = `${type}-${q}`;

  return (
    <>
      <Feature page="universities" detail={`${universities.length} universities · ${totalMajors} major listings`} /><Explorer uni/>

      <section id="browse" className="section" style={{ paddingTop: 44 }}>
        <div className="container">
          {/* Hero */}
          

          {/* Search + type filter */}
          <div className="rule">Directory</div><h2 className="folioHeading">Find your university.</h2><div className="sc-toolbar">
            <div className="sc-search">
              <i className="fas fa-search" />
              <input type="search" aria-label="Search universities" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by university, city or major…" />
            </div>
            <div className="sc-langs">
              {uniTypes.map((t) => (
                <button key={t} aria-pressed={type === t} className={`sc-lang${type === t ? ' on' : ''}`} onClick={() => setType(t)}>{t}</button>
              ))}
            </div>
          </div>

          {filtered.length > 0 && (
            <div className="sc-grid-head" id="uni-grid-top">
              <h2>{`${filtered.length} ${filtered.length === 1 ? 'university' : 'universities'}`}</h2>
              <span>North Lebanon directory</span>
            </div>
          )}

          <div className="sc-grid" key={gridKey} style={{ perspective: 1300 }}>
            {filtered.map((u, i) => (
              <UniTiltCard key={u.id} uni={u} index={i} onOpen={() => setActive(u)} />
            ))}
            {filtered.length === 0 && <p className="sc-empty">No universities match your search.</p>}
          </div>
        </div>
      </section><Majors choose={m=>{setType('All');setQ(m);document.getElementById('browse')?.scrollIntoView()}}/><Compare uni/><Films label="Campus films"/>

      <AnimatePresence>
        {active && <UniModal uni={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
}

function UniTiltCard({ uni, index, onOpen }: { uni: University; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 15 });
  const logo = logoOf(uni);

  function move(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.button
      ref={ref}
      className="sc-card"
      onClick={onOpen}
      onMouseMove={move}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 44, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="sc-banner" style={{ backgroundImage: `url('${uni.image}')`, transform: 'translateZ(30px)' }}>
        <span className="sc-logo">{logo ? <img src={logo} alt={uni.name} /> : <span className="sc-logo-txt">{uni.short}</span>}</span>
        <span className="sc-rating" style={{ color: TEAL }}>{uni.type}</span>
      </div>
      <div className="sc-body" style={{ transform: 'translateZ(18px)' }}>
        <h3 className="sc-name">{uni.name}</h3>
        <p className="sc-motto">{uni.short}{uni.founded ? ` · Est. ${uni.founded}` : ''}</p>
        <div className="sc-meta">
          <span><i className="fas fa-map-marker-alt" /> {uni.location}</span>
          <span><i className="fas fa-book" /> {uni.majors.length ? `${uni.majors.length} majors listed` : 'Multiple faculties'}</span>
          {uni.programs && <span><i className="fas fa-layer-group" /> {uni.programs} programs</span>}
        </div>
        <span className="sc-view">View profile <i className="fas fa-arrow-right" /></span>
      </div>
    </motion.button>
  );
}

function MajorRow({ major }: { major: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`uni-major${open ? ' open' : ''}`}>
      <button className="uni-major-head" onClick={() => setOpen((o) => !o)}>
        <span>{major}</span>
        <i className={`fas fa-${open ? 'minus' : 'plus'}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="uni-major-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="uni-major-inner">
              <div><strong>Degree</strong><span>Bachelor&apos;s (BA / BS)</span></div>
              <div><strong>Language</strong><span>English · French · Arabic</span></div>
              <div><strong>Credits &amp; fees</strong><span>Available from admissions</span></div>
              <div><strong>Entrance exam</strong><span>Subject &amp; date set by faculty</span></div>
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
  const short = uni.description.length > 240 && !more ? uni.description.slice(0, 240) + '…' : uni.description;

  return (
    <motion.div className="sc-overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="sc-modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="sc-close" onClick={onClose} aria-label="Close"><i className="fas fa-times" /></button>
        <div className="sc-mbanner" style={{ backgroundImage: `url('${uni.image}')` }} />

        <div className="sc-mhead">
          <span className="sc-mlogo">{logo ? <img src={logo} alt={uni.name} /> : <span className="sc-logo-txt big">{uni.short}</span>}</span>
          <div>
            <h2 className="sc-mtitle">{uni.name}</h2>
            <div className="sc-msub">{uni.short} University · {uni.type}</div>
            <div className="sc-mtags">
              {uni.founded && <span><i className="fas fa-calendar" /> Est. {uni.founded}</span>}
              {uni.programs && <span><i className="fas fa-layer-group" /> {uni.programs} programs</span>}
              <span><i className="fas fa-book" /> {uni.majors.length || '—'} majors</span>
            </div>
          </div>
        </div>

        <div className="sc-mgrid">
          <div>
            <p className="sc-desc">{short}</p>
            {uni.description.length > 240 && (
              <button className="sc-readmore" onClick={() => setMore((m) => !m)}>{more ? '…Read Less' : 'Read More…'}</button>
            )}

            <table className="sc-table">
              <thead><tr><th>Address</th><th>Phone</th><th>Email</th><th>Website</th></tr></thead>
              <tbody>
                <tr>
                  <td>{uni.location}</td>
                  <td>{uni.phone ? <a href={`tel:${uni.phone}`}>{uni.phone}</a> : '—'}</td>
                  <td>{uni.email ? <a href={`mailto:${uni.email}`}>{uni.email}</a> : '—'}</td>
                  <td>{uni.website ? <a href={uni.website} target="_blank" rel="noreferrer">Visit</a> : '—'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <aside className="sc-panel">
            <div className="sc-panel-head">Majors &amp; Faculties {uni.majors.length ? `(${uni.majors.length})` : ''}</div>
            <div className="uni-majors">
              {uni.majors.length ? (
                uni.majors.map((m) => <MajorRow key={m} major={m} />)
              ) : (
                <p className="sc-field-val" style={{ padding: 14 }}>Programs available across multiple faculties — contact the university for the full list of majors.</p>
              )}
            </div>
          </aside>
        </div>

        <div className="sc-map">
          <iframe src={mapSrc(uni)} title={`${uni.name} map`} loading="lazy" />
        </div>

        {uni.website && (
          <div className="sc-mfoot">
            <a className="btn btn-accent" style={{ background: TEAL }} href={uni.website} target="_blank" rel="noreferrer"><i className="fas fa-globe" /> Visit website</a>
            {uni.phone && <a className="btn btn-ghost" href={`tel:${uni.phone}`}><i className="fas fa-phone" /> Call</a>}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
