import { Link } from "wouter";
import { Phone } from "lucide-react";
import { BRAND, IMAGES } from "@/lib/constants";

/** Review revision: one service offer, one established proof point, one primary action. */
export default function LocalAgentHero() {
  return (
    <section className="local-agent-hero" aria-labelledby="local-agent-heading">
      <img
        className="local-agent-hero-photo"
        src={IMAGES.heroPanoramic}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        width={1920}
        height={1080}
      />
      <div className="local-agent-hero-shade" />
      <div className="container local-agent-hero-content">
        <p className="local-agent-eyebrow">Insurance help in Center, Texas</p>
        <h1 id="local-agent-heading">
          Insurance questions?<br />
          <span>Talk with a local agent in Center.</span>
        </h1>
        <p className="local-agent-intro">
          For a renewal, a change at home or work, or a new quote, talk through your
          situation with an independent local agent.
        </p>
        <a className="btn-amber local-agent-call" href={BRAND.phoneHref}>
          <Phone size={19} aria-hidden="true" />
          Call a local agent <span className="local-agent-number">{BRAND.phone}</span>
        </a>
        <p className="local-agent-alternative">
          Prefer to write? <Link href="/contact#send-a-question">Send a question</Link>.
        </p>
        <p className="local-agent-proof">
          Serving Shelby County &amp; Deep East Texas since 1923.
        </p>
      </div>
    </section>
  );
}
