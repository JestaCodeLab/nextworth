import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Globe2, Lock, ShieldCheck, Tag } from "lucide-react";
import { QrExample } from "@/components/marketing/qr-example";
import { button, container, heading, SiteFooter, SiteHeader } from "@/components/marketing/shared";
import { DEFAULT_OG_IMAGES } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "Access more. Unlock opportunities. Anywhere.";
const description =
  "Nexworth is your verified digital card for discounts from partner merchants in Ghana and the UK.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, images: DEFAULT_OG_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: DEFAULT_OG_IMAGES },
};

const pillars = [
  { icon: ShieldCheck, title: "Verified once", body: "Upload a photo and your ID or student document. Our team reviews it, and you never have to prove yourself at the till again." },
  { icon: Tag, title: "Everyday discounts", body: "Show your QR code or Member ID at partner merchants and they apply their Nexworth discount at checkout." },
  { icon: Globe2, title: "Ghana and the UK", body: "Find partner merchants on a map in both markets, with each one’s discount shown up front." },
  { icon: Lock, title: "Yours alone", body: "Your card carries your photo and Member ID. It’s personal and can’t be transferred to anyone else." },
];

const steps = [
  { title: "Sign up", body: "Name, email, phone and a password. That’s it." },
  { title: "Verify your identity", body: "Add your country and date of birth, a photo, and an ID or student document." },
  { title: "Get reviewed", body: "The Nexworth team checks your details. If something’s missing, you can resubmit." },
  { title: "Pay the annual fee", body: "Pay securely through Paystack. One payment covers a full year." },
  { title: "Start saving", body: "Your Member ID and QR code are issued. Show them at any partner merchant." },
];

// Display prices come from env. They don't change what members are charged: that
// is set in the API (admin settings), so keep the two in step.
const plans = [
  { market: "Ghana", price: process.env.NEXT_PUBLIC_PRICE_GH },
  { market: "United Kingdom", price: process.env.NEXT_PUBLIC_PRICE_UK },
];

const faqs = [
  { q: "What do I need to verify?", a: "Your country, date of birth, a clear photo of yourself, and an ID or student document. The Nexworth team reviews it before your card is issued." },
  { q: "What happens if my application is rejected?", a: "We’ll tell you why, and you can fix the details and resubmit from your dashboard." },
  { q: "How do I use my card?", a: "At a partner merchant, show your QR code or Member ID. The merchant checks your card and applies their discount at checkout." },
  { q: "Can someone else use my card?", a: "No. Your card is personal, carries your photo, and can’t be transferred." },
  { q: "How long is my card valid?", a: "One year from the date it’s issued." },
];

const h2 = cn(heading, "text-3xl font-bold md:text-[44px] md:leading-[1.08]");

export default function HomePage() {
  return (
    <>
      <SiteHeader
        links={[
          { href: "/#how", label: "How it works" },
          { href: "/for-merchants", label: "For merchants" },
          { href: "/#pricing", label: "Pricing" },
          { href: "/#faq", label: "FAQ" },
        ]}
        signInLabel="Sign in"
        action={{ href: "/sign-up", label: "Get your card" }}
      />

      <main>
        <section className="bg-[#F6F7FB]">
          <div className={cn(container, "flex flex-wrap items-center gap-16 py-16 md:py-24")}>
            <div className="flex flex-1 basis-full flex-col items-start gap-7 lg:basis-120">
              <p className="rounded-full bg-[#EAF0FF] px-4 py-1.5 text-sm font-semibold text-[#1238B0]">
                Now live in Ghana and the United Kingdom
              </p>
              <h1 className={cn(heading, "text-4xl font-bold leading-[1.05] md:text-[64px]")}>{title}</h1>
              <p className="max-w-135 text-lg leading-relaxed text-[#4A5368] md:text-xl">
                Nexworth is your verified digital card for discounts from partner merchants. Verify once, then show your
                QR code at checkout.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/sign-up" className={cn(button, "bg-[#1F4FE0] text-white")}>Get your card</Link>
                <Link href="/merchant-signup" className={cn(button, "border border-[#C9CEDC] bg-white")}>
                  Register as a merchant
                </Link>
              </div>
              <p className="text-[15px] text-[#586178]">Verify once, access everywhere. One card, valid for a full year.</p>
            </div>

            <div className="flex flex-1 basis-full justify-center lg:basis-105">
              <div
                role="img"
                aria-label="Example Nexworth digital card with QR code"
                className="flex w-full max-w-110 flex-col gap-6 rounded-3xl bg-[#0E1A44] p-7 text-white shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <Image src="/nexworth_brand_logos/nexworth-logo-white.png" alt="" width={120} height={19} />
                  <span className="rounded-full bg-[#2BD47F] px-3 py-1 text-[13px] font-bold text-[#05341C]">Verified</span>
                </div>
                <div className="flex items-center gap-5">
                  <div className={cn(heading, "flex size-18 shrink-0 items-center justify-center rounded-2xl bg-[#24357A] text-2xl font-semibold")}>AM</div>
                  <div>
                    <p className="text-xl font-semibold">Ama Mensah</p>
                    <p className="text-sm text-[#B9C3E6]">Example member</p>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#B9C3E6]">Validity</p>
                    <p className="text-lg font-semibold">One year</p>
                    <p className="mt-3 text-xs uppercase tracking-widest text-[#B9C3E6]">Market</p>
                    <p className="text-lg font-semibold">Ghana</p>
                  </div>
                  <QrExample />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="why" className={cn(container, "flex flex-col gap-12 py-20 md:py-24")}>
          <div className="flex max-w-170 flex-col gap-3">
            <h2 id="why" className={h2}>One account. Endless opportunities.</h2>
            <p className="text-lg text-[#4A5368]">Prove who you are once and carry a card that partner merchants recognise, in two countries.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex flex-col gap-3 rounded-2xl border border-[#E3E6EF] p-7">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#1F4FE0]">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="leading-relaxed text-[#4A5368]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" aria-labelledby="how-h" className="bg-[#0E1A44] text-white">
          <div className={cn(container, "flex flex-col gap-12 py-20 md:py-24")}>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#9FB4FF]">How it works</p>
              <h2 id="how-h" className={cn(h2, "mt-3 max-w-170")}>From sign-up to savings in five steps</h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step, i) => {
                const last = i === steps.length - 1;
                return (
                  <li key={step.title} className={cn("flex flex-col gap-3 rounded-2xl p-6", last ? "bg-[#FFB547] text-[#0B1533]" : "bg-[#17255C]")}>
                    <span className={cn(heading, "text-4xl font-semibold", !last && "text-[#9FB4FF]")}>0{i + 1}</span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className={cn("text-[15px] leading-relaxed", last ? "text-[#3A2A08]" : "text-[#C9D2F0]")}>{step.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section aria-labelledby="merch-h" className={cn(container, "py-20 md:py-24")}>
          <div className="flex flex-wrap items-center gap-12 rounded-3xl bg-[#EAF0FF] p-8 md:p-14">
            <div className="flex flex-1 basis-full flex-col items-start gap-4 lg:basis-105">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#1238B0]">For businesses</p>
              <h2 id="merch-h" className={h2}>Reach verified members. Grow your business.</h2>
              <p className="text-lg text-[#34405C]">List your business, choose your own discount, and welcome customers whose identity has already been checked.</p>
              <Link href="/for-merchants" className={cn(button, "bg-[#0E1A44] text-white")}>Become a partner merchant</Link>
            </div>
            <ul className="flex flex-1 basis-full flex-col gap-3 lg:basis-90">
              {["Set a percentage or fixed-amount discount", "Appear on the member map in your market", "Check a member’s card and record each discount"].map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 font-medium">
                  <Check aria-hidden className="size-5 shrink-0 text-[#1F4FE0]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" aria-labelledby="price-h" className="bg-[#F6F7FB]">
          <div className={cn(container, "flex flex-col items-center gap-12 py-20 md:py-24")}>
            <div className="max-w-160 text-center">
              <h2 id="price-h" className={h2}>One simple annual fee</h2>
              <p className="mt-3 text-lg text-[#4A5368]">No monthly plans and no tiers. Pay once a year in your market and your card works with every partner merchant there.</p>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-5">
              {plans.map((plan, i) => (
                <div key={plan.market} className={cn("flex max-w-105 flex-1 basis-80 flex-col gap-5 rounded-3xl bg-white p-9", i === 0 ? "border-2 border-[#1F4FE0]" : "border border-[#E3E6EF]")}>
                  <h3 className="text-xl font-semibold">{plan.market}</h3>
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span className={cn(heading, "text-5xl font-bold")}>{plan.price || "Annual fee"}</span>
                    <span className="text-[#586178]">{plan.price ? "/ year" : "shown before you pay"}</span>
                  </p>
                  <ul className="flex flex-col gap-2 text-[#34405C]">
                    {["Verified digital card with QR code", "Partner merchant map and discounts", "Transaction history and support"].map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check aria-hidden className="mt-1 size-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/sign-up" className={cn(button, "mt-auto text-white", i === 0 ? "bg-[#1F4FE0]" : "bg-[#0E1A44]")}>Get your card</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-h" className="mx-auto max-w-220 px-6 py-20 md:py-24">
          <h2 id="faq-h" className={cn(h2, "mb-8")}>Questions, answered</h2>
          <div className="border-t border-[#E3E6EF]">
            {faqs.map((faq, i) => (
              <details key={faq.q} open={i === 0} className="border-b border-[#E3E6EF] py-5">
                <summary className="cursor-pointer text-lg font-semibold">{faq.q}</summary>
                <p className="mt-3 leading-relaxed text-[#4A5368]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={cn(container, "pb-24")}>
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-3xl bg-[#1F4FE0] px-8 py-14 text-white md:px-12">
            <div>
              <h2 className={h2}>Verify once, access everywhere.</h2>
              <p className="mt-3 text-lg text-[#DCE5FF]">Create your account in a couple of minutes.</p>
            </div>
            <Link href="/sign-up" className={cn(button, "bg-white text-[#0E1A44]")}>Get your card</Link>
          </div>
        </section>
      </main>

      <SiteFooter links={[{ href: "/for-merchants", label: "For merchants" }, { href: "/sign-in", label: "Sign in" }]} />
    </>
  );
}
