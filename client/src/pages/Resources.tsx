import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";
import AcquisitionPath from "@/components/AcquisitionPath";

function useScrollFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } }),
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    container.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export const articles = [
  {
    category: "Auto Insurance",
    title: "What to Bring for a Car Insurance Quote in Center, TX",
    excerpt: "A practical car insurance quote checklist for Center, TX: driver and vehicle information, current policy details, work use, and safer ways to share documents.",
    readTime: "5 min read",
    href: "/resources/car-insurance-quote-checklist-center-tx",
    image: "/manus-storage/car-quote-checklist-2026-11-hero_057d7888.jpg",
  },
  {
    category: "Auto Insurance",
    title: "How to Switch Car Insurance in Texas Without a Coverage Gap",
    excerpt: "Switching car insurance in Texas? Confirm effective dates, cancellation steps, lender information, and payment questions before ending your old policy.",
    readTime: "5 min read",
    href: "/resources/switch-car-insurance-texas-without-gap",
    image: "/manus-storage/switch-car-insurance-2026-11-hero_3d48e552.jpg",
  },
  {
    category: "Business Insurance",
    title: "Asked for a Certificate of Insurance? A Shelby County Business Checklist",
    excerpt: "A certificate of insurance checklist for Shelby County businesses: what to request, certificate holder versus additional insured, and what the document does not change.",
    readTime: "5 min read",
    href: "/resources/certificate-of-insurance-shelby-county-tx",
    image: "/manus-storage/certificate-insurance-2026-11-hero_0c5c76af.jpg",
  },
  {
    category: "Home Insurance",
    title: "Can a Texas Insurer Deny Home Insurance Because Your Roof Is Old?",
    excerpt: "Texas insurers cannot decline or nonrenew a home policy solely because of roof age. Here is what the TDI rule does—and does not—mean for East Texas homeowners.",
    readTime: "5 min read",
    href: "/resources/texas-roof-age-home-insurance-rule",
    image: "/manus-storage/texas-roof-age-rule-hero_3c388c54.jpg",
  },
  {
    category: "Recreational",
    title: "Does Auto Insurance Cover Your ATV or UTV in Texas? An East Texas Guide",
    excerpt: "From checking fence lines to hunting camp, ATVs and side-by-sides are part of life in East Texas. Here is where regular auto coverage may end and the questions worth asking before the next ride.",
    readTime: "5 min read",
    href: "/resources/atv-utv-insurance-east-texas",
    image: "/manus-storage/utv-east-texas-pines-hero-4x5_a6d26ac5.jpg",
  },
  {
    category: "Home Insurance",
    title: "Does Homeowners Insurance Cover Wildfire Damage in Texas? An East Texas Checklist",
    excerpt: "Does homeowners insurance cover wildfire damage in Texas? Here is a calm, practical East Texas checklist for homeowners, farmers, and ranchers to review during dry weather.",
    readTime: "5 min read",
    href: "/resources/wildfire-insurance-east-texas",
    image: "/manus-storage/wildfire-east-texas-forest-portrait_11257999.jpg",
  },
  {
    category: "Home Insurance",
    title: "Hurricane Season Insurance Checklist for East Texas Homeowners",
    excerpt: "August means peak hurricane season. While Center and Shelby County are inland, the remnants of Gulf storms regularly bring severe wind, rain, and downed trees to East Texas. Here is how to make sure your homeowners policy is ready.",
    readTime: "5 min read",
    href: "/resources/hurricane-season-insurance-checklist-east-texas",
    image: "https://images.unsplash.com/photo-1748701821466-0b9f8bf839ac?w=800&q=70",
  },
  {
    category: "Auto Insurance",
    title: "Adding a Teen Driver to Your Auto Insurance in Texas: What Parents Need to Know",
    excerpt: "Back-to-school season means many East Texas families are adding a new driver to the household. Here's what changes on your policy, what it costs, and how to keep the premium manageable.",
    readTime: "5 min read",
    href: "/resources/adding-teen-driver-insurance-texas",
    image: "/manus-storage/teen-driver-insurance-texas_033a3a05.jpg",
  },
  {
    category: "Home Insurance",
    title: "What to Do After a Storm Damages Your Home in East Texas",
    excerpt: "A step-by-step guide for East Texas homeowners after a severe storm — what to document, who to call, and how to work with your insurance company.",
    readTime: "6 min read",
    href: "/resources/storm-damage-home-east-texas",
    image: "/manus-storage/storm-damage-east-texas-home-portrait_a041da8e.jpg",
  },
  {
    category: "Farm & Ranch",
    title: "New World Screwworm in Texas: What East Texas Livestock Owners and Landowners Need to Know",
    excerpt: "A guide to the livestock pest, questions to discuss with a veterinarian, and where to check current official updates before making animal-movement decisions.",
    readTime: "6 min read",
    href: "/resources/new-world-screwworm-texas-livestock-farm-insurance",
    image: "/manus-storage/screwworm-east-texas-cattle-portrait_f2681b22.jpg",
  },
  {
    category: "Home Insurance",
    title: "What Does Homeowners Insurance Actually Cover in Texas?",
    excerpt: "Most homeowners have a general idea of what their policy covers — but the details matter. Here's a plain-language breakdown of what's included, what's excluded, and what East Texas homeowners should pay attention to.",
    readTime: "5 min read",
    href: "/resources/what-does-homeowners-insurance-cover-texas",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=70",
  },
  {
    category: "Auto Insurance",
    title: "Texas Auto Insurance Requirements: What You Need to Know",
    excerpt: "Texas requires all drivers to carry minimum liability insurance — but those minimums may not be enough to protect you. Here's what the law requires and what we recommend for drivers in Shelby County.",
    readTime: "4 min read",
    href: "/resources/texas-auto-insurance-requirements",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=70",
  },
  {
    category: "Farm & Ranch",
    title: "Farm Insurance vs. Homeowners Insurance in Texas",
    excerpt: "A home on a few East Texas acres? Compare the house, barn, equipment and liability, then use a practical checklist to prepare for a property review.",
    readTime: "6 min read",
    href: "/resources/farm-insurance-vs-homeowners-insurance",
    image: "/manus-storage/farm-vs-homeowners-portrait_6ad73dae.jpg",
  },
  {
    category: "Business Insurance",
    title: "Does Your Small Business Have the Right Insurance Coverage?",
    excerpt: "Questions to ask about your business property, liability and day-to-day work, so you can discuss whether your policy matches how your business operates.",
    readTime: "6 min read",
    href: "/resources/small-business-insurance-coverage-gaps",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=70",
  },
  {
    category: "Home Insurance",
    title: "Does Homeowners Insurance Cover Flood Damage in Texas?",
    excerpt: "Flooding is one of the most common and costly disasters in Texas — and most homeowners policies don't cover it. Here's what you need to know about flood insurance and your options in East Texas.",
    readTime: "4 min read",
    href: "/resources/does-homeowners-insurance-cover-flood-damage-texas",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&q=70",
  },
  {
    category: "Auto Insurance",
    title: "What Happens If You're in an Accident with an Uninsured Driver in Texas?",
    excerpt: "What to ask about your own policy if an uninsured driver hits your car, and which details to gather for a conversation with your agent.",
    readTime: "5 min read",
    href: "/resources/uninsured-driver-accident-texas",
    image: "https://images.unsplash.com/photo-1627398924667-7f4ab354ab49?w=800&q=70",
  },
  {
    category: "General",
    title: "Independent vs. Captive Insurance Agents: What's the Difference?",
    excerpt: "When you shop for insurance, you'll encounter two types of agents. Understanding the difference can help you make a better decision about where to get your coverage.",
    readTime: "4 min read",
    href: "/resources/independent-vs-captive-insurance-agents",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=70",
  },
  {
    category: "General",
    title: "How to File an Insurance Claim: A Step-by-Step Guide",
    excerpt: "Filing an insurance claim can feel overwhelming — especially when you're already dealing with a stressful situation. Here's a clear, step-by-step guide to help you navigate the process.",
    readTime: "6 min read",
    href: "/resources/how-to-file-insurance-claim-texas",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=70",
  },
  {
    category: "Home Insurance",
    title: "Why Is My Texas Homeowners Insurance Going Up?",
    excerpt: "A guide to the questions behind a homeowners renewal increase, what details to compare, and what to discuss with a local agent before making a change.",
    readTime: "5 min read",
    href: "/resources/why-is-homeowners-insurance-going-up-texas",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=70",
  },
  {
    category: "Recreational",
    title: "Boat Insurance Basics: Protecting Your Summer on Toledo Bend",
    excerpt: "Toledo Bend is one of the best lakes in the South — but your homeowners policy won't cover your boat. Here's what East Texas boaters need to know about protecting their watercraft.",
    readTime: "4 min read",
    href: "/resources/boat-insurance-toledo-bend-texas",
    image: "https://images.unsplash.com/photo-1551942296-97384c850440?w=800&q=70",
  },
  {
    category: "General",
    title: "Renters Insurance in Texas: 3 Myths That Could Cost You",
    excerpt: "Most renters in East Texas skip renters insurance — often because of misconceptions about cost, coverage, or who needs it. Here's the truth about what renters insurance actually does.",
    readTime: "4 min read",
    href: "/resources/renters-insurance-texas-myths",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=70",
  },
  {
    category: "General",
    title: "Umbrella Insurance: Why East Texas Families and Landowners Need It",
    excerpt: "What an umbrella policy can—and cannot—add, and which questions East Texas families and landowners can bring to an agent.",
    readTime: "5 min read",
    href: "/resources/umbrella-insurance-east-texas",
    image: "https://images.unsplash.com/photo-1644676654534-abc4f62ceee1?w=800&q=70",
  },
  {
    category: "Home Insurance",
    title: "Mobile Home Insurance in Texas: What You Need to Know",
    excerpt: "Mobile and manufactured homes need specialized coverage that standard homeowners policies don't provide. Here's what an HO-7 policy covers and why it matters for East Texas homeowners.",
    readTime: "4 min read",
    href: "/resources/mobile-home-insurance-texas",
    image: "https://images.unsplash.com/photo-1630437683041-d1b3e19a7c5c?w=800&q=70",
  },
  {
    category: "Farm & Ranch",
    title: "Hunting Lease Liability Insurance in East Texas: What Landowners Need to Know",
    excerpt: "If you lease your land for hunting in East Texas, you could be personally liable for injuries on your property. Here's what Shelby County landowners need to know about protecting themselves.",
    readTime: "5 min read",
    href: "/resources/hunting-lease-liability-insurance-east-texas",
    image: "/manus-storage/hunting-lease-east-texas_8a8a264a.jpg",
  },
  {
    category: "Auto Insurance",
    title: "Texas Auto Insurance Requirements for Center, TX Drivers",
    excerpt: "Before comparing policies, understand Texas liability minimums, common coverage choices, and the questions Shelby County drivers should ask about their own situation.",
    readTime: "5 min read",
    href: "/resources/auto-insurance-center-tx",
    image: "/manus-storage/auto-insurance-center-tx_9231ebfe.jpg",
  },
  {
    category: "Auto Insurance",
    title: "Car Insurance Quotes in Center, TX: What to Ask Before You Choose",
    excerpt: "How to request local quote help, understand the written details, compare the options offered, and confirm when coverage starts—without guessing or chasing a price promise.",
    readTime: "6 min read",
    href: "/resources/car-insurance-quotes-center-tx",
    image: "/manus-storage/car-insurance-quotes-center-tx-portrait_4d76811a.jpg",
  },
  {
    category: "Auto Insurance",
    title: "Car Insurance Agents in Center, TX — Why Local Still Matters",
    excerpt: "In a world of apps and online quotes, it's easy to forget that insurance is fundamentally about what happens when something goes wrong. The agent you chose matters more than the price you paid.",
    readTime: "5 min read",
    href: "/resources/car-insurance-agents-center-tx",
    image: "/manus-storage/car-insurance-agents-center-tx_cd1c7c07.jpg",
  },
  {
    category: "General",
    title: "Is Allstate a Captive Agency? What East Texas Drivers Should Know",
    excerpt: "Yes — Allstate is a captive agency. That means Allstate agents work exclusively for Allstate and can only sell you Allstate products. Here's why that matters for your coverage options.",
    readTime: "5 min read",
    href: "/resources/is-allstate-captive-agency-independent-agent-difference",
    image: "/manus-storage/allstate-captive-agency_19e93f56.jpg",
  },
  {
    category: "Auto Insurance",
    title: "How to Compare Car Insurance Rates in Center, TX",
    excerpt: "A same-coverage checklist for comparing car insurance rates: match your limits, deductibles, drivers, vehicles, and policy details before deciding.",
    readTime: "7 min read",
    href: "/resources/car-insurance-companies-center-tx",
    image: "/manus-storage/car-insurance-companies-center-tx-portrait_f8955df7.jpg",
  },
  {
    category: "Claims",
    title: "How to File a Claim with a Texas Adjuster — A Plain-Language Guide",
    excerpt: "Most people file an insurance claim only a handful of times in their lives. Here's what a Texas adjuster does, how to work with one effectively, and how a local agent changes the experience.",
    readTime: "6 min read",
    href: "/resources/how-to-file-claim-texas-adjuster",
    image: "/manus-storage/file-claim-texas-adjuster_ea8dc1c1.jpg",
  },
];

const categories = ["All", "Home Insurance", "Auto Insurance", "Business Insurance", "Farm & Ranch", "General", "Claims", "Recreational"];

export function getResourceArticles(category: string) {
  return category === "All" ? articles : articles.filter(article => article.category === category);
}

export default function ResourcesPage() {
  const pageRef = useScrollFadeUp();
  const [activeCategory, setActiveCategory] = useState("All");
  const matchingArticles = getResourceArticles(activeCategory);
  const featured = matchingArticles[0];

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section style={{ backgroundColor: "var(--pine)", padding: "5rem 0 4rem" }}>
        <div className="container">
          <nav style={{ marginBottom: "1.5rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link href="/" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", color: "oklch(0.65 0.01 80)", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "oklch(0.50 0.01 80)" }}>/</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", color: "var(--amber-brand)" }}>Resources</span>
          </nav>
          <div style={{ maxWidth: "640px" }}>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--amber-brand)",
                display: "block",
                marginBottom: "1rem",
              }}
            >
              Insurance Resources
            </span>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 700,
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                color: "white",
                lineHeight: 1.1,
                marginBottom: "1.25rem",
              }}
            >
              Plain-language guides for East Texans
            </h1>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.125rem",
                color: "oklch(0.78 0.01 80)",
                lineHeight: 1.7,
                maxWidth: "520px",
              }}
            >
              Insurance can be confusing. We write these guides to help you understand your coverage, make better decisions, and know what to do when something goes wrong.
            </p>
            <a
              href="/rss.xml"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                marginTop: "1.5rem",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.8125rem",
                fontWeight: 500,
                color: "var(--amber-brand)",
                textDecoration: "none",
                opacity: 0.85,
                transition: "opacity 160ms",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "0.85")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z"/>
              </svg>
              Subscribe via RSS
            </a>
          </div>
        </div>
      </section>

      <AcquisitionPath />

      {/* Articles */}
      <section style={{ backgroundColor: "var(--cream)", padding: "5rem 0" }}>
        <div className="container">
          {/* Accessible category filters */}
          <div
            role="group"
            aria-label="Filter guides by topic"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                aria-pressed={activeCategory === cat}
                aria-controls="resource-results"
                onClick={() => setActiveCategory(cat)}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  padding: "0.625rem 1rem",
                  minHeight: "44px",
                  borderRadius: "2rem",
                  backgroundColor: activeCategory === cat ? "var(--pine)" : "white",
                  color: activeCategory === cat ? "white" : "oklch(0.45 0.01 250)",
                  border: `1px solid ${activeCategory === cat ? "var(--pine)" : "var(--border)"}`,
                  cursor: "pointer",
                  transition: "background-color 180ms, color 180ms",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <p role="status" style={{ marginBottom: "1.5rem", color: "var(--pine)" }}>
            {matchingArticles.length} guides · {activeCategory}
          </p>
          <div id="resource-results">
          {/* Featured article */}
          {featured && <div
            style={{ marginBottom: "3rem" }}
          >
            <Link
              href={featured.href}
              className="grid grid-cols-1 md:grid-cols-2"
              style={{
                display: "grid",
                gap: "0",
                backgroundColor: "white",
                borderRadius: "0.75rem",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                textDecoration: "none",
                transition: "box-shadow 200ms",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.14)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)")}
            >
              <div style={{ padding: "3rem" }}>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--amber-brand)",
                    display: "block",
                    marginBottom: "1rem",
                  }}
                >
                  Featured · {featured.category}
                </span>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 700,
                    fontSize: "1.625rem",
                    color: "var(--pine)",
                    lineHeight: 1.25,
                    marginBottom: "1rem",
                  }}
                >
                  {featured.title}
                </h2>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.9375rem",
                    color: "oklch(0.42 0.01 250)",
                    lineHeight: 1.7,
                    marginBottom: "1.5rem",
                  }}
                >
                  {featured.excerpt}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "var(--pine)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.375rem",
                    }}
                  >
                    Read Article <ArrowRight size={13} />
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontFamily: "Inter, sans-serif", fontSize: "0.8125rem", color: "oklch(0.55 0.01 250)" }}>
                    <Clock size={13} />
                    {featured.readTime}
                  </span>
                </div>
              </div>
              <div style={{ position: "relative", minHeight: "320px" }}>
                <img
                  src={featured.image}
                  alt={featured.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </Link>
          </div>}

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingArticles.slice(1).map((article, i) => (
              <Link
                key={article.href}
                href={article.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "white",
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  textDecoration: "none",
                  transition: "transform 200ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 200ms",
                  transitionDelay: `${i * 50}ms`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "0 12px 32px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
                }}
              >
                <div style={{ height: "180px", overflow: "hidden" }}>
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 400ms" }}
                  />
                </div>
                <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--amber-brand)",
                      marginBottom: "0.625rem",
                      display: "block",
                    }}
                  >
                    {article.category}
                  </span>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 700,
                      fontSize: "1.0625rem",
                      color: "var(--pine)",
                      lineHeight: 1.35,
                      marginBottom: "0.75rem",
                      flex: 1,
                    }}
                  >
                    {article.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                      color: "oklch(0.45 0.01 250)",
                      lineHeight: 1.65,
                      marginBottom: "1.25rem",
                    }}
                  >
                    {article.excerpt.substring(0, 120)}...
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "var(--pine)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.375rem",
                      }}
                    >
                      Read More <ArrowRight size={12} />
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontFamily: "Inter, sans-serif", fontSize: "0.8125rem", color: "oklch(0.55 0.01 250)" }}>
                      <Clock size={12} />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "var(--pine)", padding: "5rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--amber-brand)",
              display: "block",
              marginBottom: "1rem",
            }}
          >
            Still Have Questions?
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(1.875rem, 3vw, 2.5rem)",
              color: "white",
              marginBottom: "1.25rem",
            }}
          >
            Talk to a local agent
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1.0625rem",
              color: "oklch(0.78 0.01 80)",
              lineHeight: 1.7,
              maxWidth: "480px",
              margin: "0 auto 2rem",
            }}
          >
            Our guides are a starting point. For answers specific to your situation, reach out to a Morrison Insurance agent.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <Link href="/contact" className="btn-amber">
              Speak with a Local Agent
              <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="btn-white">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
