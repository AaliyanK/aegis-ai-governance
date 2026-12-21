import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-[#4DBAF6] px-4 py-2 text-center text-white">
      <p className="font-heading text-xs font-semibold tracking-wide">FALL SALE</p>
      <p className="text-[11px]">Shop now and get up to 40% off</p>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-[#121212]/10 bg-white">
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-3 items-center px-5">
        <button aria-label="Menu" className="justify-self-start">
          <Menu className="size-5" />
        </button>
        <Link href="/petz" className="justify-self-center font-heading text-xl font-semibold tracking-tight text-[#121212]">
          Healthy<span className="text-[#4DBAF6]">Petz</span>
        </Link>
        <Link href="/petz/liquid-collagen" aria-label="Cart" className="justify-self-end">
          <ShoppingBag className="size-5" />
        </Link>
      </div>
    </header>
  );
}

export function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="font-heading text-2xl font-medium md:text-3xl">{title}</h2>
      <div className="mx-auto mt-3 h-0.5 w-10 bg-[#4DBAF6]" />
      {sub && <p className="mx-auto mt-3 max-w-xl text-sm text-[#121212]/60">{sub}</p>}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#121212]/10 bg-[#F6F9FC]">
      <div className="mx-auto max-w-6xl px-5 py-10 text-xs leading-relaxed text-[#121212]/60">
        <p className="mb-3 font-heading text-base font-semibold text-[#121212]">
          Healthy<span className="text-[#4DBAF6]">Petz</span>
        </p>
        <p>
          Demo storefront built as a design example, not affiliated with any real brand. Supplements
          are not a substitute for veterinary care. Speak to your vet before changing your
          pet&apos;s diet or medication.
        </p>
      </div>
    </footer>
  );
}
