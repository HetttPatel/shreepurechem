import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hello Shree Pure Chem, I have an enquiry about your lab consumables.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shree Pure Chem on WhatsApp"
      data-testid="whatsapp-fab"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#128040] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-[#0f6b35] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
