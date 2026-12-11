import { useState } from "react";
import { Link } from "react-router-dom";
import FBSHero from "./FBSHero";

/* ── Data ─────────────────────────────────────────────────────────────────── */
const broker = {
  name: "FBS",
  logo: "/fbs.png",
  score: "9.1",
  founded: "2009",
  headquarters: "Belize",
  regulation: ["FSC", "CySEC", "FSCA", "ASIC"],
  affiliateLink: "https://fbs.partners?ibl=876040&ibp=35444511",
};

const minDepositBreakdown = [
  { account: "Cent Account",        usd: "$1",     ngnApprox: "~₦1,600",   notes: "Best for beginners testing live markets in cents" },
  { account: "Crypto Account",      usd: "$1",     ngnApprox: "~₦1,600",   notes: "Entry-level crypto CFD trading" },
  { account: "Micro Account",       usd: "$5",     ngnApprox: "~₦8,000",   notes: "Popular entry tier with up to 1:3000 leverage" },
  { account: "Standard Account",    usd: "$10",   ngnApprox: "~₦16,000", notes: "Floating spreads from 0.5 pips, zero commission" },
  { account: "Zero Spread Account", usd: "$500",   ngnApprox: "~₦800,000", notes: "0.0 pip fixed spread + $20/lot commission" },
  { account: "ECN Account",         usd: "$1,000", ngnApprox: "~₦1.6M",    notes: "Direct market execution with $6/lot commission" },
];

const pros = [
  "Ultra-low minimum deposit starting at $1 (Cent) and $5 (Micro)",
  "Instant NGN deposits via Nigerian banks, Opay, and PalmPay",
  "Flexible leverage up to 1:3000 for small-balance accounts",
  "100% deposit bonus available for new Nigerian traders",
  "Full support for MT4, MT5, and the FBS mobile trading app",
  "Fast market execution with no re-quotes",
  "24/7 multilingual customer support and swap-free Islamic accounts",
  "Dedicated copy trading app (FBS CopyTrade)",
];

const cons = [
  "Belize FSC regulation (which covers Nigerian clients) is offshore Tier-3",
  "$1/month inactivity fee after 90 days of no trading",
  "Smaller selection of stock CFDs compared to multi-asset brokers",
  "Withdrawals to Nigerian bank accounts can take 2–3 business days",
];

const fees = [
  { label: "EUR/USD Spread",  value: "0.0 pips",  note: "ECN & Zero Spread",  warn: false },
  { label: "EUR/USD Spread",  value: "0.5 pips",  note: "Standard account",   warn: false },
  { label: "EUR/USD Spread",  value: "3.0 pips",  note: "Cent & Micro",       warn: false },
  { label: "Commission",      value: "$6.00/lot", note: "ECN account",        warn: false },
  { label: "Commission",      value: "None",      note: "Standard, Micro, Cent", warn: false },
  { label: "Deposit Fee",     value: "Free",      note: "All NGN & crypto methods", warn: false },
  { label: "Withdrawal Fee",  value: "Free",      note: "Broker fee (provider fees may apply)", warn: false },
];

const accounts = [
  {
    name: "Cent",
    minDeposit: "$1",
    spread: "From 3.0 pips",
    commission: "None",
    leverage: "Up to 1:1000",
    bestFor: "Absolute beginners trading with micro amounts",
  },
  {
    name: "Micro",
    minDeposit: "$5",
    spread: "From 3.0 pips",
    commission: "None",
    leverage: "Up to 1:3000",
    bestFor: "New traders wanting ultra-high leverage",
  },
  {
    name: "Standard",
    minDeposit: "$10",
    spread: "From 0.5 pips",
    commission: "None",
    leverage: "Up to 1:3000",
    bestFor: "Regular retail traders",
  },
  {
    name: "Zero Spread",
    minDeposit: "$500",
    spread: "From 0.0 pips",
    commission: "$20/lot",
    leverage: "Up to 1:3000",
    bestFor: "Scalpers who need ultra-tight spreads",
  },
  {
    name: "ECN",
    minDeposit: "$1,000",
    spread: "From 0.0 pips",
    commission: "$6.00/lot",
    leverage: "Up to 1:500",
    bestFor: "Professional & high-volume traders",
  },
  {
    name: "Crypto",
    minDeposit: "$1",
    spread: "Market spread",
    commission: "None",
    leverage: "Up to 1:5",
    bestFor: "Traders focused on cryptocurrency CFDs",
  },
];

const depositMethods = [
  { method: "Nigerian Bank Transfer", deposit: "Instant",  withdrawal: "2–3 days", fee: "Free" },
  { method: "Opay / PalmPay",         deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
  { method: "Bitcoin (BTC)",          deposit: "~10 min",  withdrawal: "~10 min",  fee: "Free" },
  { method: "USDT (TRC20)",           deposit: "~1 min",   withdrawal: "~1 min",   fee: "Free" },
  { method: "Visa / Mastercard",      deposit: "Instant",  withdrawal: "1–5 days", fee: "Free" },
  { method: "Skrill",                 deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
  { method: "Neteller",               deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
  { method: "Perfect Money",          deposit: "Instant",  withdrawal: "Instant",  fee: "Free" },
];

const regulators = [
  { body: "CySEC", country: "Cyprus",       flag: "🇨🇾", license: "331/17",   tier: "Tier 1" },
  { body: "ASIC",  country: "Australia",    flag: "🇦🇺", license: "426359",   tier: "Tier 1" },
  { body: "FSCA",  country: "South Africa", flag: "🇿🇦", license: "50885",    tier: "Tier 2" },
  { body: "FSC",   country: "Belize",       flag: "🇧🇿", license: "000102/6", tier: "Tier 3" },
];

const faqs = [
  {
    question: "What is the minimum deposit for FBS in Nigeria?",
    answer:
      "The minimum deposit on FBS in Nigeria starts at $1 (approximately ₦1,600) for the Cent and Crypto accounts, and $5 (approximately ₦8,000) for the Micro account. You can fund your account instantly in Naira using Nigerian bank transfers, Opay, PalmPay, or USDT.",
  },
  {
    question: "What is the FBS Standard account minimum deposit?",
    answer:
      "The FBS Standard account requires a minimum deposit of $10 (around ₦16,000 depending on the current exchange rate). It offers commission-free trading with floating spreads starting from 0.5 pips and leverage up to 1:3000.",
  },
  {
    question: "Does FBS accept Nigerian Naira (NGN) deposits and withdrawals?",
    answer:
      "Yes. Nigerian traders can deposit and withdraw in Naira via local bank transfers as well as mobile wallets like Opay and PalmPay with zero broker deposit fees. Mobile wallet withdrawals are typically instant, while bank transfers take 2–3 business days.",
  },
  {
    question: "Is FBS a regulated and safe broker for Nigerian traders?",
    answer:
      "Yes. FBS Markets Inc. is regulated by the Financial Services Commission (FSC) in Belize (license 000102/6), while its sister entities hold Tier-1 licenses from CySEC (Cyprus) and ASIC (Australia) plus FSCA (South Africa). All retail accounts include negative balance protection and segregated client funds.",
  },
];

const tierColor = {
  "Tier 1": "text-green-400 bg-green-500/[0.08] border-green-500/20",
  "Tier 2": "text-amber-400 bg-amber-500/[0.08] border-amber-500/20",
  "Tier 3": "text-zinc-400 bg-zinc-500/[0.08] border-zinc-500/20",
};

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function SectionTitle({ id, children }) {
  return (
    <div id={id} className="mb-6 scroll-mt-20">
      <h2 className="font-playfair text-xl font-semibold text-zinc-50 mb-2">{children}</h2>
      <div className="w-8 h-0.5 bg-green-500 rounded-full" />
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────────── */
export default function FBS() {
  const [openFaq, setOpenFaq] = useState(0);

  // FAQPage JSON-LD Schema for rich search snippets & question queries
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <main className="bg-[#080c0e] text-zinc-300 min-h-screen font-dm">
      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <FBSHero broker={broker} />

      <article className="max-w-4xl mx-auto px-[5vw] py-12 flex flex-col gap-14">
        {/* ── Quick Jump Navigation (Improves UX & Sitelink Anchor Indexing) ── */}
        <nav
          aria-label="Page sections"
          className="flex flex-wrap gap-2 text-xs text-zinc-400 border-b border-white/6 pb-6"
        >
          {[
            { href: "#minimum-deposit", label: "Minimum Deposit (NGN & USD)" },
            { href: "#pros-cons",       label: "Pros & Cons" },
            { href: "#fees-spreads",    label: "Fees & Spreads" },
            { href: "#account-types",   label: "Account Types" },
            { href: "#deposits",        label: "NGN Deposits & Withdrawals" },
            { href: "#regulation",      label: "Regulation" },
            { href: "#faq",             label: "FAQs" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full bg-white/3 border border-white/8 hover:border-green-500/30 hover:text-zinc-200 transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── FBS Minimum Deposit in Nigeria (Targets #1 GSC Query Cluster) ── */}
        <section>
          <SectionTitle id="minimum-deposit">
            FBS Minimum Deposit in Nigeria (2026)
          </SectionTitle>
          <p className="text-sm text-zinc-400 leading-relaxed mb-5">
            The <strong className="text-zinc-200">FBS minimum deposit in Nigeria</strong> depends on the trading account you choose, starting from <strong className="text-green-400">$1 (~₦1,600)</strong> on Cent and Crypto accounts, <strong className="text-green-400">$5 (~₦8,000)</strong> on Micro, and <strong className="text-green-400">$10</strong> on the Standard account.
          </p>
          <div className="rounded-xl border border-white/6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/6 bg-white/2">
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">
                    Account Type
                  </th>
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">
                    Min. Deposit (USD)
                  </th>
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">
                    Est. NGN Equivalent
                  </th>
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">
                    Key Highlight
                  </th>
                </tr>
              </thead>
              <tbody>
                {minDepositBreakdown.map((row, i) => (
                  <tr
                    key={row.account}
                    className={`border-b border-white/4 ${i % 2 === 0 ? "bg-transparent" : "bg-white/1.5"}`}
                  >
                    <td className="px-5 py-3.5 text-zinc-200 font-medium">{row.account}</td>
                    <td className="px-5 py-3.5 text-green-400 font-semibold">{row.usd}</td>
                    <td className="px-5 py-3.5 text-zinc-300 text-xs">{row.ngnApprox}</td>
                    <td className="px-5 py-3.5 text-zinc-400 text-xs">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Pros & Cons ── */}
        <section>
          <SectionTitle id="pros-cons">FBS Nigeria Pros &amp; Cons</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-green-500/[0.14] bg-green-500/3 p-5">
              <p className="text-xs font-semibold text-green-400 uppercase tracking-widest mb-4">Pros</p>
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
              <p className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-4">Cons</p>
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

        {/* ── Fees & Spreads ── */}
        <section>
          <SectionTitle id="fees-spreads">FBS Fees &amp; Spreads</SectionTitle>
          <div className="rounded-xl border border-white/6 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/6 bg-white/2">
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">Fee type</th>
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">Amount</th>
                  <th className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">Note</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f, i) => (
                  <tr key={i} className={`border-b border-white/4 ${i % 2 === 0 ? "bg-transparent" : "bg-white/1.5"}`}>
                    <td className="px-5 py-3.5 text-zinc-300">{f.label}</td>
                    <td className={`px-5 py-3.5 font-semibold ${f.warn ? "text-red-400" : "text-green-400"}`}>
                      {f.value}
                    </td>
                    <td className="px-5 py-3.5 text-zinc-400 text-xs">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Account Types ── */}
        <section>
          <SectionTitle id="account-types">FBS Account Types Compared</SectionTitle>
          <div className="flex flex-col gap-3">
            {accounts.map((acc) => (
              <div
                key={acc.name}
                className="rounded-xl border border-white/6 bg-white/2 hover:border-green-500/20 transition-all duration-200 p-5"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      FBS {acc.name} Account
                    </h3>
                    <p className="text-[0.72rem] text-zinc-400 mt-0.5">{acc.bestFor}</p>
                  </div>
                  <span className="text-[0.62rem] font-semibold px-2.5 py-0.5 rounded-full border text-green-400 bg-green-500/8 border-green-500/20">
                    Min. {acc.minDeposit}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Spread",     value: acc.spread     },
                    { label: "Commission", value: acc.commission },
                    { label: "Leverage",   value: acc.leverage   },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <span className="text-[0.62rem] text-zinc-500 uppercase tracking-widest">
                        {item.label}
                      </span>
                      <span className="text-xs font-medium text-zinc-200">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Deposits & Withdrawals ── */}
        <section>
          <SectionTitle id="deposits">NGN Deposits &amp; Withdrawals</SectionTitle>
          <div className="rounded-xl border border-white/6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/6 bg-white/2">
                  {["Method", "Deposit time", "Withdrawal time", "Fee"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-[0.7rem] text-zinc-500 uppercase tracking-widest font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {depositMethods.map((d) => (
                  <tr key={d.method} className="border-b border-white/4 odd:bg-transparent even:bg-white/1.5">
                    <td className="px-5 py-3.5 text-zinc-300 font-medium">{d.method}</td>
                    <td className="px-5 py-3.5 text-green-400 text-xs font-medium">{d.deposit}</td>
                    <td className="px-5 py-3.5 text-green-400 text-xs font-medium">{d.withdrawal}</td>
                    <td className="px-5 py-3.5 text-zinc-400 text-xs">{d.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[0.72rem] text-zinc-400 mt-3">
            ✓ Nigerian bank transfers and mobile wallets (Opay, PalmPay) are fully supported with zero FBS deposit fees.
          </p>
        </section>

        {/* ── Regulation & Safety ── */}
        <section>
          <SectionTitle id="regulation">FBS Regulation &amp; Safety</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {regulators.map((r) => (
              <div
                key={r.body}
                className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl border border-white/6 bg-white/2"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">{r.flag}</span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{r.body}</p>
                    <p className="text-[0.68rem] text-zinc-400">{r.country} · #{r.license}</p>
                  </div>
                </div>
                <span className={`text-[0.62rem] font-semibold px-2.5 py-0.5 rounded-full border ${tierColor[r.tier]}`}>
                  {r.tier}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-green-500/[0.14] bg-green-500/3 p-5 text-sm text-zinc-300 leading-relaxed">
            FBS holds Tier-1 licenses from CySEC (Cyprus) and ASIC (Australia), alongside FSCA (South Africa) and the Financial Services Commission (FSC) in Belize (which onboards Nigerian clients). All client funds are kept in segregated bank accounts separate from company operating funds, and negative balance protection applies across all retail accounts.
          </div>
        </section>

        {/* ── Frequently Asked Questions (Targets Long-Tail Question Queries) ── */}
        <section>
          <SectionTitle id="faq">FBS Nigeria Frequently Asked Questions</SectionTitle>
          <div className="flex flex-col gap-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-white/6 bg-white/2 overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-zinc-100 hover:text-green-400 transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <span className="text-green-400 text-base shrink-0" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  {/* Answer remains in DOM even when collapsed so crawlers always index full text */}
                  <div className={isOpen ? "px-5 pb-4 text-sm text-zinc-400 leading-relaxed" : "hidden"}>
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Bottom CTA & Internal Link Cluster ── */}
        <div className="flex flex-col items-center gap-4 py-10 border-t border-white/6 text-center">
          <p className="text-zinc-400 text-sm max-w-md">
            Ready to trade with FBS Nigeria? Open an account from $1 (Cent) or $5 (Micro) with instant NGN bank or Opay deposits.
          </p>
{/* ── Sticky CTA ── */}
<div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0d1117]/95 backdrop-blur px-[5vw] pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
  <a
    href={broker.affiliateLink}
    target="_blank"
    rel="noopener noreferrer sponsored"
    className="mx-auto flex w-full max-w-md items-center justify-center px-6 py-3 bg-linear-to-br from-green-600 to-green-700 text-white text-sm font-semibold rounded-lg no-underline hover:shadow-[0_8px_24px_rgba(22,163,74,0.4)] active:scale-[0.98] transition-all duration-200"
  >
    Open FBS Account
  </a>
</div>
          <Link
            to="/brokers"
            className="text-xs text-green-400 hover:text-green-300 underline mt-1"
          >
            ← Compare All Low Minimum Deposit Forex Brokers in Nigeria
          </Link>
          <p className="text-[0.65rem] text-zinc-500 max-w-lg">
            Affiliate disclosure: We may earn a commission if you open an account via our link at no extra cost to you. This does not affect our editorial ratings.
          </p>
        </div>
      </article>
    </main>
  );
}