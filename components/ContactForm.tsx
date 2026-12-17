"use client";
import { useEffect, useState } from "react";
const options = [
  ["General enquiry", "Ask about Shabab News or our work.", "envelope"],
  ["Pitch a story", "Suggest a feature or student perspective.", "bullhorn"],
  ["Collaborate", "Discuss partnerships or event coverage.", "handshake"],
  ["Join the team", "Contribute as a writer, photographer or editor.", "users"],
];
export default function ContactForm({ map }: { map: string }) {
  const [topic, choose] = useState(options[0][0]),
    [draft, setDraft] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("topic") === "join")
      choose("Join the team");
  }, []);
  function select(t: string) {
    choose(t);
    setDraft(false);
    document.getElementById("message")?.scrollIntoView();
    document.getElementById("first")?.focus({ preventScroll: true });
  }
  return (
    <>
      <section className="sheet" id="browse">
        <small>07.1　|　Get in touch</small>
        <div className="headrow">
          <h2>
            How can we
            <br />
            help you<b>?</b>
          </h2>
          <p>
            Choose the reason for your enquiry and we’ll help you reach the
            right person.
          </p>
        </div>
        <div className="reasons">
          {options.map(([t, d, icon]) => (
            <button
              key={t}
              onClick={() => select(t)}
              aria-pressed={topic === t}
            >
              <i className={"fas fa-" + icon} />
              <strong>{t}</strong>
              <p>{d}</p>
              <span>→</span>
            </button>
          ))}
        </div>
      </section>
      <section id="message" className="paperSplit mailPanel">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const body = Array.from(fd.entries())
              .map(([k, v]) => k + " — " + v)
              .join("\n");
            setDraft(true);
            location.href =
              "mailto:" +
              (topic === "Pitch a story" ? "article" : "Info") +
              "@shababnews.net?subject=" +
              encodeURIComponent(topic) +
              "&body=" +
              encodeURIComponent(body);
          }}
        >
          <small>07.2　|　Contact form</small>
          <h2>
            Send us
            <br />a message<b>.</b>
          </h2>
          <p>Complete the form to open a draft in your email app.</p>
          <div>
            <input
              id="first"
              required
              name="First name"
              aria-label="First name"
              placeholder="First name *"
            />
            <input
              required
              name="Last name"
              aria-label="Last name"
              placeholder="Last name *"
            />
          </div>
          <input
            name="Email"
            required
            type="email"
            aria-label="Email"
            placeholder="Email address *"
          />
          <select
            aria-label="Enquiry type"
            name="Topic"
            value={topic}
            onChange={(e) => choose(e.target.value)}
          >
            {[
              ...options.map((x) => x[0]),
              "School or university listing",
              "Advertising",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <textarea
            name="Message"
            rows={5}
            required
            maxLength={1200}
            aria-label="Your message"
            placeholder="Your message *"
          />
          <button className="inkBtn">Prepare email　→</button>
          {draft && (
            <p role="status">
              Send the draft from your email app or use the newsroom address
              alongside.
            </p>
          )}
        </form>
        <div>
          <small>Our location</small>
          <iframe
            title="Shabab News in Tripoli"
            src={map}
            loading="lazy"
            allowFullScreen
          />
          <h3>Tripoli, Lebanon</h3>
          <p>
            Marmaroun Street, facing Trust, ground floor
            <br />
            <a href="tel:06625004">06 625 004</a> ·{" "}
            <a href="mailto:Info@shababnews.net">Info@shababnews.net</a>
          </p>
          <a href="https://maps.google.com/?q=34.4388138,35.835361">
            Get directions ↗
          </a>
        </div>
      </section>
      <section className="paperSplit pitch">
        <img src="/paper/4.webp" alt="" />
        <div>
          <small>07.3　|　Submit your story</small>
          <h2>
            Have a story
            <br />
            to tell<b>?</b>
          </h2>
          <p>
            Send a story, photograph or idea from your school or neighbourhood
            to the editorial team.
          </p>
          <button className="inkBtn" onClick={() => select("Pitch a story")}>
            Submit your story　→
          </button>
        </div>
      </section>
    </>
  );
}
