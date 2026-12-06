import type { Metadata } from "next";
import Link from "next/link";
import { button, container, heading, SiteFooter, SiteHeader } from "@/components/marketing/shared";
import { DEFAULT_OG_IMAGES } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "For Merchants";
const description =
  "Offer a discount you choose to identity-checked Nexworth members in Ghana and the UK. Register your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/for-merchants" },
  openGraph: { title, description, images: DEFAULT_OG_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: DEFAULT_OG_IMAGES },
};

const reasons = [
  { title: "Customers you can trust", body: "Every member’s identity is reviewed by the Nexworth team before their card is issued." },
  { title: "Your discount, your rules", body: "Choose a percentage or a fixed amount, and change it from your merchant account." },
  { title: "On the member map", body: "Members find you by location and category, with your discount shown alongside." },
];

const steps = [
  { title: "Register", body: "Market, category, contact details and your location on the map." },
  { title: "Confirm your contact", body: "Enter the code we send by text or email." },
  { title: "Get approved", body: "Nexworth reviews your listing before it goes live." },
  { title: "Set your discount", body: "A percentage or fixed amount, shown to members on the map." },
  { title: "Serve members", body: "Check their card at checkout, apply the discount and record it." },
];

const h2 = cn(heading, "text-3xl font-bold md:text-[44px] md:leading-[1.08]");

export default function ForMerchantsPage() {
  return (
    <>
      <SiteHeader
        links={[
          { href: "/", label: "For members" },
          { href: "/for-merchants#how", label: "How it works" },
          { href: "/for-merchants#register", label: "Register" },
        ]}
        signInLabel="Merchant sign in"
        action={{ href: "/merchant-signup", label: "Register your business" }}
      />

      <main>
        <section className="bg-[#0E1A44] text-white">
          <div className={cn(container, "flex flex-wrap items-center gap-14 py-16 md:py-24")}>
            <div className="flex flex-1 basis-full flex-col items-start gap-6 lg:basis-130">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#FFB547]">Nexworth for merchants</p>
              <h1 className={cn(heading, "text-4xl font-bold leading-[1.05] md:text-[62px]")}>Reach verified members. Grow your business.</h1>
              <p className="max-w-140 text-lg leading-relaxed text-[#C9D2F0] md:text-xl">Offer a discount you choose to customers whose identity Nexworth has already checked, in Ghana and the UK.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/merchant-signup" className={cn(button, "bg-[#FFB547] text-[#0B1533]")}>Register your business</Link>
                <Link href="/for-merchants#how" className={cn(button, "border border-[#4A5C9E]")}>See how it works</Link>
              </div>
            </div>
            <div role="img" aria-label="Example merchant checkout: member card checked and a 10% discount recorded" className="flex w-full max-w-110 flex-1 basis-full flex-col gap-4 rounded-3xl bg-white p-6 text-[#0B1533] lg:basis-95">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Checkout · Osu Book Hub</span>
                <span className="text-[13px] text-[#586178]">Example</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-[#F6F7FB] p-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#24357A] font-semibold text-white">AM</span>
                <span className="flex-1 font-semibold">Ama Mensah</span>
                <span className="rounded-full bg-[#DDF7E9] px-3 py-1 text-[13px] font-bold text-[#0B6B3A]">Card valid</span>
              </div>
              <dl className="grid grid-cols-[1fr_auto] gap-2.5 text-[15px]">
                <dt className="text-[#586178]">Subtotal</dt>
                <dd>GHS 180.00</dd>
                <dt className="text-[#586178]">Nexworth discount (10%)</dt>
                <dd className="font-semibold text-[#0B6B3A]">− GHS 18.00</dd>
                <dt className="border-t border-[#E3E6EF] pt-2.5 text-lg font-bold">Total</dt>
                <dd className="border-t border-[#E3E6EF] pt-2.5 text-lg font-bold">GHS 162.00</dd>
              </dl>
              <span className="rounded-xl bg-[#1F4FE0] p-3.5 text-center font-semibold text-white">Record discount</span>
            </div>
          </div>
        </section>

        <section className={cn(container, "flex flex-col gap-11 py-20 md:py-24")}>
          <h2 className={h2}>Why partner with Nexworth</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex flex-col gap-3 rounded-2xl border border-[#E3E6EF] p-7">
                <h3 className="text-xl font-semibold">{reason.title}</h3>
                <p className="leading-relaxed text-[#4A5368]">{reason.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="bg-[#F6F7FB]">
          <div className={cn(container, "flex flex-col gap-11 py-20 md:py-24")}>
            <h2 className={h2}>Getting listed</h2>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step, i) => {
                const last = i === steps.length - 1;
                return (
                  <li key={step.title} className={cn("flex flex-col gap-2.5 rounded-2xl border p-6", last ? "border-[#0E1A44] bg-[#0E1A44] text-white" : "border-[#E3E6EF] bg-white")}>
                    <span className={cn(heading, "text-3xl font-semibold", last ? "text-[#FFB547]" : "text-[#1F4FE0]")}>0{i + 1}</span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className={cn("text-[15px] leading-relaxed", last ? "text-[#C9D2F0]" : "text-[#4A5368]")}>{step.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="register" className={cn(container, "flex flex-col items-center gap-5 py-20 text-center md:py-24")}>
          <h2 className={h2}>Register your business</h2>
          <p className="max-w-140 text-lg text-[#4A5368]">It takes a few minutes. We’ll confirm your contact, then review your listing before it goes live.</p>
          <Link href="/merchant-signup" className={cn(button, "bg-[#1F4FE0] text-white")}>Start registration</Link>
          <p className="text-[15px] text-[#586178]">
            Already registered? <Link href="/sign-in" className="text-[#1F4FE0] underline">Sign in to your merchant account</Link>
          </p>
        </section>
      </main>

      <SiteFooter links={[{ href: "/", label: "For members" }, { href: "/sign-in", label: "Sign in" }]} />
    </>
  );
}
