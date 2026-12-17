"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { toolNav } from "@/lib/nav";
import {
  ChevronDown,
  UserRound,
  LockKeyhole,
  Mountain,
  Sun,
  ArrowUpRight,
} from "lucide-react";
import "./student.css";

const topics = [
  [
    "AI",
    "Assistant",
    "Ask Farah about campus life, courses and studying in Lebanon.",
    0,
  ],
  [
    "Grade",
    "Calculator",
    "Enter scores and credits to see your weighted average, GPA and grade out of 20.",
    1,
  ],
  [
    "Career",
    "Simulator",
    "Compare study paths, typical salaries and where to study in Lebanon.",
    3,
  ],
  [
    "CV",
    "Builder",
    "Build your CV section by section. Check the live preview, then print or save it as a PDF.",
    7,
  ],
  [
    "Portfolio",
    "Builder",
    "Bring your projects together in a portfolio you can print or share as a PDF.",
    4,
  ],
  [
    "Learning",
    "",
    "Explore free resources for exam prep, languages and career skills.",
    2,
  ],
  [
    "Jobs",
    "& internships",
    "Find opportunities across Lebanon for students and recent graduates.",
    5,
  ],
  [
    "Campus",
    "Map",
    "Search by university or browse by region to find your way to campus.",
    7,
  ],
  [
    "Calendar",
    "",
    "Browse by month to explore Shabab News events and plan your month.",
    4,
  ],
  ["Sign", "in", "", 2],
] as const;
function Art({ id, score }: { id: number; score?: string }) {
  const [date, setDate] = useState<Date>();
  useEffect(() => {
    if (id === 8) setDate(new Date());
  }, [id]);
  switch (id) {
    case 0:
      return (
        <>
          <div className="talk">
            <strong>?</strong>
          </div>
          <div className="reply">
            <b />
            <b />
            <b />
          </div>
        </>
      );
    case 1:
      return (
        <div className="calc">
          <strong>{score || "0.0%"}</strong>
          {"789+456−123×.0=÷".split("").map((k) => (
            <b key={k}>{k}</b>
          ))}
        </div>
      );
    case 2:
      return (
        <div className="dial">
          <span>N</span>
          <b />
        </div>
      );
    case 3:
      return (
        <div className="resume">
          <UserRound />
          <strong>CV</strong>
          <b />
          <b />
          <b />
          <b />
        </div>
      );
    case 4:
      return (
        <>
          <div className="snapshot">
            <Mountain />
          </div>
          <div className="snapshot">
            <Sun />
          </div>
        </>
      );
    case 5:
      return (
        <div className="texts">
          {["SCIENCE", "LANGUAGES", "DESIGN"].map((t) => (
            <b key={t}>{t}</b>
          ))}
        </div>
      );
    case 6:
      return (
        <div className="case">
          <b />
          <span />
        </div>
      );
    case 7:
      return (
        <>
          <div className="atlas" />
          <div className="dropPin" />
        </>
      );
    case 8:
      return (
        <div className="daySheet">
          <b>{date?.toLocaleDateString("en", { month: "long" }) ?? "TODAY"}</b>
          {date?.getDate() ?? "…"}
        </div>
      );
    default:
      return (
        <div className="pass">
          <UserRound />
          <strong>
            SHABAB
            <br />
            NEWS.
          </strong>
          <LockKeyhole />
        </div>
      );
  }
}
export default function StudentDesk({
  id,
  score,
  children,
}: {
  id: number;
  score?: string;
  children: ReactNode;
}) {
  const [a, b, desc, img] = topics[id];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function pan() {
      const y = motion.matches ? 0 : Math.min(480, Math.max(0, window.scrollY));
      el.style.setProperty("--rise", y * 0.19 + "px");
      el.style.setProperty("--roll", y * 0.042 + "deg");
    }
    pan();
    window.addEventListener("scroll", pan, { passive: true });
    motion.addEventListener("change", pan);
    return () => {
      window.removeEventListener("scroll", pan);
      motion.removeEventListener("change", pan);
    };
  }, []);
  return (
    <div className={"desk desk" + id}>
      <div
        className="deskLead"
        ref={ref}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse")
            e.currentTarget.style.setProperty(
              "--spin",
              (e.clientX / innerWidth - 0.5) * 32 + "deg",
            );
        }}
        onPointerLeave={(e) =>
          e.currentTarget.style.setProperty("--spin", "0deg")
        }
      >
        <div className="deskCopy">
          <details>
            <summary>
              <span>{String(id + 1).padStart(2, "0")}</span> Student Tools{" "}
              <ChevronDown size={15} />
            </summary>
            <div>
              {[...toolNav, { label: "Sign in", href: "/login" }].map(
                (t, i) => (
                  <Link
                    aria-current={id === i ? "page" : undefined}
                    key={t.href}
                    href={t.href}
                  >
                    {t.label}
                    <ArrowUpRight size={15} />
                  </Link>
                ),
              )}
            </div>
          </details>
          {id !== 9 && (
            <>
              <h1>
                {a}
                {b ? " " : ""}
                <span>{b || "."}</span>
              </h1>
              <p>{desc}</p>
            </>
          )}
        </div>
        <div className="deskScene" aria-hidden="true">
          <div
            className="deskPhoto"
            style={{ backgroundImage: "url(/edition/" + img + ".webp)" }}
          />
          <div className="prop">
            <Art id={id} score={score} />
          </div>
        </div>
      </div>
      <div className="workspace">{children}</div>
    </div>
  );
}
