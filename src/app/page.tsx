import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CandlestickChart,
  CheckCircle2,
  Gauge,
  Info,
  Layers,
  Shield,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CandleDivider, CandleMark } from "@/components/CandleMark";
import { SectionHeading } from "@/components/SectionHeading";
import { LiveGoldChart } from "@/components/LiveGoldChart";
import { MarketLogo } from "@/components/MarketLogo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { InstagramIcon } from "@/components/InstagramIcon";
import { Reveal } from "@/components/Reveal";
import {
  expertise,
  instagramHandle,
  instagramUrl,
  journalFields,
  journey,
  otherMarkets,
  riskPrinciples,
  timeframeModel,
} from "@/lib/portfolio-data";

const tickerItems = [
  "XAUUSD · GOLD",
  "SMART MONEY CONCEPTS",
  "1H · 5M · 1M TOP-DOWN",
  "EURUSD · GBPUSD · USDJPY",
  "1 : 3 RISK-TO-REWARD",
  "LIQUIDITY & STRUCTURE",
  "BTCUSDT · NAS100 · US30",
  "CAPITAL PRESERVATION",
];

const marketStudies = [
  {
    tag: "Structure & Liquidity",
    title: "Market Structure & Liquidity Sweeps",
    image: "/images/gen-portfolio-structure.jpg",
    icon: CandlestickChart,
    note: "Higher-timeframe bias, equal highs/lows and Break of Structure mapped before every session.",
  },
  {
    tag: "Execution · 1:3 R:R",
    title: "Order Block & Precision Entry",
    image: "/images/gen-portfolio-execution.jpg",
    icon: Layers,
    note: "Predefined entry, stop-loss invalidation and 1:3 risk-to-reward target planned in advance.",
  },
  {
    tag: "Post-Trade Review",
    title: "Structured Journal & Process",
    image: "/images/gen-portfolio-journal.jpg",
    icon: ShieldCheck,
    note: "Every trade — win or loss — is documented and reviewed for execution discipline.",
  },
];

export const metadata: Metadata = {
  title: "Vaibhav SarKar | FXSarKar — Independent Forex Trader & Market Analyst",
  description:
    "Official portfolio of Vaibhav SarKar, Founder of FXSarKar. Live XAUUSD Gold chart, Smart Money Concepts, 1H/5M/1M trading strategy, trade journal and mentorship.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f2ea]">
      <SiteHeader />

      <main>

      {/* 1. HERO */}
      <section id="hero" className="relative overflow-hidden bg-[#070707] pt-[76px]">
        {/* Seamless right-aligned editorial trader backdrop (zero distortion, zero face overlap) */}
        <div className="pointer-events-none absolute inset-0 lg:left-[34%]">
          <Image
            src="/images/hero-trader-bg.jpg"
            alt="Vaibhav SarKar analysing live candlestick charts"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover object-center opacity-35 lg:opacity-90"
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #070707 0%, rgba(7,7,7,0.88) 18%, rgba(7,7,7,0.25) 42%, transparent 68%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/85 to-[#070707]/40 lg:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707]/45" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-7xl items-center px-5 pb-12 pt-10 sm:px-8 lg:py-14">
          <div className="max-w-xl">
            <p className="section-kicker fade-up"><CandleMark /><span>Vaibhav SarKar · Founder of <span className="normal-case">FXSarKar</span></span></p>
            <h1 className="fade-up delay-1 mt-5 font-serif text-[2.5rem] leading-[1.04] tracking-[-0.02em] sm:text-5xl lg:text-[3.75rem] xl:text-[4.1rem]">
              Master The Market.
              <br />
              <span className="text-gold-gradient italic">Control The Risk.</span>
              <br />
              Build Consistency.
            </h1>
            <p className="fade-up delay-2 mt-5 max-w-md text-[0.95rem] leading-7 text-[#e2dbcb]">
              Independent Forex trader &amp; market analyst focused on <span className="text-[#f5f2ea] font-medium">Gold (XAUUSD)</span>,
              Smart Money Concepts, price action and disciplined risk management.
            </p>

            <div className="fade-up delay-3 mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#live-chart" className="btn-gold w-full sm:w-auto">
                Live Gold Chart <ArrowRight size={15} />
              </a>
              <a href="#strategy" className="btn-outline w-full sm:w-auto">
                Trading Strategy <ArrowRight size={15} />
              </a>
            </div>

            <div className="fade-up delay-4 mt-8 grid max-w-md grid-cols-3 gap-5 border-t border-[#ebbc4f]/20 pt-6">
              {[
                { k: "Primary Market", v: "Gold · XAUUSD" },
                { k: "Methodology", v: "SMC & Price Action" },
                { k: "Objective", v: "1 : 3 Risk-Reward" },
              ].map((x) => (
                <div key={x.k}>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#ebbc4f]/85">{x.k}</p>
                  <p className="mt-1.5 text-[0.82rem] font-medium text-[#f5f2ea] sm:text-[0.9rem]">{x.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TICKER BAR */}
      <div className="marquee overflow-hidden border-y border-[#ebbc4f]/25 bg-[#15120d] py-3">
        <div className="marquee-track flex w-max items-center gap-10">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ebbc4f]/90">
              <span className="h-1 w-1 rounded-full bg-[#ebbc4f]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2. LIVE GOLD MARKET CHART */}
      <section id="live-chart" className="section-band-elevated relative border-b border-white/[0.08] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Live Market"
              title="Live Gold"
              highlight="Chart."
              desc="Tracking XAUUSD in real time through market structure, liquidity and key zones."
            />
            <div className="flex flex-wrap gap-2">
              <span className="chip"><TrendingUp size={12} /> XAUUSD · Primary</span>
              <span className="chip"><BarChart3 size={12} /> 1H / 5M / 1M</span>
            </div>
          </Reveal>

          <Reveal delay={90} variant="scale" className="mt-8 rounded-sm border border-[#ebbc4f]/25 bg-[#0a0908] p-1.5 shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
            <LiveGoldChart height={460} />
          </Reveal>
        </div>
      </section>

      {/* 3. ABOUT ME + TRADING JOURNEY */}
      <section id="about" className="section-band-dark relative overflow-hidden py-20 sm:py-28">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal variant="right" className="mx-auto w-full max-w-[23.5rem] self-center">
              <div className="luxury-card-gold relative p-3">
                <div className="relative aspect-[1102/1427] overflow-hidden border border-[#ebbc4f]/30 bg-[#120f0b]">
                  <Image
                    src="/images/vaibhav-mentor.jpg"
                    alt="Vaibhav SarKar — Founder of FXSarKar"
                    fill
                    sizes="(max-width:1024px) 92vw, 360px"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/55 via-transparent to-transparent" />
                </div>
                <div className="px-3 pb-2 pt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">Founder · <span className="normal-case">FXSarKar</span></p>
                  <p className="mt-1 font-serif text-2xl text-[#f5f2ea]">Vaibhav SarKar</p>
                  <p className="mt-1 text-[0.82rem] text-[#b9b3a4]">Independent Forex Trader &amp; Market Analyst</p>
                </div>
              </div>
            </Reveal>

            <Reveal variant="left" delay={100}>
              <SectionHeading kicker="About Me" title="Independent trader, analyst" highlight="and learner." />
              <div className="mt-7 space-y-5 text-[0.96rem] leading-8 text-[#dad3c3]">
                <p>
                  I am Vaibhav SarKar, an independent trader passionate about financial markets, technical analysis,
                  price action and institutional trading concepts.
                </p>
                <p>
                  My interest in financial markets has led me to explore different trading methodologies, including Smart
                  Money Concepts, ICT concepts, price action and market structure analysis.
                </p>
                <p>
                  I focus primarily on <span className="font-medium text-[#ebbc4f]">Gold (XAUUSD)</span> and Forex markets. My
                  objective is to develop a structured trading approach that prioritizes capital preservation and
                  consistent execution over emotional decision-making.
                </p>
                <p>
                  My trading philosophy revolves around patience, precision, consistency and continuous improvement.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: TrendingUp, k: "Primary Focus", v: "Gold & Forex" },
                  { icon: Target, k: "Method", v: "SMC · Fundamental" },
                  { icon: Shield, k: "Priority", v: "Capital Preservation" },
                ].map((x, idx) => {
                  const Icon = x.icon;
                  return (
                    <Reveal key={x.k} delay={160 + idx * 110} className="luxury-card p-5">
                      <div className="icon-medallion h-9 w-9"><Icon size={16} /></div>
                      <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-[#ebbc4f]/80">{x.k}</p>
                      <p className="mt-1 text-[0.88rem] font-medium text-[#f5f2ea]">{x.v}</p>
                    </Reveal>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* TRADING JOURNEY */}
          <div className="mt-20 pt-4 sm:mt-24">
            <CandleDivider className="mb-16" />
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <SectionHeading
                  kicker="Trading Journey"
                  title="Learning. Practising."
                  highlight="Improving."
                  desc="Every trading experience provides an opportunity to learn. I believe long-term development matters more than short-term excitement."
                />
                <div className="mt-8 border-l-2 border-[#ebbc4f] bg-[#14110c]/70 py-4 pl-5 pr-4">
                  <p className="font-serif text-xl italic leading-8 text-[#f5f2ea]">
                    “Long-term development matters more than short-term excitement.”
                  </p>
                </div>
              </Reveal>
              <div className="space-y-3">
                {journey.map((j, i) => (
                  <Reveal key={j} delay={i * 90} className="luxury-card flex items-center gap-5 px-6 py-4">
                    <span className="font-serif text-2xl text-[#ebbc4f]">0{i + 1}</span>
                    <p className="text-[0.94rem] leading-7 text-[#e5dfd0]">{j}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRADING EXPERTISE (COMPACT 3-PILLAR GRID) */}
      <section id="expertise" className="section-band-elevated relative border-y border-[#ebbc4f]/15 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Analytical Toolkit"
              title="Core Trading"
              highlight="Expertise."
              desc="Three interconnected pillars guiding every chart breakdown and execution decision."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {expertise.map((group, gi) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.group} delay={gi * 120} className="luxury-card flex flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-[#ebbc4f]">0{gi + 1}</span>
                    <div className="icon-medallion h-11 w-11"><Icon size={18} /></div>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#f5f2ea]">{group.group}</h3>
                  <div className="mt-5 h-px bg-[#ebbc4f]/20" />
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-start gap-2.5 text-[0.86rem] leading-6 text-[#d6cfbf]">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-[#ebbc4f]" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120} className="mt-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebbc4f]">
                Instruments &amp; Markets Traded
              </p>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#9d978a]">Primary + Watchlist</span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="luxury-card-gold flex items-center gap-3.5 px-4 py-3.5 sm:col-span-2 lg:col-span-1">
                <MarketLogo symbol="XAUUSD" size={34} />
                <div className="min-w-0 flex-1">
                  <p className="text-[0.92rem] font-semibold text-[#f5f2ea]">XAUUSD</p>
                  <p className="truncate text-[11px] text-[#ebbc4f]">Gold · Primary</p>
                </div>
              </div>

              {otherMarkets.map((m) => (
                <div key={m.symbol} className="luxury-card flex items-center gap-3.5 px-4 py-3.5">
                  <MarketLogo symbol={m.symbol} size={32} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[0.9rem] font-semibold text-[#f5f2ea]">{m.symbol}</p>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#ebbc4f]/85">
                        {m.type}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-[#9d978a]">{m.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. STRATEGY (1H / 5M / 1M + 1:3 RISK) */}
      <section id="strategy" className="section-band-dark relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0 chart-grid opacity-15" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Trading Strategy"
              title="Top-Down"
              highlight="1H · 5M · 1M."
              desc="Higher-timeframe direction flows into lower-timeframe precision — backed by strict 1:3 risk-to-reward."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {timeframeModel.map((t, i) => {
              const Icon = t.icon;
              return (
                <Reveal
                  key={t.tf}
                  delay={i * 120}
                  className={`p-7 ${i === 2 ? "luxury-card-gold" : "luxury-card"}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-5xl leading-none text-gold-gradient">{t.tf}</span>
                    <div className="icon-medallion h-11 w-11"><Icon size={18} /></div>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-[#f5f2ea]">{t.title}</h3>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[0.85rem] leading-6 text-[#d6cfbf]">
                        <CheckCircle2 size={14} className="mt-1 shrink-0 text-[#ebbc4f]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>

          {/* RISK BAR */}
          <Reveal delay={120} className="luxury-card-gold mt-8 grid items-center gap-8 p-7 sm:p-9 lg:grid-cols-[0.4fr_0.6fr]">
            <div className="border-b border-[#ebbc4f]/20 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <div className="flex items-center gap-2.5">
                <Gauge size={18} className="text-[#ebbc4f]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebbc4f]">Risk Objective</span>
              </div>
              <p className="mt-3 font-serif text-5xl text-gold-gradient">1 : 3</p>
              <p className="mt-2 text-[0.83rem] leading-6 text-[#cfc8b9]">
                Capital preservation first. Every setup has predefined risk before entry.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {riskPrinciples.map((r) => (
                <div key={r} className="flex items-center gap-3 text-[0.86rem] text-[#f0ece2]">
                  <Shield size={15} className="shrink-0 text-[#ebbc4f]" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PORTFOLIO & MARKET STUDIES */}
      <section id="portfolio" className="section-band-elevated relative border-y border-[#ebbc4f]/15 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              kicker="Analysis & Chart Studies"
              title="Structure. Execution."
              highlight="Review."
              desc="Educational chart studies documenting market behaviour and risk process — zero simulated results."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {marketStudies.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 120} className="luxury-card group overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width:1024px) 92vw, 30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0a] via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#ebbc4f]/40 bg-[#0a0a0a]/80 px-3 py-1.5 backdrop-blur-md">
                      <Icon size={13} className="text-[#ebbc4f]" />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f]">{s.tag}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#f5f2ea]">{s.title}</h3>
                    <p className="mt-2 text-[0.84rem] leading-6 text-[#b9b3a4]">{s.note}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TRADE JOURNAL */}
      <section id="journal" className="section-band-dark relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal variant="right">
              <SectionHeading
                kicker="Trade Journal"
                title="Every Trade Has"
                highlight="a Lesson."
                desc="Nine structured fields reviewed after every trade so improvement is measured by process."
              />
              <div className="luxury-card-gold mt-7 flex items-start gap-3.5 p-5">
                <Info size={18} className="mt-0.5 shrink-0 text-[#ebbc4f]" />
                <p className="text-[0.82rem] leading-6 text-[#cfc8b9]">
                  Private records are never inflated into public claims — only the structured review framework is shared.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3">
              {journalFields.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.label} delay={i * 70} className="luxury-card p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg text-[#ebbc4f]">0{i + 1}</span>
                      <Icon size={15} className="text-[#ebbc4f]/80" />
                    </div>
                    <p className="mt-3 text-[0.86rem] font-medium text-[#f5f2ea]">{f.label}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONNECT WITH ME */}
      <section id="contact" className="section-band-elevated relative overflow-hidden border-t border-[#ebbc4f]/15 py-20 sm:py-24">
        <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal variant="right" className="space-y-5">
            <div className="luxury-card-gold relative overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/gen-connect-visual.jpg"
                  alt="FXSarKar — Gold trading charts on mobile and desk"
                  fill
                  sizes="(max-width:1024px) 92vw, 38vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#ebbc4f]"><span className="normal-case">FXSarKar</span> · Vaibhav SarKar</p>
                  <p className="mt-1.5 font-serif text-2xl text-[#f5f2ea]">Trade with precision, win with patience.</p>
                </div>
              </div>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-card group flex items-center gap-4 p-5"
            >
              <div className="icon-medallion h-12 w-12 group-hover:border-[#ebbc4f]"><InstagramIcon size={20} /></div>
              <div className="min-w-0 flex-1">
                <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#ebbc4f]">Instagram</p>
                <p className="mt-0.5 font-serif text-xl text-[#f5f2ea] group-hover:text-[#ebbc4f] sm:text-2xl">
                  @{instagramHandle}
                </p>
              </div>
              <ArrowUpRight size={18} className="text-[#ebbc4f]" />
            </a>

            <div className="flex flex-wrap gap-2">
              {[
                { icon: TrendingUp, label: "Forex" },
                { icon: Target, label: "Gold · XAUUSD" },
                { icon: Layers, label: "Crypto" },
                { icon: Shield, label: "Market Analysis" },
              ].map((x) => {
                const Icon = x.icon;
                return (
                  <span key={x.label} className="chip"><Icon size={12} /> {x.label}</span>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <p className="section-kicker"><CandleMark /><span>Connect</span></p>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#f5f2ea] sm:text-5xl">
              Send a Quick <span className="text-gold-gradient italic">Enquiry.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[0.94rem] leading-7 text-[#c2bba9]">
              Have a question about XAUUSD analysis or the Forex Mastery Program? Reach out below or message directly on Instagram.
            </p>

            <div className="mt-7">
              <EnquiryForm />
            </div>

            <div className="mt-5 flex justify-end">
              <Link href="/course" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ebbc4f] transition-colors hover:text-[#f6de8a]">
                Explore Forex Mastery Program <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      </main>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
