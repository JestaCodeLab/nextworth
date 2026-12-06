import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const heading = "font-heading tracking-tight";
export const container = "mx-auto w-full max-w-[1200px] px-6";
export const button = "inline-block rounded-xl px-6 py-4 text-center font-semibold transition-opacity hover:opacity-90";

export function SiteHeader({
  links,
  signInLabel,
  action,
}: {
  links: { href: string; label: string }[];
  signInLabel: string;
  action: { href: string; label: string };
}) {
  return (
    <header className="border-b border-[#E3E6EF]">
      <nav aria-label="Main" className={cn(container, "flex flex-wrap items-center justify-between gap-4 py-4")}>
        <Link href="/">
          <Image src="/nexworth_brand_logos/nexworth-logo-blue.png" alt="Nexworth home" width={150} height={24} priority />
        </Link>
        <div className="order-last flex w-full flex-wrap gap-x-7 gap-y-2 text-[15px] font-medium md:order-none md:w-auto">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 hover:text-[#1F4FE0]">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[15px]">
          <Link href="/sign-in" className="px-3 py-3 font-semibold hover:text-[#1F4FE0]">
            {signInLabel}
          </Link>
          <Link href={action.href} className={cn(button, "bg-[#1F4FE0] px-5 py-3 text-white")}>
            {action.label}
          </Link>
        </div>
      </nav>
    </header>
  );
}

// Terms, Privacy and Help links belong here once those pages exist.
export function SiteFooter({ links }: { links: { href: string; label: string }[] }) {
  return (
    <footer className="border-t border-[#E3E6EF]">
      <div className={cn(container, "flex flex-wrap items-center justify-between gap-6 py-10 text-[15px] text-[#586178]")}>
        <span>© {new Date().getFullYear()} Nexworth · Ghana &amp; United Kingdom</span>
        <div className="flex flex-wrap gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#1F4FE0]">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
