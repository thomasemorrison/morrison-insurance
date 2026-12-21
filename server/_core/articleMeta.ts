/**
 * Server-side Open Graph / social meta tag injection for article pages.
 *
 * Social crawlers (Facebook, LinkedIn, Metricool, etc.) do NOT execute
 * JavaScript, so og:image and og:title set via React useEffect are invisible
 * to them.  This module intercepts the HTML response for every /resources/
 * article route and rewrites the <head> with the correct per-article meta
 * before the bytes leave the server.
 */

export interface ArticleMeta {
  title: string;
  description: string;
  image: string;
  slug: string;
}

/** SEO metadata for high-priority service pages that are not resource articles. */
export interface StaticPageMeta {
  title: string;
  description: string;
  image: string;
  canonicalPath: string;
}

const BASE_URL = "https://morrison-ins.net";

/**
 * Service pages need the same server-rendered title, description, canonical URL,
 * and social metadata as resource articles. Client-side metadata alone is not
 * reliable for crawlers that do not execute JavaScript.
 */
export const STATIC_PAGE_META: Record<string, StaticPageMeta> = {
  "/": {
    title: "Independent Insurance Agent in Center, TX | Morrison Insurance",
    description: "Talk through a renewal, a change at home or work, or a new quote with an independent local agent in Center, Texas. Serving Deep East Texas since 1923.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/",
  },
  "/contact": {
    title: "Contact a Local Agent in Center, TX | Morrison Insurance",
    description: "Call, email or send a general insurance question to a local Morrison agent in Center, Texas. Find the office, regular hours and what happens next.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/contact",
  },
  "/home-insurance": {
    title: "Home Insurance Center TX | Morrison Insurance | Shelby County",
    description: "Homeowners insurance for homes, mobile homes, lake houses, and rental properties in Center, TX. Independent agency serving Shelby County since 1923.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/home-insurance",
  },
  "/business-insurance": {
    title: "Business Insurance Center TX | Morrison Insurance | Shelby County",
    description: "Business insurance for contractors, restaurants, retail shops, and small businesses in Center, TX. Independent agency serving Shelby County since 1923.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/business-insurance",
  },
  "/farm-ranch-insurance": {
    title: "Farm Ranch Insurance Center TX | Morrison Insurance | Shelby County",
    description: "Farm and ranch insurance for land, equipment, livestock, and rural properties in Center, TX. Independent agency serving Shelby County since 1923.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/farm-ranch-insurance",
  },
  "/resources": {
    title: "Insurance Resources for East Texans | Morrison Insurance",
    description: "Plain-language guides for East Texans about auto, home, business, and rural insurance. Start with a topic, prepare questions, or talk to a local Morrison Insurance agent.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/resources",
  },
  "/start-here": {
    title: "Start With Your Insurance Question | Morrison Insurance, Center TX",
    description: "Choose a useful starting point for a renewal, home or rural property, business paperwork, or existing-policy question. Talk with a local person in Center, Texas.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/start-here",
  },
  "/prepare-for-a-conversation": {
    title: "Prepare for an Insurance Conversation | Morrison Insurance",
    description: "Free, ungated checklists for auto renewals, home and rural-property questions, and small-business paperwork. Bring one question; keep personal documents private.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/prepare-for-a-conversation",
  },
  "/what-to-expect": {
    title: "What Happens After You Get in Touch | Morrison Insurance",
    description: "Know how to start with a general question, what to discuss with a local person, and how to arrange the next step without posting sensitive documents online.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/what-to-expect",
  },
  "/auto-insurance": {
    title: "Car Insurance in Center, TX | Morrison Insurance",
    description:
      "Looking for car insurance in Center, TX? Morrison Insurance is an independent local agency serving Shelby County drivers with plain-language help comparing auto coverage options.",
    image: "/manus-storage/MIBldgcurrent_0dda216e.webp",
    canonicalPath: "/auto-insurance",
  },
};

/** Canonical article meta — one entry per article route. */
export const ARTICLE_META: Record<string, ArticleMeta> = {
  "/resources/car-insurance-quote-checklist-center-tx": {
    title: "What to Bring for a Car Insurance Quote in Center, TX | Morrison Insurance",
    description: "A practical car insurance quote checklist for Center, TX: driver and vehicle information, current policy details, work use, and safer ways to share documents.",
    image: "/manus-storage/car-quote-checklist-2026-11-hero_057d7888.jpg",
    slug: "car-insurance-quote-checklist-center-tx",
  },
  "/resources/switch-car-insurance-texas-without-gap": {
    title: "How to Switch Car Insurance in Texas Without a Coverage Gap | Morrison Insurance",
    description: "Switching car insurance in Texas? Confirm effective dates, cancellation steps, lender information, and payment questions before ending your old policy.",
    image: "/manus-storage/switch-car-insurance-2026-11-hero_3d48e552.jpg",
    slug: "switch-car-insurance-texas-without-gap",
  },
  "/resources/certificate-of-insurance-shelby-county-tx": {
    title: "Asked for a Certificate of Insurance? A Shelby County Business Checklist | Morrison Insurance",
    description: "A certificate of insurance checklist for Shelby County businesses: what to request, certificate holder versus additional insured, and what the document does not change.",
    image: "/manus-storage/certificate-insurance-2026-11-hero_0c5c76af.jpg",
    slug: "certificate-of-insurance-shelby-county-tx",
  },
  "/resources/texas-roof-age-home-insurance-rule": {
    title: "Can a Texas Insurer Deny Home Insurance Because Your Roof Is Old? | Morrison Insurance",
    description: "Texas insurers cannot decline or nonrenew a home policy solely because of roof age. Here is what the TDI rule does—and does not—mean for East Texas homeowners.",
    image: "/manus-storage/texas-roof-age-rule-hero_3c388c54.jpg",
    slug: "texas-roof-age-home-insurance-rule",
  },
  "/resources/atv-utv-insurance-east-texas": {
    title: "Does Auto Insurance Cover Your ATV or UTV in Texas? | Morrison Insurance",
    description: "Does auto insurance cover an ATV or UTV in Texas? A plain-language East Texas guide to separate side-by-side coverage, hunting land, and trails.",
    image: "/manus-storage/utv-east-texas-pines-hero-4x5_a6d26ac5.jpg",
    slug: "atv-utv-insurance-east-texas",
  },
  "/resources/wildfire-insurance-east-texas": {
    title: "Does Homeowners Insurance Cover Wildfire Damage in Texas? | Morrison Insurance",
    description: "Does homeowners insurance cover wildfire damage in Texas? A plain-language East Texas checklist for homes, farms, and ranches.",
    image: "/manus-storage/wildfire-east-texas-forest-portrait_11257999.jpg",
    slug: "wildfire-insurance-east-texas",
  },
  "/resources/hurricane-season-insurance-checklist-east-texas": {
    title: "Hurricane Season Insurance Checklist for East Texas Homeowners | Morrison Insurance",
    description: "August means peak hurricane season. Here is a plain-language checklist for East Texas homeowners to ensure their insurance is ready before a storm hits the Gulf.",
    image: "/manus-storage/hurricane-season-east-texas_c1ccd89e.jpg",
    slug: "hurricane-season-insurance-checklist-east-texas",
  },
  "/resources/what-does-homeowners-insurance-cover-texas": {
    title: "What Does Homeowners Insurance Actually Cover in Texas? | Morrison Insurance",
    description:
      "A plain-language breakdown of Texas homeowners insurance coverage — what's included, what's excluded, and what East Texas homeowners should watch for. Serving Center, TX since 1923.",
    image: "/manus-storage/homeowners-cover-portrait_e57ab9b9.jpg",
    slug: "what-does-homeowners-insurance-cover-texas",
  },
  "/resources/texas-auto-insurance-requirements": {
    title: "Texas Auto Insurance Requirements: What You Need to Know | Morrison Insurance",
    description:
      "Texas requires minimum liability insurance for all drivers, but those minimums may not be enough. Here's what the law requires and what we recommend for drivers in Shelby County and East Texas.",
    image: "/manus-storage/auto-requirements-portrait_33abb8ba.jpg",
    slug: "texas-auto-insurance-requirements",
  },
  "/resources/farm-insurance-vs-homeowners-insurance": {
    title: "Farm vs. Homeowners Insurance in Texas | Morrison Insurance",
    description:
      "Home on a few East Texas acres? Compare home and farm insurance, then check barns, tractors, livestock and property use with a local agent in Center.",
    image: "/manus-storage/farm-vs-homeowners-portrait_6ad73dae.jpg",
    slug: "farm-insurance-vs-homeowners-insurance",
  },
  "/resources/does-homeowners-insurance-cover-flood-damage-texas": {
    title: "Does Homeowners Insurance Cover Flood Damage in Texas? | Morrison Insurance",
    description:
      "Most Texas homeowners don't realize their standard policy excludes flood damage. Here's what you need to know about flood insurance in East Texas.",
    image: "/manus-storage/flood-damage-portrait_3b5723cb.jpg",
    slug: "does-homeowners-insurance-cover-flood-damage-texas",
  },
  "/resources/uninsured-driver-accident-texas": {
    title: "What Happens If You're in an Accident with an Uninsured Driver in Texas? | Morrison Insurance",
    description:
      "Texas has one of the highest rates of uninsured drivers in the country. Here's what happens after an accident with an uninsured driver and how to protect yourself.",
    image: "/manus-storage/uninsured-driver-portrait-new_b3983c5f.jpg",
    slug: "uninsured-driver-accident-texas",
  },
  "/resources/small-business-insurance-coverage-gaps": {
    title: "Does Your Small Business Have the Right Insurance Coverage? | Morrison Insurance",
    description:
      "Many small businesses in East Texas are underinsured or have the wrong type of coverage. Here are the most common coverage gaps and how to fix them.",
    image: "/manus-storage/small-business-portrait_ae44be43.jpg",
    slug: "small-business-insurance-coverage-gaps",
  },
  "/resources/independent-vs-captive-insurance-agents": {
    title: "Independent vs. Captive Insurance Agents: What's the Difference? | Morrison Insurance",
    description:
      "An independent insurance agent works for you, not for a single insurance company. Here's why that matters for East Texas families and businesses shopping for coverage.",
    image: "/manus-storage/independent-vs-captive-portrait_a5315342.jpg",
    slug: "independent-vs-captive-insurance-agents",
  },
  "/resources/how-to-file-insurance-claim-texas": {
    title: "How to File an Insurance Claim in Texas: A Step-by-Step Guide | Morrison Insurance",
    description:
      "Filing an insurance claim doesn't have to be stressful. Here's a clear, step-by-step guide to filing a home, auto, or business insurance claim in Texas.",
    image: "/manus-storage/how-to-file-claim-portrait_bdf0f150.jpg",
    slug: "how-to-file-insurance-claim-texas",
  },
  "/resources/why-is-homeowners-insurance-going-up-texas": {
    title: "Why Is My Texas Homeowners Insurance Going Up? | Morrison Insurance",
    description:
      "Texas homeowners insurance premiums have risen sharply in recent years. Here's a plain-language explanation of why rates are increasing, what's driving the trend, and what East Texas homeowners can do about it.",
    image: "/manus-storage/rates-going-up-portrait_49cf40f8.jpg",
    slug: "why-is-homeowners-insurance-going-up-texas",
  },
  "/resources/boat-insurance-toledo-bend-texas": {
    title: "Boat Insurance Basics: Protecting Your Summer on Toledo Bend | Morrison Insurance",
    description:
      "Texas law doesn't require boat insurance, but hitting the water without it is a major financial risk. Here's a plain-language guide to watercraft insurance for East Texas boaters on Toledo Bend and beyond.",
    image: "/manus-storage/boat-toledo-bend-portrait_af454abd.jpg",
    slug: "boat-insurance-toledo-bend-texas",
  },
  "/resources/renters-insurance-texas-myths": {
    title: "Renters Insurance in Texas: 3 Myths That Could Cost You | Morrison Insurance",
    description:
      "If you rent in East Texas, your landlord's insurance does not cover your belongings. Here are 3 common myths about renters insurance in Texas — and the reality of what it actually covers.",
    image: "/manus-storage/renters-myths-portrait_a6c2541a.jpg",
    slug: "renters-insurance-texas-myths",
  },
  "/resources/umbrella-insurance-east-texas": {
    title: "Umbrella Insurance: Why East Texas Families and Landowners Need It | Morrison Insurance",
    description:
      "An umbrella policy provides an extra layer of liability protection that kicks in when your home or auto insurance runs out. Here's why East Texas families, farmers, and landowners should consider one.",
    image: "/manus-storage/umbrella-east-texas-portrait_a2bdc0ca.jpg",
    slug: "umbrella-insurance-east-texas",
  },
  "/resources/mobile-home-insurance-texas": {
    title: "Mobile Home Insurance in Texas: What You Need to Know | Morrison Insurance",
    description:
      "A standard homeowners policy won't cover a manufactured home. Here's a plain-language guide to HO-7 mobile home insurance in Texas — what it covers, what it doesn't, and why it matters for East Texans.",
    image: "/manus-storage/mobile-home-portrait_50dddf6e.jpg",
    slug: "mobile-home-insurance-texas",
  },
  "/resources/hunting-lease-liability-insurance-east-texas": {
    title: "Hunting Lease Liability Insurance in East Texas: What Landowners Need to Know | Morrison Insurance",
    description:
      "If you lease your land for hunting in East Texas, you could be personally liable for injuries on your property. Here's what Shelby County landowners need to know about hunting lease insurance.",
    image: "/manus-storage/hunting-lease-portrait_bd3812a3.jpg",
    slug: "hunting-lease-liability-insurance-east-texas",
  },
  "/resources/auto-insurance-center-tx": {
    title: "Texas Auto Insurance Requirements for Center, TX Drivers | Morrison Insurance",
    description:
      "Texas auto insurance requirements for Center, TX drivers: understand liability minimums, common coverage choices, and questions to ask before comparing policies.",
    image: "/manus-storage/auto-insurance-center-tx-portrait_a89331da.jpg",
    slug: "auto-insurance-center-tx",
  },
  "/resources/car-insurance-quotes-center-tx": {
    title: "Car Insurance Quotes in Center, TX: What to Ask Before You Choose | Morrison Insurance",
    description:
      "Looking for car insurance quotes in Center, TX? Learn how to request local help, understand a quote, compare the options offered, and confirm when coverage starts.",
    image: "/manus-storage/car-insurance-quotes-center-tx-portrait_4d76811a.jpg",
    slug: "car-insurance-quotes-center-tx",
  },
  "/resources/car-insurance-agents-center-tx": {
    title: "Car Insurance Agents in Center, TX — Why Local Still Matters | Morrison Insurance",
    description:
      "Looking for car insurance agents in Center, TX? Morrison Insurance has served Shelby County since 1923. Local, independent, and here when you need us — not just when you're buying a policy.",
    image: "/manus-storage/car-insurance-agents-center-tx-portrait_df23742b.jpg",
    slug: "car-insurance-agents-center-tx",
  },
  "/resources/is-allstate-captive-agency-independent-agent-difference": {
    title: "Is Allstate a Captive Agency? What East Texas Drivers Should Know | Morrison Insurance",
    description:
      "Is Allstate a captive agency? Yes — and it matters when you're shopping for insurance in East Texas. Learn the difference between captive and independent agents, and why it affects your options.",
    image: "/manus-storage/allstate-captive-agency-portrait_c37faf3a.jpg",
    slug: "is-allstate-captive-agency-independent-agent-difference",
  },
  "/resources/car-insurance-companies-center-tx": {
    title: "How to Compare Car Insurance Rates in Center, TX | Morrison Insurance",
    description:
      "A same-coverage checklist for comparing car insurance rates in Center, TX: match limits, deductibles, drivers, vehicles, and policy details before deciding.",
    image: "/manus-storage/car-insurance-companies-center-tx-portrait_f8955df7.jpg",
    slug: "car-insurance-companies-center-tx",
  },
  "/resources/storm-damage-home-east-texas": {
    title: "What to Do After a Storm Damages Your Home in East Texas | Morrison Insurance",
    description:
      "A step-by-step guide for East Texas homeowners after a severe storm or flooding event — what to document, who to call, and how to work with your insurance company.",
    image: "/manus-storage/storm-damage-east-texas-home-portrait_a041da8e.jpg",
    slug: "storm-damage-home-east-texas",
  },
  "/resources/new-world-screwworm-texas-livestock-farm-insurance": {
    title: "New World Screwworm in Texas: What East Texas Livestock Owners and Landowners Need to Know | Morrison Insurance",
    description:
      "41 confirmed screwworm infestations in Texas as of July 2026. Here's what the outbreak means for East Texas ranchers, landowners, and pet owners — and what to watch for right now.",
    image: "/manus-storage/screwworm-east-texas-cattle-portrait_f2681b22.jpg",
    slug: "new-world-screwworm-texas-livestock-farm-insurance",
  },
  "/resources/how-to-file-claim-texas-adjuster": {
    title: "How to File a Claim with a Texas Adjuster: 5 Steps | Morrison Insurance",
    description:
      "How to file a claim with a Texas adjuster: five practical steps, what to document, how to prepare for an inspection, and where to find Texas claim help.",
    image: "/manus-storage/file-claim-texas-adjuster-portrait_aae7ba5c.jpg",
    slug: "how-to-file-claim-texas-adjuster",
  },
  "/resources/adding-teen-driver-insurance-texas": {
    title: "Adding a Teen Driver to Your Auto Insurance in Texas: What Parents Need to Know | Morrison Insurance",
    description:
      "Back-to-school season means many East Texas families are adding a new driver to the household. Here's a plain-language guide to adding a teen driver to your auto insurance in Texas — what changes, what it costs, and how to keep the premium manageable.",
    image: "/manus-storage/teen-driver-insurance-texas_033a3a05.jpg",
    slug: "adding-teen-driver-insurance-texas",
  },
};

/**
 * Given an HTML string and an article's meta, replace the generic og: tags
 * in <head> with article-specific values.
 *
 * Strategy: replace existing og: meta content attributes in-place so the
 * surrounding HTML structure is preserved.  If a tag doesn't exist yet,
 * insert it just before </head>.
 *
 * For og:image, the stored value is a relative path (/manus-storage/…).
 * Social crawlers need an absolute URL, so we resolve it against BASE_URL.
 */
export function injectArticleMeta(html: string, meta: ArticleMeta): string {
  const canonicalUrl = `${BASE_URL}/resources/${meta.slug}`;
  // Resolve relative image paths to absolute URLs for og:image
  const absoluteImage = meta.image.startsWith("http")
    ? meta.image
    : `${BASE_URL}${meta.image}`;

  // Helper: replace or insert a <meta property="…" content="…"> tag
  const setMetaProperty = (property: string, content: string, h: string): string => {
    const escapedContent = content.replace(/"/g, "&quot;");
    const tagRegex = new RegExp(
      `<meta\\s+property=["']${property}["'][^>]*>|<meta\\s+[^>]*property=["']${property}["'][^>]*>`,
      "i"
    );
    const newTag = `<meta property="${property}" content="${escapedContent}" />`;
    if (tagRegex.test(h)) {
      return h.replace(tagRegex, newTag);
    }
    // Insert before </head>
    return h.replace("</head>", `  ${newTag}\n  </head>`);
  };

  // Helper: replace or insert a <meta name="…" content="…"> tag
  const setMetaName = (name: string, content: string, h: string): string => {
    const escapedContent = content.replace(/"/g, "&quot;");
    const tagRegex = new RegExp(
      `<meta\\s+name=["']${name}["'][^>]*>|<meta\\s+[^>]*name=["']${name}["'][^>]*>`,
      "i"
    );
    const newTag = `<meta name="${name}" content="${escapedContent}" />`;
    if (tagRegex.test(h)) {
      return h.replace(tagRegex, newTag);
    }
    return h.replace("</head>", `  ${newTag}\n  </head>`);
  };

  // Helper: replace <title> tag
  const setTitle = (title: string, h: string): string => {
    const escapedTitle = title.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return h.replace(/<title>[^<]*<\/title>/i, `<title>${escapedTitle}</title>`);
  };

  // Helper: replace or insert <link rel="canonical">
  const setCanonical = (url: string, h: string): string => {
    const tagRegex = /<link\s+rel=["']canonical["'][^>]*>/i;
    const newTag = `<link rel="canonical" href="${url}" />`;
    if (tagRegex.test(h)) {
      return h.replace(tagRegex, newTag);
    }
    return h.replace("</head>", `  ${newTag}\n  </head>`);
  };

  let result = html;
  result = setTitle(meta.title, result);
  result = setMetaName("description", meta.description, result);
  result = setMetaProperty("og:type", "article", result);
  result = setMetaProperty("og:url", canonicalUrl, result);
  result = setMetaProperty("og:title", meta.title, result);
  result = setMetaProperty("og:description", meta.description, result);
  result = setMetaProperty("og:image", absoluteImage, result);
  // Twitter Card tags for completeness
  result = setMetaName("twitter:card", "summary_large_image", result);
  result = setMetaName("twitter:title", meta.title, result);
  result = setMetaName("twitter:description", meta.description, result);
  result = setMetaName("twitter:image", absoluteImage, result);
  result = setCanonical(canonicalUrl, result);

  return result;
}

/**
 * Inject crawler-visible metadata for a non-article route. These pages are
 * mounted client-side; their route-specific metadata must also be present in
 * the initial HTML, including pages with scoped initial content rendering.
 */
export function injectStaticPageMeta(html: string, meta: StaticPageMeta): string {
  const canonicalUrl = `${BASE_URL}${meta.canonicalPath}`;
  const absoluteImage = meta.image.startsWith("http")
    ? meta.image
    : `${BASE_URL}${meta.image}`;

  const escapeHtml = (value: string): string => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const setMetaProperty = (property: string, content: string, h: string): string => {
    const escapedContent = escapeHtml(content);
    const tagRegex = new RegExp(
      `<meta\\s+property=["']${property}["'][^>]*>|<meta\\s+[^>]*property=["']${property}["'][^>]*>`,
      "i"
    );
    const newTag = `<meta property="${property}" content="${escapedContent}" />`;
    return tagRegex.test(h)
      ? h.replace(tagRegex, () => newTag)
      : h.replace(/<\/head>/i, () => `  ${newTag}\n  </head>`);
  };

  const setMetaName = (name: string, content: string, h: string): string => {
    const escapedContent = escapeHtml(content);
    const tagRegex = new RegExp(
      `<meta\\s+name=["']${name}["'][^>]*>|<meta\\s+[^>]*name=["']${name}["'][^>]*>`,
      "i"
    );
    const newTag = `<meta name="${name}" content="${escapedContent}" />`;
    return tagRegex.test(h)
      ? h.replace(tagRegex, () => newTag)
      : h.replace(/<\/head>/i, () => `  ${newTag}\n  </head>`);
  };

  const setCanonical = (url: string, h: string): string => {
    const tagRegex = /<link\s+rel=["']canonical["'][^>]*>/i;
    const newTag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
    return tagRegex.test(h)
      ? h.replace(tagRegex, () => newTag)
      : h.replace(/<\/head>/i, () => `  ${newTag}\n  </head>`);
  };

  let result = html;
  const titleTag = `<title>${escapeHtml(meta.title)}</title>`;
  const titleRegex = /<title>[^<]*<\/title>/i;
  result = titleRegex.test(result)
    ? result.replace(titleRegex, () => titleTag)
    : result.replace(/<\/head>/i, () => `${titleTag}\n</head>`);
  result = setMetaName("description", meta.description, result);
  result = setMetaProperty("og:type", "website", result);
  result = setMetaProperty("og:url", canonicalUrl, result);
  result = setMetaProperty("og:title", meta.title, result);
  result = setMetaProperty("og:description", meta.description, result);
  result = setMetaProperty("og:image", absoluteImage, result);
  result = setMetaName("twitter:card", "summary_large_image", result);
  result = setMetaName("twitter:title", meta.title, result);
  result = setMetaName("twitter:description", meta.description, result);
  result = setMetaName("twitter:image", absoluteImage, result);
  result = setCanonical(canonicalUrl, result);

  return result;
}
