import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className, inverted = false, priority = false }: { className?: string; inverted?: boolean; priority?: boolean }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Shree Pure Chem — home">
      <Image src="/images/logo-192.png" alt="" width={48} height={48} priority={priority} className="size-11 shrink-0 sm:size-12" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-semibold tracking-tight sm:text-xl", inverted ? "text-white" : "text-ink")}>
          Shree <span className={inverted ? "text-leaf-300" : "text-leaf-700"}>Pure Chem</span>
        </span>
        <span className={cn("mt-1 text-[10px] font-medium uppercase tracking-[0.2em]", inverted ? "text-brand-100" : "text-slate-500")}>
          Quality is our signature
        </span>
      </span>
    </Link>
  );
}
