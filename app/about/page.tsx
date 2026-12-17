import Link from "next/link";
import Feature from "@/components/Feature";
import Counter from "@/components/ui/Counter";
export const metadata = { title: "About Us — Shababnews" };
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
  return (
    <>
      <Feature page="about" />
      <section className="sheet" id="browse">
        <small>02　|　Our journey</small>
        <div className="headrow">
          <h2>
            A Student Movement
            <br />
            Across Generations.
          </h2>
          <p>
            From a student paper in Tripoli to an education platform, Shabab
            News has grown with each generation of Lebanese students.
          </p>
        </div>
        <div className="riseLine">
          {history.map(([date, t, d, src], i) => (
            <article key={date} style={{ marginTop: (5 - i) * 1.55 + "vw" }}>
              <img src={src} alt="" />
              <strong>{date}</strong>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="paperSplit founder">
        <img src="/firas.jpg" alt="Firas Mawlawi" />
        <div>
          <small>03　|　Our founder</small>
          <h2>
            “Every student deserves a platform that works for them. This is our
            gift to Lebanon’s next generation.”
          </h2>
          <strong>Firas Mawlawi</strong>
          <p>Founder &amp; CEO, Shabab News</p>
        </div>
      </section>
      <section className="paperSplit printPhone">
        <div>
          <small>04　|　From print to digital</small>
          <h2>
            From Print
            <br />
            to Phone.
          </h2>
          <p>
            Students once picked up a free magazine on campus. Today they can
            read a classmate’s story on the way to school.
          </p>
          <Link className="inkBtn" href="/news">
            Explore our coverage　→
          </Link>
        </div>
        <div className="handset">
          <img src="/paper/0.webp" alt="Newspaper illustration" />
          <div>
            ◆ SHABAB NEWS
            <img src="/paper/6.webp" alt="" />
            Tripoli’s students take the lead
          </div>
        </div>
      </section>
      <section className="sheet">
        <small>05　|　Our impact</small>
        <div className="headrow">
          <h2>
            A Lasting Impact
            <br />
            on Lebanese Youth.
          </h2>
          <p>
            For over two decades, the magazine has connected young writers with
            readers across Lebanon.
          </p>
        </div>
        <div className="figures">
          {[
            "Years active",
            "Articles published",
            "Readers",
            "Institutions",
            "Team members",
          ].map((t, i) => (
            <div key={t}>
              <strong>
                <Counter
                  target={[24, 500, 50, 200, 20][i]}
                  suffix={i === 2 ? "K+" : "+"}
                />
              </strong>
              {t}
            </div>
          ))}
        </div>
      </section>
      <section className="sheet">
        <small>06　|　Our team</small>
        <div className="headrow">
          <h2>
            The People Behind
            <br />
            the Stories.
          </h2>
          <p>
            Student journalists, editors and photographers work together to tell
            the stories that matter to their peers.
          </p>
        </div>
        <video
          controls
          playsInline
          preload="none"
          poster="/edition/0.webp"
          src="/team.mp4"
          aria-label="Meet our team"
        />
      </section>
      <section className="paperSplit joinPaper">
        <img src="/paper/5.webp" alt="" />
        <div>
          <small>07 | Join us</small>
          <h2>Be Part of the Next Chapter.</h2>
          <p>Write, report or create with our team.</p>
          <Link href="/contact?topic=join#message" className="inkBtn">
            Join the team　→
          </Link>
        </div>
      </section>
    </>
  );
}
