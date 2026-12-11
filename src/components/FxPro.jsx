import { useEffect } from "react";
import { Link } from "react-router-dom";

/* ── SEO config ───────────────────────────────────────────────────────────── */
const SITE = "https://fxbrokers.com.ng";
const PAGE_URL = `${SITE}/brokers/fxpro`;
const SEO_TITLE = "FxPro Review Nigeria 2026: Accounts, Deposit & Gold Trading";
const SEO_DESCRIPTION =
  "FxPro review for Nigerian traders: Nano, Standard, Raw & Elite accounts, $100 minimum deposit, NGN bank funding, spreads, gold trading and regulation.";
const LAST_UPDATED = "December 2026";

/* ── Data ─────────────────────────────────────────────────────────────────── */
const broker = {
  name: "FxPro",
  logo: "/fxpro.png",
  score: "8.7",
  founded: "2006",
  headquarters: "United Kingdom",
  regulation: ["FCA", "CySEC", "FSCA", "SCB"],
  affiliateLink: "https://direct-fxpro.com/en/partner/2xPncqjwh",
};

const quickFacts = [
  { label: "Minimum deposit", value: "Nano (3000 cents), Standard ($5), Raw+ ($100), Elite($1000)" },
  { label: "Account types", value: "Nano, Standard, Raw+, Elite" },
  { label: "Nigerian funding", value: "Bank transfer, Opay, Palmpay" },
  { label: "Gold (XAU/USD) spread", value: "From 10 cents (Raw)" },
];

const pros = [
  "Regulated by FCA (UK), one of the strictest regulators globally",
  "NGN deposits and withdrawals supported",
  "4 trading platforms: MT4, MT5, cTrader, FxPro Edge",
  "No dealing desk execution, true ECN/STP model",
  "Negative balance protection on all accounts",
  "Over 2,100 tradeable instruments",
  "Segregated client funds with top-tier European banks",
];

const cons = [
  "Higher minimum deposit than most competitors ($100 on Raw+ and $1000 on Elite)",
  "No fixed spread accounts available",
  "No deposit bonus or promotional offers",
];

const fees = [
  { label: "EUR/USD Spread",  value: "From 1.2 pips",   note: "Standard (all-inclusive)" },
  { label: "EUR/USD Spread",  value: "From 0.0 pips",   note: "Raw & Elite" },
  { label: "Gold (XAU/USD)",  value: "From 25 cents",   note: "Standard (all-inclusive)" },
  { label: "Gold (XAU/USD)",  value: "From 10 cents",   note: "Raw & Elite, plus commission" },
  { label: "Commission",      value: "$3.50/lot/side",  note: "Raw & Elite" },
  { label: "Commission",      value: "None",            note: "Standard" },
  { label: "Deposit Fee",     value: "Free",            note: "All methods" },
  { label: "Withdrawal Fee",  value: "Free",            note: "All methods" },
];

const accounts = [
  {
    name: "Nano",
    image: "/nano.png",
    minDeposit: "3000 cents",
    spread: "1.2",
    commission: "—",
    leverage: "Up to 1:Unlimited",
    bestFor: "Beginners and small-balance traders starting live trading",
  },
  {
    name: "Standard",
    image: "/standard.png",
    minDeposit: "$5",
    spread: "Floating, from 1.2 pips",
    commission: "None",
    leverage: "Up to 1:Unlimited",
    bestFor: "Traders who want simple, commission-free, all-inclusive pricing",
  },
  {
    name: "Raw",
    image: "/raw.png",
    minDeposit: "$100",
    spread: "Floating from 0.0 pips",
    commission: "$3.50/lot per side",
    leverage: "Up to 1:Unlimited",
    bestFor: "Best for Pro traders and scalpers who want the tightest spreads",
  },
  {
    name: "Elite",
    image: "/elite.png",
    minDeposit: "$1000",
    spread: "Floating from 0.0 pips",
    commission: "$3.50/lot per side ",
    leverage: "Up to 1:Unlimited",
    bestFor: "High-volume/VIP traders who qualify for rebates and VIP perks",
  },
];

const depositMethods = [
  { method: "Nigerian Bank Transfer", deposit: "Instant",  withdrawal: "2–3 days", fee: "Free" },
  { method: "Opay / Palmpay",         deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
  { method: "Bitcoin (BTC)",          deposit: "~10 min",  withdrawal: "~10 min",  fee: "Free" },
  { method: "USDT (TRC20)",           deposit: "~1 min",   withdrawal: "~1 min",   fee: "Free" },
  { method: "Visa / Mastercard",      deposit: "Instant",  withdrawal: "3–5 days", fee: "Free" },
  { method: "Skrill",                 deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
  { method: "Neteller",               deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
];

const regulators = [
  { body: "FCA",  country: "United Kingdom", flag: "🇬🇧", license: "509956",   tier: "Tier 1" },
  { body: "CySEC",country: "Cyprus",         flag: "🇨🇾", license: "078/07",   tier: "Tier 1" },
  { body: "FSCA", country: "South Africa",   flag: "🇿🇦", license: "45052",    tier: "Tier 2" },
  { body: "SCB",  country: "Bahamas",        flag: "🇧🇸", license: "SIA-F184", tier: "Tier 3" },
];

const tierColor = {
  "Tier 1": "text-green-400 bg-green-500/[0.08] border-green-500/20",
  "Tier 2": "text-amber-400 bg-amber-500/[0.08] border-amber-500/20",
  "Tier 3": "text-zinc-400 bg-zinc-500/[0.08] border-zinc-500/20",
};

/* FAQ is rendered on the page AND emitted as FAQPage schema */
const faqs = [
  {
    q: "What is the FxPro minimum deposit in Nigeria?",
    a: "You can open an FxPro live account from $100 (or the equivalent). Nigerian traders can fund by local bank transfer, Opay, Palmpay, crypto or card. Requirements can vary by account type and by the FxPro entity that serves you, so confirm the exact figure for your account at sign-up.",
  },
  {
    q: "Can I trade gold (XAU/USD) with FxPro in Nigeria?",
    a: "Yes. Gold is available on all account types. On the Standard account, spreads are all-inclusive from about 25 cents with no commission. On Raw and Elite, spreads start from about 10 cents plus $3.50 per lot per side. Gold is volatile and spreads can widen around news, so size your positions carefully.",
  },
  {
    q: "What are the FxPro account types?",
    a: "FxPro offers four account types: Nano, Standard, Raw and Elite. Standard uses commission-free, all-inclusive spreads. Raw offers spreads from 0.0 pips plus commission. Elite adds rebates and VIP perks for high-volume traders. Nano is aimed at beginners and small balances.",
  },
  {
    q: "Is FxPro regulated?",
    a: "FxPro group companies are authorised by the FCA (UK), CySEC (Cyprus), FSCA (South Africa) and the SCB (Bahamas). Which entity and which protections apply to you depends on your country of residence, so check the entity named in your client agreement when you register.",
  },
  {
    q: "How do I deposit and withdraw with a Nigerian bank account?",
    a: "FxPro supports Nigerian bank transfers for deposits, usually instant, and withdrawals back to your bank typically take 2–3 days. Opay and Palmpay are also supported, and FxPro does not charge deposit or withdrawal fees.",
  },
  {
    q: "Which FxPro account is best for beginners?",
    a: "Most beginners start with the Standard account because pricing is simple and there is no commission. Cost-sensitive, active traders usually move to Raw, and high-volume traders look at Elite for rebates. Practise on a demo account first.",
  },
];

/* ── SEO helper (works on any React version, no extra dependency) ─────────── */
function useSeo() {
  useEffect(() => {
    document.title = SEO_TITLE;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", SEO_DESCRIPTION);
    setMeta("name", "robots", "index, follow, max-image-preview:large");
    setMeta("property", "og:type", "article");
    setMeta("property", "og:title", SEO_TITLE);
    setMeta("property", "og:description", SEO_DESCRIPTION);
    setMeta("property", "og:url", PAGE_URL);
    setMeta("property", "og:image", `${SITE}/fxpro.png`);
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", SEO_TITLE);
    setMeta("name", "twitter:description", SEO_DESCRIPTION);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", PAGE_URL);

    const schema = [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Brokers", item: `${SITE}/brokers` },
          { "@type": "ListItem", position: 3, name: "FxPro", item: PAGE_URL },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Review",
        name: "FxPro Review Nigeria",
        url: PAGE_URL,
        itemReviewed: { "@type": "FinancialService", name: "FxPro", url: "https://www.fxpro.com" },
        reviewRating: { "@type": "Rating", ratingValue: broker.score, bestRating: "10", worstRating: "0" },
        author: { "@type": "Organization", name: "FXBrokers.com.ng", url: SITE },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function Stars({ score }) {
  const filled = Math.round((parseFloat(score) / 10) * 5);
  return (
    <span className="text-amber-400 text-base tracking-wide" aria-label={`${score} out of 10`}>
      {"★".repeat(filled)}{"☆".repeat(5 - filled)}
    </span>
  );
}

function SectionTitle({ children, id }) {
  return (
    <div className="mb-6">
      <h2 id={id} className="font-playfair text-xl font-semibold text-zinc-50 mb-2">{children}</h2>
      <div className="w-8 h-0.5 bg-green-500 rounded-full" />
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────────── */
export default function FxPro() {
  useSeo();

  return (
    <div className="bg-[#080c0e] text-zinc-300 min-h-screen font-dm">

      {/* ── Hero / Overview ── */}
      <header className="border-b border-white/6 bg-[#0d1117]">
        <div className="max-w-4xl mx-auto px-[5vw] py-8">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.7rem] text-zinc-600 mb-6">
            <Link to="/" className="hover:text-zinc-400 transition-colors no-underline">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/brokers" className="hover:text-zinc-400 transition-colors no-underline">Brokers</Link>
            <span aria-hidden="true">›</span>
            <span className="text-zinc-400" aria-current="page">FxPro</span>
          </nav>

          <div className="flex items-start gap-6 flex-wrap">

            {/* Logo */}
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-white/4 border border-white/8 shrink-0 overflow-hidden">
              <img
                src={broker.logo}
                alt="FxPro logo"
                width="80"
                height="80"
                className="w-full h-full object-contain p-2"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML = `<span style="font-size:1.8rem;font-weight:700;color:#4ade80">F</span>`;
                }}
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <h1 className="font-playfair text-[clamp(1.6rem,3vw,2.4rem)] font-semibold text-zinc-50">
                  FxPro Review Nigeria (2026)
                </h1>
                <span className="text-[0.62rem] font-bold px-2.5 py-0.5 rounded-full bg-linear-to-r from-green-700 to-green-500 text-white tracking-wide">
                  Best Spreads
                </span>
              </div>

              <Stars score={broker.score} />

              <div className="flex items-center gap-1.5 mt-1 mb-4">
                <span className="text-2xl font-bold text-green-400">{broker.score}</span>
                <span className="text-zinc-600 text-sm">/10</span>
                <span className="text-zinc-600 text-xs ml-1">Overall score</span>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-1 text-[0.78rem] text-zinc-500 mb-5">
                <span>Founded: <span className="text-zinc-300">{broker.founded}</span></span>
                <span>HQ: <span className="text-zinc-300">{broker.headquarters}</span></span>
                <span>Regulated by: <span className="text-zinc-300">{broker.regulation.join(", ")}</span></span>
              </div>

              <a
                href={broker.affiliateLink}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-linear-to-br from-red-500 to-red-600 text-white text-lg font-semibold rounded-lg no-underline hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,163,74,0.4)] transition-all duration-200"
              >
                Join FxPro Now
                <span className="text-lg font-bold" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-[5vw] py-12 flex flex-col gap-14">

        {/* ── SEO Intro ── */}
        <section aria-labelledby="fxpro-nigeria-overview" className="-mt-2">
          <h2 id="fxpro-nigeria-overview" className="font-playfair text-xl font-semibold text-zinc-50 mb-4">
            FxPro Nigeria: What Nigerian Traders Need to Know
          </h2>
          <div className="flex flex-col gap-4 text-sm leading-relaxed text-zinc-400 max-w-[68ch]">
            <p>
              FxPro is a global forex and CFD broker founded in 2006 and authorised by the FCA, CySEC, FSCA
              and SCB. It accepts Nigerian traders online and supports local funding by bank transfer, Opay
              and Palmpay, so you can start trading without wiring money abroad. This FxPro Nigeria review
              covers the four account types (Nano, Standard, Raw+ and Elite), real spreads and commissions,
              deposit and withdrawal times, and how regulation works for you.
            </p>
            <p>
              The <strong className="text-zinc-200 font-semibold">FxPro minimum deposit in Nigeria is 3000 Cents on Nano account, $5 on standard, $100 on Raw acount and $1000 on Elite account.</strong>,
              which is roughly what you need to open a live account and fund it from your Nigerian bank.
              If you trade gold, FxPro offers XAU/USD on every account, with spreads from about 25 cents on
              Standard and from about 10 cents plus commission on Raw+ and Elite. We compare each option below
              so you can pick the account that fits your budget and trading style.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {quickFacts.map((f) => (
              <div key={f.label} className="rounded-xl border border-white/6 bg-white/2 px-4 py-3">
                <dt className="text-[0.68rem] text-zinc-600">{f.label}</dt>
                <dd className="text-sm font-semibold text-green-400 mt-0.5">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
          <a
  href={broker.affiliateLink}
  target="_blank"
  rel="noopener noreferrer sponsored"
  className="block w-fit mx-auto rounded-lg overflow-hidden border border-white/8"
>
  <img
    src="https://fxpro-cdn.cloud/repo/marketing-portal-direct/banners/leverage-en-fscm-300x250.png"
    alt="FxPro unlimited leverage offer"
    width="300"
    height="250"
    loading="lazy"
    decoding="async"
    className="block max-w-full h-auto"
  />
</a>
</div>

          <p className="text-[0.7rem] text-zinc-600 mt-4">
            Last updated {LAST_UPDATED}. CFDs are complex instruments and carry a high risk of losing money
            rapidly due to leverage. Only trade with money you can afford to lose. Looking for alternatives?{" "}
            <Link to="/brokers" className="text-green-400 hover:underline">Compare all brokers in Nigeria</Link>.
          </p>
        </section>

        {/* ── Pros & Cons ── */}
        <section aria-labelledby="pros-cons">
          <SectionTitle id="pros-cons">FxPro Pros &amp; Cons</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-green-500/[0.14] bg-green-500/3 p-5">
              <h3 className="text-xs font-semibold text-green-400 uppercase tracking-widest mb-4">Pros</h3>
              <ul className="flex flex-col gap-3">
                {pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="text-green-400 mt-0.5 shrink-0" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-red-500/[0.14] bg-red-500/3 p-5">
              <h3 className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-4">Cons</h3>
              <ul className="flex flex-col gap-3">
                {cons.map((c, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span className="text-red-400 mt-0.5 shrink-0" aria-hidden="true">✕</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Account Types ── */}
        <section aria-labelledby="account-types">
          <SectionTitle id="account-types">FxPro Account Types: Nano, Standard, Raw &amp; Elite</SectionTitle>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-[68ch] mb-6">
            FxPro has four live account types. Here is how each one looks in the mobile app, followed by
            the pricing and who each account suits best.
          </p>

          {/* Image gallery: swipe on mobile, one row on desktop */}
          <ul
            className="list-none p-0 m-0 mb-8 -mx-[5vw] px-[5vw] flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:grid md:grid-cols-4 md:overflow-visible"
            aria-label="FxPro account types in the mobile app"
          >
            {accounts.map((acc) => (
              <li key={acc.name} className="snap-center shrink-0 w-[62%] sm:w-[40%] md:w-auto flex flex-col gap-2">
                <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden">
                  <img
                    src={acc.image}
                    alt={`FxPro ${acc.name} account shown on mobile`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
                <span className="text-center text-xs font-medium text-zinc-300">{acc.name} account</span>
              </li>
            ))}
          </ul>
          <p className="md:hidden text-center text-[0.68rem] text-zinc-600 -mt-5 mb-8">Swipe to see all accounts</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {accounts.map((acc) => (
              <article key={acc.name} className="rounded-xl border border-white/6 bg-white/2 hover:border-green-500/20 transition-colors duration-200 p-5">
                <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">FxPro {acc.name}</h3>
                    <p className="text-[0.72rem] text-zinc-600 mt-0.5">{acc.bestFor}</p>
                  </div>
                  <span className="text-[0.62rem] font-semibold px-2.5 py-0.5 rounded-full border text-green-400 bg-green-500/8 border-green-500/20">
                    Min. {acc.minDeposit}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Spread",     value: acc.spread },
                    { label: "Commission", value: acc.commission },
                    { label: "Leverage",   value: acc.leverage },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <dt className="text-[0.62rem] text-zinc-600 uppercase tracking-widest">{item.label}</dt>
                      <dd className="text-xs font-medium text-zinc-200">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* ── Fees & Spreads ── */}
        <section aria-labelledby="fees-spreads">
          <SectionTitle id="fees-spreads">FxPro Fees, Spreads &amp; Gold Trading Costs</SectionTitle>
          <div className="rounded-xl border border-white/6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/6 bg-white/2">
                  <th scope="col" className="text-left px-5 py-3 text-[0.7rem] text-zinc-600 uppercase tracking-widest font-semibold">Fee type</th>
                  <th scope="col" className="text-left px-5 py-3 text-[0.7rem] text-zinc-600 uppercase tracking-widest font-semibold">Amount</th>
                  <th scope="col" className="text-left px-5 py-3 text-[0.7rem] text-zinc-600 uppercase tracking-widest font-semibold">Note</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f, i) => (
                  <tr key={i} className={`border-b border-white/4 ${i % 2 === 0 ? "bg-transparent" : "bg-white/1.5"}`}>
                    <td className="px-5 py-3.5 text-zinc-300">{f.label}</td>
                    <td className="px-5 py-3.5 font-semibold text-green-400 whitespace-nowrap">{f.value}</td>
                    <td className="px-5 py-3.5 text-zinc-600 text-xs">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[0.7rem] text-zinc-600 mt-3">
            Spreads are floating and can widen during news and low liquidity. Overnight swap fees apply to positions held past the daily rollover.
          </p>
        </section>

        {/* ── Deposits & Withdrawals ── */}
        <section aria-labelledby="deposits-withdrawals">
          <SectionTitle id="deposits-withdrawals">FxPro Deposits &amp; Withdrawals in Nigeria</SectionTitle>
          <div className="rounded-xl border border-white/6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/6 bg-white/2">
                  {["Method", "Deposit time", "Withdrawal time", "Fee"].map((h) => (
                    <th key={h} scope="col" className="text-left px-5 py-3 text-[0.7rem] text-zinc-600 uppercase tracking-widest font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {depositMethods.map((d, i) => (
                  <tr key={i} className={`border-b border-white/4 ${i % 2 === 0 ? "bg-transparent" : "bg-white/1.5"}`}>
                    <td className="px-5 py-3.5 text-zinc-300 font-medium whitespace-nowrap">{d.method}</td>
                    <td className="px-5 py-3.5 text-green-400 text-xs font-medium">{d.deposit}</td>
                    <td className="px-5 py-3.5 text-green-400 text-xs font-medium">{d.withdrawal}</td>
                    <td className="px-5 py-3.5 text-zinc-400 text-xs">{d.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[0.7rem] text-zinc-600 mt-3">
            ✓ Nigerian bank transfers and mobile wallets (Opay, Palmpay) fully supported.
          </p>
        </section>

        {/* ── Regulation & Safety ── */}
        <section aria-labelledby="regulation-safety">
          <SectionTitle id="regulation-safety">Is FxPro Safe? Regulation &amp; Safety</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {regulators.map((r, i) => (
              <div key={i} className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl border border-white/6 bg-white/2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">{r.flag}</span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{r.body}</p>
                    <p className="text-[0.68rem] text-zinc-600">{r.country} · #{r.license}</p>
                  </div>
                </div>
                <span className={`text-[0.62rem] font-semibold px-2.5 py-0.5 rounded-full border ${tierColor[r.tier]}`}>
                  {r.tier}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-green-500/[0.14] bg-green-500/3 p-5 text-sm text-zinc-400 leading-relaxed">
            FxPro is one of the most heavily regulated brokers available to Nigerian traders, holding
            a coveted FCA license (UK) alongside CySEC (Cyprus). As an FCA-regulated broker, FxPro
            is required to keep client funds fully segregated in ring-fenced accounts with top-tier
            UK banks. The broker operates a strict no dealing desk model, meaning there is no conflict
            of interest between FxPro and its clients' trades.
          </div>
        </section>

        {/* ── FAQ ── */}
        <section aria-labelledby="faq">
          <SectionTitle id="faq">FxPro Nigeria FAQ</SectionTitle>
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-xl border border-white/6 bg-white/2 open:border-green-500/20">
                <summary className="cursor-pointer list-none px-5 py-4 text-sm font-semibold text-zinc-100 flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm font-semibold text-zinc-100">{f.q}</h3>
                  <span className="text-green-400 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed max-w-[68ch]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <div className="flex flex-col items-center gap-4 py-10 border-t border-white/6 text-center">
          <p className="text-zinc-500 text-sm max-w-sm">
            Ready to trade with one of the most regulated brokers in the world? Open your FxPro account today.
          </p>
          <a
            href={broker.affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-2 px-8 py-2.5 bg-linear-to-br from-red-500 to-red-600 text-white text-lg font-semibold rounded-lg no-underline hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(22,163,74,0.4)] transition-all duration-200"
          >
            Open FxPro Account
          </a>

          {/* FxPro banner */}
          <a
            href={broker.affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block mt-2 rounded-lg overflow-hidden border border-white/8"
          >
            <img
              src="https://fxpro-cdn.cloud/repo/marketing-portal-direct/banners/leverage-en-fscm-300x250.png"
              alt="FxPro leverage offer"
              width="300"
              height="250"
              loading="lazy"
              decoding="async"
              className="block max-w-full h-auto"
            />
          </a>
          <a
  href={broker.affiliateLink}
  target="_blank"
  rel="noopener noreferrer sponsored"
  className="block w-fit mx-auto rounded-lg overflow-hidden border border-white/8"
>
  <img
    src="https://fxpro-cdn.cloud/repo/marketing-portal-direct/banners/fomc-podium-en-gm-300x250.png"
    alt="FxPro FOMC trading offer"
    width="300"
    height="250"
    loading="lazy"
    decoding="async"
    className="block max-w-full h-auto"
  />
</a>

          <p className="text-[0.65rem] text-zinc-700">
            Affiliate disclosure: We may earn a commission if you open an account via our link. This does not affect our ratings.
          </p>
        </div>
      </main>
            {/* ── Sticky mobile CTA ── */}
            <div className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0d1117]/95 backdrop-blur px-[5vw] pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a
          href={broker.affiliateLink}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="flex w-full items-center justify-center px-6 py-3 bg-linear-to-br from-red-500 to-red-600 text-white text-base font-semibold rounded-lg no-underline active:scale-[0.98] transition-transform duration-150"
        >
          Open FxPro Account
        </a>
      </div>
    </div>
  );
}