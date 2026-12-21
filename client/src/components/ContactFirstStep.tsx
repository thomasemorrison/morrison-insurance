import { Link } from "wouter";
import { Phone, Mail, ArrowDown } from "lucide-react";
import { BRAND } from "@/lib/constants";

export default function ContactFirstStep() {
  return (
    <section className="contact-first-step" aria-labelledby="contact-heading">
      <div className="container">
        <nav aria-label="Breadcrumb" className="contact-breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Contact</span>
        </nav>
        <p className="local-agent-eyebrow">A local person in Center, Texas</p>
        <h1 id="contact-heading">A question is enough to start.</h1>
        <p className="contact-first-intro">
          A new quote, a renewal or help with an existing policy: choose the way
          that works for you. No checklist is required.
        </p>
        <div className="contact-first-actions">
          <a className="btn-amber" href={BRAND.phoneHref}>
            <Phone size={18} aria-hidden="true" /> Call {BRAND.phone}
          </a>
          <a className="btn-white" href={BRAND.emailHref}>
            <Mail size={18} aria-hidden="true" /> Email a question
          </a>
          <a className="contact-form-jump" href="#send-a-question">
            Send a question online <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="contact-first-hours">
          Center office: 125 Shelbyville St. · Regular hours: Monday–Friday, 9 AM–4 PM.
        </p>
        <p className="contact-first-expectation">
          Start with the topic. A local agent will talk through your situation and
          help you work out the next step. Ask how to share private documents safely.
        </p>
      </div>
    </section>
  );
}
