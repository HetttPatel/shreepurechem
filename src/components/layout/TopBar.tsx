import { Mail, MapPin, Phone } from "lucide-react";
import { company, primaryPhone } from "@/config/company";
import { Container } from "@/components/ui/Container";

export function TopBar() {
  return (
    <div className="bg-brand-900 text-xs text-brand-50">
      <Container className="flex min-h-9 items-center justify-between gap-4">
        <p className="hidden items-center gap-1.5 md:flex">
          <MapPin aria-hidden className="size-3.5 text-leaf-300" />
          Bhayli, Vadodara, Gujarat, India
        </p>
        <div className="flex w-full items-center justify-center gap-4 sm:gap-6 md:w-auto md:justify-end">
          <a href={`tel:${primaryPhone.tel}`} className="flex min-h-9 items-center gap-1.5 hover:text-white hover:underline">
            <Phone aria-hidden className="size-3.5 text-leaf-300" />
            {primaryPhone.display}
          </a>
          <a href={`mailto:${company.email}`} className="flex min-h-9 items-center gap-1.5 hover:text-white hover:underline">
            <Mail aria-hidden className="size-3.5 text-leaf-300" />
            {company.email}
          </a>
        </div>
      </Container>
    </div>
  );
}
