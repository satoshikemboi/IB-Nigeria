import { useState } from "react";
import { Link } from "react-router-dom";
import Author from "../components/Author";

/* ── Default data (used if no `broker` prop is passed) ──────────────────── */
const defaultBroker = {
  name: "FBS",
  logo: "/fbs.png",
  score: "9.1",
  founded: "2009",
  headquarters: "Belize",
  regulation: ["FSC", "CySEC", "FSCA", "ASIC"],
  affiliateLink: "https://fbs.partners?ibl=876040&ibp=35444511",
};

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function Stars({ score }) {
  const filled = Math.round((parseFloat(score) / 10) * 5);
  return (
    <span
      className="text-amber-400 text-base tracking-wide"
      aria-label={`Editorial rating: ${score} out of 10`}
    >
      {"★".repeat(filled)}
      {"☆".repeat(5 - filled)}
    </span>
  );
}

/* ── Component ────────────────────────────────────────────────────────────── */
export default function FBSHero({ broker = defaultBroker }) {
  const [imgError, setImgError] = useState(false);

  const pageTitle = `${broker.name} Nigeria Review 2026: Minimum Deposit ($1–$5), NGN Transfers & Leverage`;
  const pageDescription = `Updated 2026 ${broker.name} review for Nigerian traders. Compare minimum deposits ($1 Cent, $5 Micro, $100 Standard), instant NGN bank & Opay transfers, 1:3000 leverage, and MT4/MT5 spreads.`;
  const canonicalUrl = "https://fxbrokers.com.ng/brokers/fbs";

  // Editorial Review & FinancialService JSON-LD (aligned with Google's structured data guidelines)
  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Review",
        "name": `${broker.name} Nigeria Broker Review (2026)`,
        "reviewBody": pageDescription,
        "dateModified": "2026-12-11",
        "author": {
          "@type": "Organization",
          "name": "FXBrokers Nigeria",
          "url": "https://fxbrokers.com.ng",
        },
        "itemReviewed": {
          "@type": "FinancialService",
          "name": `${broker.name} Markets Inc.`,
          "image": `https://fxbrokers.com.ng${broker.logo}`,
          "url": canonicalUrl,
          "areaServed": {
            "@type": "Country",
            "name": "Nigeria",
          },
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": broker.score,
          "bestRating": "10",
          "worstRating": "1",
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://fxbrokers.com.ng/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Brokers",
            "item": "https://fxbrokers.com.ng/brokers",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": broker.name,
            "item": canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <header className="border-b border-white/6 bg-[#0d1117]">
      {/* Native React 19 Document Metadata Hoisting */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Dynamic SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <div className="max-w-4xl mx-auto px-[5vw] py-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[0.7rem] text-zinc-500 mb-6"
        >
          <Link to="/" className="hover:text-zinc-300 transition-colors no-underline">
            Home
          </Link>
          <span aria-hidden="true">›</span>
          <Link to="/brokers" className="hover:text-zinc-300 transition-colors no-underline">
            Brokers
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-zinc-300" aria-current="page">
            {broker.name} Nigeria
          </span>
        </nav>

        <div className="flex items-start gap-6 flex-wrap">
          {/* Logo with clean React State Fallback */}
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-white/4 border border-white/8 shrink-0 overflow-hidden">
            {!imgError ? (
              <img
                src={broker.logo}
                alt={`${broker.name} Forex Broker Nigeria Logo`}
                width="80"
                height="80"
                className="w-full h-full object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="text-3xl font-bold text-green-400">
                {broker.name.charAt(0)}
              </span>
            )}
          </div>

          {/* Info Section */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h1 className="font-playfair text-2xl font-semibold text-zinc-50">
                {broker.name} Nigeria Review (2026): Minimum Deposit &amp; Trading Conditions
                <span className="block text-base sm:text-lg font-normal text-zinc-400 mt-1">
                  Start from $1 (Cent) or $5 (Micro) · Instant NGN Bank Transfers · 1:3000 Leverage
                </span>
              </h1>
              <span className="text-[0.62rem] font-bold px-2.5 py-0.5 rounded-full bg-linear-to-r from-green-700 to-green-500 text-white tracking-wide uppercase">
                From $1–$5 Min Deposit
              </span>
            </div>

            <div className="flex items-center gap-2 mb-1">
              <Stars score={broker.score} />
              <span className="text-xs font-semibold text-zinc-300">{broker.score}/10</span>
            </div>

            <Author />

            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[0.78rem] text-zinc-400 mb-5">
              <span>
                Regulated by:{" "}
                <strong className="font-medium text-zinc-200">
                  {broker.regulation.join(", ")}
                </strong>
              </span>
              <span>
                Founded: <strong className="font-medium text-zinc-200">{broker.founded}</strong>
              </span>
            </div>

            <a
              href={broker.affiliateLink}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-500 text-gray-100 text-base sm:text-lg font-semibold rounded-lg no-underline hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,163,74,0.4)] transition-all duration-200"
            >
              Create {broker.name} Nigeria Account
              <span className="text-sm font-bold" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* SEO Intro Paragraph (Unified $1/$5/$100 deposit figures + Nigerian localization) */}
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-zinc-300">
          <strong>FBS Nigeria</strong> (operated globally by FBS Markets Inc.) is a popular international Forex and CFD broker built for beginner and high-leverage traders. The <strong>FBS minimum deposit in Nigeria starts at just $1 (~₦1,600)</strong> on the Cent and Crypto accounts, <strong>$5 (~₦8,000)</strong> on the Micro account, and <strong>$100</strong> on the Standard account—with instant local NGN funding via Nigerian bank transfers, Opay, and PalmPay. Authorized by CySEC, ASIC, FSCA, and the Financial Services Commission (FSC) in Belize, FBS offers up to <strong>1:3000 leverage</strong>, spreads from 0.0 pips, and full MetaTrader 4 (MT4), MetaTrader 5 (MT5), and swap-free Islamic account support.
        </p>
      </div>
    </header>
  );
}