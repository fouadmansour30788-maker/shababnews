import PaperFlight from "@/components/PaperFlight";
import Feature from "@/components/Feature";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact Us — Shababnews" };

const MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3290.525194841767!2d35.835361019985115!3d34.4388137805979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1521f6abd495eb4f%3A0x2d80fd6b8e4e10be!2sShabab%20News!5e0!3m2!1sar!2slb!4v1584354933859!5m2!1sar!2slb";

const faqs = [
  {
    q: "How do I submit a news story to Shababnews?",
    a: "Send your story tip, press release, or article to article@shababnews.net with the subject line “News Submission”. Include the headline, summary, and any supporting photos. Our editorial team reviews all submissions and will contact you within 2–3 business days.",
  },
  {
    q: "Can I list my school or university on Shababnews?",
    a: "Yes! Schools and universities in North Lebanon can apply to be listed in our directory. Contact us via email or phone with your institution's basic details and we'll guide you through the listing process.",
  },
  {
    q: "How can I advertise with Shababnews?",
    a: "We offer advertising packages for institutions and organizations that want to reach Lebanese students and youth — banner ads, sponsored content, social posts and video features. Email us for our media kit and pricing.",
  },
  {
    q: "Is the magazine available in Arabic?",
    a: "Yes — Shababnews publishes content in Arabic, French and English. The printed and digital magazine includes articles in all three languages.",
  },
  {
    q: "How do I submit an event for the calendar?",
    a: "Email the event details (name, date, time, location, description and registration link) to Info@shababnews.net. Events must be relevant to students or youth in North Lebanon to qualify for a free listing.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Feature page="contact" />
      <PaperFlight />
      <ContactForm map={MAP} />
      <section className="sheet paperFAQ">
        <small>07.4　|　FAQ</small>
        <div className="headrow">
          <h2>
            Frequently
            <br />
            asked questions<b>.</b>
          </h2>
          <p>
            Quick answers about contacting the newsroom and contributing to
            Shabab News.
          </p>
        </div>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
