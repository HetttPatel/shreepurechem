import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
  { href: "/enquiry", label: "Request a Quote" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div aria-hidden className="h-1 brand-gradient" />
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">{company.description}</p>
          <p className="mt-4 font-display text-sm font-semibold italic text-leaf-300">“{company.tagline}”</p>
        </div>


        <nav aria-label="Quick links" className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-8 items-center hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {company.offices.map((o) => (
              <li key={o.label} className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-leaf-400" />
                <address className="not-italic leading-relaxed">
                  <span className="block font-medium text-white">{o.label}</span>
                  {o.lines.join(" ")} {o.locality}, {o.city}
                  {o.postalCode ? ` - ${o.postalCode}` : ""}, {o.region}, {o.country}
                </address>
              </li>
            ))}
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-leaf-400" />
              <span className="flex flex-col">
                {company.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="inline-flex min-h-7 items-center hover:text-white hover:underline">
                    {p.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-leaf-400" />
              <a href={`mailto:${company.email}`} className="break-all hover:text-white hover:underline">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>Vadodara, Gujarat, India</p>
        </Container>
      </div>
    </footer>
  );
}
