import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { company } from "@/config/company";
import { whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Contact Shree Pure Chem, Bhayli, Vadodara, Gujarat — phone, email, WhatsApp and office addresses.",
};

export default function ContactPage() {
  const mapOffice = company.offices.find((o) => "showMap" in o && o.showMap) ?? company.offices[0];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapOffice.mapQuery)}&output=embed`;

  return (
    <>
      <PageHeader
        title="Contact us"
        description="Send your orders, queries or quotation requests — we are happy to help."
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
      />
      <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {company.offices.map((o) => (
              <section key={o.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card" aria-label={o.label}>
                <h2 className="flex items-center gap-2 text-base font-semibold">
                  <MapPin aria-hidden className="size-5 text-leaf-600" /> {o.label}
                </h2>
                <address className="mt-3 text-sm not-italic leading-relaxed text-slate-700">
                  {o.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  {o.locality}, {o.city}
                  {o.postalCode ? ` - ${o.postalCode}` : ""}
                  <br />
                  {o.region}, {o.country}
                </address>
              </section>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card" aria-labelledby="contact-details">
            <h2 id="contact-details" className="text-base font-semibold">
              Phone &amp; email
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex min-h-9 items-center gap-2 font-medium text-brand-700 hover:underline">
                    <Phone aria-hidden className="size-4" /> {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex min-h-9 items-center gap-2 font-medium text-brand-700 hover:underline">
                  <Mail aria-hidden className="size-4" /> {company.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/enquiry">Request a quote</ButtonLink>
              <ButtonLink href={whatsappLink("Hello Shree Pure Chem, I have an enquiry.")} variant="whatsapp">
                <WhatsAppIcon className="size-5" /> WhatsApp {company.whatsapp.display}
              </ButtonLink>
            </div>
          </section>
        </div>

        <section aria-labelledby="map-title" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <h2 id="map-title" className="px-5 pt-5 text-base font-semibold">
            {mapOffice.label} on the map
          </h2>
          <iframe
            title={`Map showing ${company.name} ${mapOffice.label}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-4 h-[380px] w-full border-0 lg:h-[460px]"
          />
        </section>
      </Container>
    </>
  );
}
