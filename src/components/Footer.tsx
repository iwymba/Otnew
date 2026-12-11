import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { AppStoreButtons } from "./AppStoreButtons";
import { brand } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Integrations", href: "/integrations" },
      { label: "Mobile App", href: "/mobile-app" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Independent hotels", href: "/features" },
      { label: "Hotel groups", href: "/pricing" },
      { label: "Custom & white-label", href: "/pricing#custom" },
      { label: "Vacation rentals", href: "/integrations" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact sales", href: "/contact" },
      { label: "Book a demo", href: "/contact?type=demo" },
      { label: "Support", href: "/contact" },
      { label: "FAQ", href: "/pricing#faq" },
    ],
  },
];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {brand.tagline}. Connect Booking.com, Agoda, Expedia and hundreds more channels — and run it all
              from one dashboard or your phone.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-brand-600" /> {brand.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-brand-600" /> {brand.phone}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-brand-600" /> {brand.address}
              </li>
            </ul>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-slate-900">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-slate-600 transition hover:text-brand-700">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-500">
            © <CopyrightYear /> {brand.name}. All rights reserved. All channel names are trademarks of
            their respective owners.
          </p>
          <AppStoreButtons size="sm" />
        </div>
      </Container>
    </footer>
  );
}
