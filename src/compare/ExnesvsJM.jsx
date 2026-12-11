import { useEffect, useState } from "react";

/* ---------------------------------- Data ---------------------------------- */

const PAGE = {
  title: "Exness vs JustMarkets Comparison – 2026",
  subtitle: "Detailed side-by-side analysis of Exness vs JustMarkets",
  writer: "Felix Kemboi",
  updated: "Oct 17, 2026",
  updatedISO: "2026-10-17",
};

const BREADCRUMB = [
  { label: "Home", href: "/" },
  { label: "Compare", href: "/compare" },
  { label: "Exness vs JustMarkets" },
];

const BANNER = {
  href: "https://one.exnessonelink.com/intl/en/a/ggaswwew8a",
  src: "https://d3dpet1g0ty5ed.cloudfront.net/EN_Take_control_980x250.png",
  alt: "Exness – take control of your trading",
};

// Set logoSrc to a real logo image URL to replace the text wordmarks.
const BROKERS = [
  {
    id: "exness",
    name: "Exness",
    rating: 4.8,
    visit: "https://one.exnessonelink.com/intl/en/a/ggaswwew8a",
    review: "/reviews/exness",
    logoSrc: null,
  },
  {
    id: "justmarkets",
    name: "JustMarkets",
    rating: 4.3,
    visit: "https://justmarkets.com", // replace with your affiliate link
    review: "/reviews/justmarkets",
    logoSrc: null,
  },
];

// Row values: string | true | false | { text, badge }
const GENERAL_ROWS = [
  ["Headquarters", "Seychelles", "Mahe, Seychelles"],
  ["Type of Broker", "STP, ECN", "ECN"],
  ["Founded", { text: "2008", badge: "Older" }, "2012"],
  ["Regulated By", "CySEC, FCA, FSC", "FSC, FSCA, CySEC, FSA"],
  [
    "Offices",
    "F20, 1st floor, Eden Plaza, Eden Island, Seychelles, Seychelles",
    "Office 10, Floor 2, Vairam Building, Providence Industrial Estate, Providence, Mahe, Seychelles",
  ],
  [
    "Supported Languages",
    "English, Chinese, Thai, Vietnamese, Arabic, Bengali, Hindi and Urdu",
    "English, Indonesian, Malaysian, Spanish, Portuguese, Vietnamese",
  ],
];

const ACCOUNT_ROWS = [
  ["Account Currencies", "95+", "80+"],
  ["Minimum Deposit", "$50", "$10"],
  ["Maximum Leverage", "1:Unlimited", "1:3000"],
  ["Minimum Contract Size", "0.01 lots", "0.01 lots"],
  ["ECN/STP Accounts Offered", true, true],
  ["Demo Account Expiry", "N/A", "N/A"],
  ["Islamic Accounts", true, true],
  ["Traders from USA", false, false],
];

const TRADING_ROWS = [
  ["Typical Spread on Majors", "0.0 pips", "0.0 pips"],
  ["Interest on Margin", true, true],
  ["Commission on STP or ECN/STP", "$3.50", "$3"],
  ["EUR/USD", "Yes", "Yes"],
  ["GBP/USD", "Yes", "Yes"],
  ["USD/JPY", "Yes", "Yes"],
  ["Hedging", true, true],
  ["Scalping", true, true],
];

const PLATFORM_ROWS = [
  ["Platforms Offered", "MT4, MT5", "MT4, MT5, MobileTrader"],
  ["One-Click-Execution", true, true],
  ["Mobile Alerts", true, true],
  ["Email Alerts", true, true],
  ["VPS Offered", true, true],
  ["MetaTrader Server Time (winter)", "N/A", "N/A"],
];

const ASSET_ROWS = [
  ["Number of Pairs", "100", "50+"],
  ["CFD's", true, true],
  ["Metals", true, true],
  ["Oil", true, true],
  ["Indices", true, true],
  ["Stocks", true, true],
  ["Futures", false, false],
  ["Binary Options", false, false],
];

// TODO: not in the screenshots. Replace with each broker's confirmed methods.
const PAYMENTS = {
  exness: ["Bank cards (Visa, Mastercard)", "Bank transfer", "E-wallets", "Cryptocurrency"],
  justmarkets: ["Bank cards (Visa, Mastercard)", "Bank transfer", "E-wallets", "Cryptocurrency"],
};

const FAQ = [
  {
    q: "Which broker has the lower minimum deposit, Exness or JustMarkets?",
    a: "JustMarkets has the lower minimum deposit at $10, compared with $50 at Exness.",
  },
  {
    q: "Which broker offers higher leverage?",
    a: "Exness lists unlimited maximum leverage, while JustMarkets offers up to 1:3000. Available leverage can vary by account type and where you live.",
  },
  {
    q: "Do Exness and JustMarkets accept traders from the USA?",
    a: "No. Neither broker accepts traders from the USA.",
  },
  {
    q: "Do both brokers offer Islamic accounts?",
    a: "Yes. Exness and JustMarkets both offer Islamic (swap-free) accounts.",
  },
  {
    q: "Which broker has more tradable instruments?",
    a: "Exness lists around 100 tradable pairs and instruments, while JustMarkets lists 50+.",
  },
  {
    q: "Can I scalp or hedge with Exness and JustMarkets?",
    a: "Yes. Both brokers allow scalping and hedging.",
  },
];

const TABS = [
  { id: "general", label: "General Information" },
  { id: "account", label: "Account Details" },
  { id: "trading", label: "Trading Conditions" },
  { id: "platforms", label: "Platforms & Tools" },
  { id: "assets", label: "Tradable Assets" },
  { id: "payments", label: "Payment Methods" },
  { id: "final", label: "Final Thought" },
  { id: "faq", label: "FAQ" },
];

/* ---------------------------------- Icons --------------------------------- */

const ICONS = {
  building: (
    <>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </>
  ),
  monitor: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  coins: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
      <path d="M7 6h1v4" />
      <path d="m16.71 13.88.7.71-2.82 2.82" />
    </>
  ),
  card: (
    <>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  flag: (
    <>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <path d="M4 22v-7" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  external: (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
};

function Icon({ name, size = 16, sw = 2, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {ICONS[name]}
    </svg>
  );
}

const SHARE_PATHS = {
  facebook:
    "M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.3v3.2h2.8V21h3.3z",
  twitter:
    "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
  telegram:
    "M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
};

/* ------------------------------ Shared classes ----------------------------- */

const WRAP = "mx-auto w-full max-w-[1296px] px-4 md:px-6";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12075a]";

/* ------------------------------- Components ------------------------------- */

function BrokerLogo({ broker }) {
  if (broker.logoSrc) {
    return <img src={broker.logoSrc} alt={broker.name} className="h-auto max-h-14 w-auto max-w-[180px]" />;
  }
  if (broker.id === "exness") {
    return (
      <span className="flex flex-col items-center" role="img" aria-label="Exness">
        <svg viewBox="0 0 60 28" width="56" height="26" aria-hidden="true">
          <g transform="skewX(-14) translate(8 0)" stroke="#ffd400" strokeWidth="6" strokeLinecap="round">
            <path d="M14 4 L38 24" />
            <path d="M38 4 L14 24" />
          </g>
        </svg>
        <span className="mt-0.5 text-2xl font-bold leading-none tracking-widest" aria-hidden="true">
          exness
        </span>
      </span>
    );
  }
  return <span className="text-[22px] font-semibold text-[#1a56c4]">JustMarkets</span>;
}

function BrokerCard({ broker }) {
  return (
    <div className="rounded-2xl border border-[#e5e7ec] bg-white p-4 shadow-md shadow-[#12075a]/10">
      <div className="relative flex min-h-16 items-center justify-center">
        <span
          className="absolute left-0 top-0 inline-flex items-center gap-1 rounded bg-[#ff0b4f] px-2 py-0.5 text-xs font-bold text-white"
          aria-label={`Rating ${broker.rating} out of 5`}
        >
          <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          {broker.rating.toFixed(1)}
        </span>
        <BrokerLogo broker={broker} />
      </div>

      <div className="mt-3 flex gap-2.5">
        <a
          href={broker.visit}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded bg-[#ff0b4f] text-[13px] font-bold text-white hover:brightness-95 ${FOCUS}`}
        >
          Visit <Icon name="external" size={13} sw={2.4} />
          <span className="sr-only">{broker.name}</span>
        </a>
        <a
          href={broker.review}
          className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded border border-[#dfe2e8] bg-[#f6f7f9] text-[13px] font-bold text-[#2b2f3a] hover:brightness-95 ${FOCUS}`}
        >
          Review <Icon name="external" size={13} sw={2.4} />
          <span className="sr-only">of {broker.name}</span>
        </a>
      </div>
    </div>
  );
}

function Cell({ value }) {
  if (value === true) {
    return (
      <span role="img" aria-label="Yes" className="inline-flex text-[#17b978]">
        <Icon name="check" size={20} sw={3} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span role="img" aria-label="No" className="inline-flex text-[#f01616]">
        <Icon name="x" size={18} sw={3.2} />
      </span>
    );
  }
  if (value && typeof value === "object") {
    return (
      <>
        {value.text}
        {value.badge && (
          <span className="ml-2.5 rounded-sm bg-[#28a745] px-1.5 py-px align-middle text-[11px] font-bold text-white">
            {value.badge}
          </span>
        )}
      </>
    );
  }
  return value;
}

function CompareTable({ rows, labelledBy }) {
  return (
    <div className={`overflow-x-auto ${FOCUS}`} role="region" aria-labelledby={labelledBy} tabIndex={0}>
      <table className="w-full min-w-[600px] border-collapse text-[17px]">
        <thead>
          <tr className="bg-[#12075a] text-left text-[15px] font-bold text-white">
            <th scope="col" className="w-[31%] px-4 py-3">Feature</th>
            <th scope="col" className="w-[35%] px-4 py-3">Exness</th>
            <th scope="col" className="px-4 py-3">JustMarkets</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([feature, a, b]) => (
            <tr key={feature} className="even:bg-[#f8f9fb]">
              <th scope="row" className="border-b border-[#e5e7ec] px-4 py-3 text-left align-top text-base font-bold">
                {feature}
              </th>
              <td className="border-b border-[#e5e7ec] px-4 py-3 align-top">
                <Cell value={a} />
              </td>
              <td className="border-b border-[#e5e7ec] px-4 py-3 align-top">
                <Cell value={b} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ id, title, icon, seo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-10 scroll-mt-20 md:mt-14">
      <h2 id={`${id}-h`} className="mb-2.5 flex items-center gap-3 text-2xl font-medium md:text-[2rem] md:leading-tight">
        <Icon name={icon} size={28} className="shrink-0 text-[#12075a]" />
        {title}
      </h2>
      <p className="mb-5 max-w-[72ch] text-base text-[#4a4f5c]">{seo}</p>
      {children}
    </section>
  );
}

function Hero({ url }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(PAGE.title);
  const links = [
    ["facebook", "Share on Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["twitter", "Share on X (Twitter)", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["linkedin", "Share on LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["telegram", "Share on Telegram", `https://t.me/share/url?url=${u}&text=${t}`],
  ];
  const initials = PAGE.writer.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <header className="border-b border-[#e5e7ec] bg-[#f7f7f7] py-8 md:py-11">
      <div className={WRAP}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[#757c89]">
              {BREADCRUMB.map((item, i) => {
                const last = i === BREADCRUMB.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-2 after:text-base after:content-['›'] last:after:content-none">
                    {last || !item.href ? (
                      <span aria-current={last ? "page" : undefined} className="font-medium text-[#1b1a2e]">
                        {item.label}
                      </span>
                    ) : (
                      <a href={item.href} className={`hover:text-[#1b1a2e] ${FOCUS}`}>{item.label}</a>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 text-sm text-[#757c89]">
            <Icon name="clock" size={15} />
            <span className="uppercase tracking-wide">Updated in</span>
            <time dateTime={PAGE.updatedISO} className="text-[#1b1a2e]">{PAGE.updated}</time>
          </div>
        </div>

        <h1 className="mt-5 text-balance text-[1.75rem] font-medium leading-tight tracking-[0.01em] md:text-[2.6rem]">
          {PAGE.title}
        </h1>
        <p className="mt-3 text-base">{PAGE.subtitle}</p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#12075a] text-xs font-semibold text-white" aria-hidden="true">
              {initials}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] uppercase tracking-wider text-[#757c89]">Written</span>
              <span className="text-sm font-medium">{PAGE.writer}</span>
            </span>
          </div>

          <div className="flex flex-col gap-1 sm:border-l sm:border-[#e5e7ec] sm:pl-4">
            <span className="text-xs text-[#757c89]">Share:</span>
            <ul className="flex gap-2">
              {links.map(([key, label, href]) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#12075a] text-white hover:opacity-80 ${FOCUS}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-[13px] w-[13px] fill-current" aria-hidden="true">
                      <path d={SHARE_PATHS[key]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export default function ExnessvsJM() {
  const [url, setUrl] = useState("");
  const [active, setActive] = useState(TABS[0].id);
  const [payTab, setPayTab] = useState("exness");

  useEffect(() => setUrl(window.location.href), []);

  // Highlight the tab for the section currently in view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const goTo = (id) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div className="bg-white font-['Maven_Pro','Segoe_UI',sans-serif] leading-normal text-[#1b1a2e]">
      <style>{`@import url("https://fonts.googleapis.com/css2?family=Maven+Pro:wght@400;500;600;700&display=swap");`}</style>

      <Hero url={url} />

      <main className={`${WRAP} pb-16`}>
        {/* Banner */}
        <div className="my-6 flex justify-center">
          <a href={BANNER.href} target="_blank" rel="sponsored noopener noreferrer" className={`block max-w-[980px] ${FOCUS}`}>
            <img src={BANNER.src} width="980" height="250" alt={BANNER.alt} className="block h-auto max-w-full rounded" />
          </a>
        </div>

        {/* Broker cards */}
        <div className="grid items-center gap-3 py-3 md:grid-cols-[1fr_auto_1fr] md:gap-5 md:p-4">
          <BrokerCard broker={BROKERS[0]} />
          <span className="text-center text-sm font-semibold uppercase tracking-widest text-[#757c89]" aria-hidden="true">
            vs
          </span>
          <BrokerCard broker={BROKERS[1]} />
        </div>

        {/* Section tabs */}
        <nav aria-label="Comparison sections" className="sticky top-0 z-30 border-y border-[#e5e7ec] bg-white">
          <div className="flex gap-2 overflow-x-auto px-3 py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => goTo(tab.id)}
                aria-current={active === tab.id ? "true" : undefined}
                className={`shrink-0 rounded-full px-[18px] py-2.5 text-sm ${FOCUS} ${
                  active === tab.id
                    ? "bg-[#12075a] font-semibold text-white"
                    : "bg-gray-100 font-medium text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <Section
          id="general"
          title="General Information"
          icon="building"
          seo="Exness and JustMarkets are both Seychelles-based forex and CFD brokers. Exness, founded in 2008, offers STP and ECN execution and lists regulation by CySEC, the FCA and the FSC. JustMarkets, founded in 2012, is an ECN broker regulated by the FSC, FSCA, CySEC and FSA. Compare headquarters, regulation, offices and supported languages before you choose where to trade."
        >
          <CompareTable rows={GENERAL_ROWS} labelledBy="general-h" />
        </Section>

        <Section
          id="account"
          title="Account Details"
          icon="user"
          seo="Compare Exness and JustMarkets account requirements side by side. Exness asks for a $50 minimum deposit and offers unlimited maximum leverage, while JustMarkets starts at just $10 with leverage up to 1:3000. Both brokers support Islamic accounts, a 0.01-lot minimum contract size and ECN/STP accounts, but neither accepts traders from the USA."
        >
          <CompareTable rows={ACCOUNT_ROWS} labelledBy="account-h" />
        </Section>

        <Section
          id="trading"
          title="Trading Conditions"
          icon="chart"
          seo="Both brokers advertise typical spreads of 0.0 pips on major pairs, so commission is the main cost difference: $3.50 at Exness versus $3 at JustMarkets on STP or ECN/STP accounts. EUR/USD, GBP/USD and USD/JPY are available at both, and both allow hedging and scalping, which suits short-term and high-frequency strategies."
        >
          <CompareTable rows={TRADING_ROWS} labelledBy="trading-h" />
        </Section>

        <Section
          id="platforms"
          title="Platforms & Tools"
          icon="monitor"
          seo="Exness and JustMarkets both support MetaTrader 4 and MetaTrader 5, with one-click execution, mobile and email alerts and a VPS for running automated strategies around the clock. JustMarkets also lists its MobileTrader app, which is handy if you prefer to trade from your phone."
        >
          <CompareTable rows={PLATFORM_ROWS} labelledBy="platforms-h" />
        </Section>

        <Section
          id="assets"
          title="Tradable Assets"
          icon="coins"
          seo="Exness lists around 100 tradable pairs and instruments, compared with 50+ at JustMarkets. Both brokers cover CFDs, metals, oil, indices and stocks, while neither offers futures or binary options. If a wider choice of markets matters to you, Exness has the larger range, but check which instruments are available in your region."
        >
          <CompareTable rows={ASSET_ROWS} labelledBy="assets-h" />
        </Section>

        <Section
          id="payments"
          title="Payment Methods"
          icon="card"
          seo="Funding and withdrawing quickly matters as much as spreads. Switch between Exness and JustMarkets to see the deposit and withdrawal methods each broker supports, and confirm fees, limits and processing times on the broker's site before you fund your account."
        >
          <div className="mb-4 flex gap-2" role="tablist" aria-label="Choose a broker">
            {BROKERS.map((b) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                id={`pay-tab-${b.id}`}
                aria-selected={payTab === b.id}
                aria-controls="pay-panel"
                onClick={() => setPayTab(b.id)}
                className={`rounded-sm px-4 py-2.5 text-base ${FOCUS} ${
                  payTab === b.id ? "bg-[#12075a] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
          <ul id="pay-panel" role="tabpanel" aria-labelledby={`pay-tab-${payTab}`} className="flex flex-wrap gap-2.5">
            {PAYMENTS[payTab].map((m) => (
              <li key={m} className="inline-flex items-center gap-2.5 rounded-lg border border-[#e5e7ec] px-4 py-2.5">
                <Icon name="card" size={18} className="text-[#12075a]" />
                {m}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="final"
          title="Final Thought"
          icon="flag"
          seo="Exness and JustMarkets are closely matched on spreads, platforms and trading styles, so the better broker depends on what you value most."
        >
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <div>
              <h3 className="mb-2 border-t-[3px] border-[#12075a] pt-3 text-xl font-semibold">Choose Exness if you want</h3>
              <p className="text-[#4a4f5c]">
                A longer track record (founded 2008), around 100 tradable instruments, unlimited maximum leverage and
                regulation listed with CySEC, the FCA and the FSC.
              </p>
            </div>
            <div>
              <h3 className="mb-2 border-t-[3px] border-[#12075a] pt-3 text-xl font-semibold">Choose JustMarkets if you want</h3>
              <p className="text-[#4a4f5c]">
                A lower $10 minimum deposit, a $3 commission on STP or ECN/STP accounts, and the MobileTrader app
                alongside MT4 and MT5.
              </p>
            </div>
          </div>
          <p className="mt-7 max-w-[90ch] border-l-[3px] border-[#757c89] bg-[#f8f9fb] px-4 py-3.5 text-sm text-[#4a4f5c]">
            Risk warning: CFDs are complex instruments and come with a high risk of losing money rapidly due to
            leverage. Make sure you understand how they work and whether you can afford the risk. This page contains
            affiliate links, and we may earn a commission at no extra cost to you.
          </p>
        </Section>

        <Section
          id="faq"
          title="FAQ"
          icon="help"
          seo="Quick answers to the most common questions about Exness vs JustMarkets."
        >
          <div className="border-t border-[#e5e7ec]">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group border-b border-[#e5e7ec]">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-4 px-1 py-4 text-[17px] font-semibold after:text-2xl after:font-normal after:text-[#12075a] after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden ${FOCUS}`}
                >
                  {q}
                </summary>
                <p className="max-w-[72ch] px-1 pb-4 text-[#4a4f5c]">{a}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        </Section>
      </main>
    </div>
  );
}