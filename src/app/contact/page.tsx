import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Shield, TrendingUp } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { SiteHeader } from "@/components/SiteHeader";
import { CandleMark } from "@/components/CandleMark";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingConnect } from "@/components/FloatingConnect";
import { instagramHandle, instagramUrl } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Connect | Vaibhav SarKar — FXSarKar",
  description:
    "Connect with Vaibhav SarKar, Founder of FXSarKar. Instagram: itsvaibhav__555. Trading interests: Forex, Gold, Crypto and Market Analysis.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2]">
      <SiteHeader />
      <PageHero
        index="11"
        kicker="Connect With Me"
        title="Let’s"
        highlight="Connect."
        desc="Follow market observations, trading insights and updates from Vaibhav SarKar — Founder of FXSarKar."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal variant="right" className="relative overflow-hidden border border-[#ebbc4f]/20 bg-[#12100d]">
            <div className="relative aspect-[4/4.6]">
              <Image
                src="/images/mentor-portrait.jpg"
                alt="Vaibhav SarKar — Founder, FXSarKar"
                fill
                sizes="(max-width:1024px) 92vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#ebbc4f]">Founder – <span className="normal-case">FXSarKar</span></p>
                <p className="mt-2 font-serif text-3xl text-[#f2f2f2] sm:text-4xl">Vaibhav SarKar</p>
                <p className="mt-1 text-[0.85rem] text-[#b9b3a4]">Independent Forex Trader &amp; Market Analyst</p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="left" delay={120} className="flex flex-col justify-center">
            <p className="section-kicker"><CandleMark /><span>Social Media</span></p>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-[#f2f2f2] sm:text-5xl">
              Reach out on <span className="text-gold-gradient italic">Instagram.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-8 text-[#b9b3a4]">
              For market observations, trading discussions and updates on FXSarKar, connect directly on Instagram.
            </p>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 flex items-center gap-5 border-y border-white/[0.09] py-6 transition-colors hover:border-[#ebbc4f]/35"
            >
              <div className="icon-medallion h-14 w-14 group-hover:border-[#ebbc4f]/60"><InstagramIcon size={24} /></div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9d978a]">Instagram</p>
                <p className="mt-1 font-serif text-2xl text-[#f2f2f2] group-hover:text-[#ebbc4f] sm:text-3xl">
                  @{instagramHandle}
                </p>
              </div>
              <ArrowUpRight size={20} className="text-[#ebbc4f]" />
            </a>

            <div className="mt-9">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#ebbc4f]">Trading Interests</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { icon: TrendingUp, label: "Forex" },
                  { icon: TrendingUp, label: "Gold" },
                  { icon: Layers, label: "Crypto" },
                  { icon: Shield, label: "Market Analysis" },
                ].map((x) => {
                  const Icon = x.icon;
                  return (
                    <span key={x.label} className="chip"><Icon size={12} /> {x.label}</span>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-gold w-full sm:w-auto">
                <InstagramIcon size={15} /> Message on Instagram
              </a>
              <Link href="/course" className="btn-outline w-full sm:w-auto">
                Forex Mastery Program <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#0e0d0c] py-14">
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="max-w-4xl text-[11px] leading-6 text-[#8f8a80]">
            <span className="font-semibold text-[#b9b3a4]">Disclaimer:</span> Nothing shared on this website or via
            social channels constitutes financial or investment advice. Trading Forex, CFDs and cryptocurrencies
            involves substantial financial risk. Always conduct your own research and understand the risks before
            making financial decisions.
          </p>
        </Reveal>
      </section>

      <SiteFooter />
      <FloatingConnect />
    </div>
  );
}
