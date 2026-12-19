import { SearchX } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-20 text-center sm:py-28">
      <SearchX aria-hidden className="mx-auto size-14 text-brand-600" />
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-leaf-700">Error 404</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">
        The page you are looking for doesn&apos;t exist or has moved. Try our product catalogue or send us an enquiry.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/">Go to home</ButtonLink>
        <ButtonLink href="/products" variant="outline">
          Browse products
        </ButtonLink>
      </div>
    </Container>
  );
}
