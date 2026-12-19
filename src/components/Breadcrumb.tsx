"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items, backHref = "/" }: { items: Crumb[]; backHref?: string }) {
  const router = useRouter();
  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push(backHref);
  };
  return (
    <div className="flex items-center gap-2 mb-4 min-w-0">
      <button onClick={goBack} aria-label="Back to previous page"
        className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-cream clay border border-[#e7dcc4] text-teal-dark active:scale-95 transition">
        <ArrowLeft size={16} />
      </button>
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="flex items-center gap-1 text-xs sm:text-sm text-sage whitespace-nowrap overflow-hidden">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={i} className="flex items-center gap-1 min-w-0">
                {i > 0 && <ChevronRight size={13} className="shrink-0 text-bronze" aria-hidden />}
                {last || !c.href ? (
                  <span aria-current={last ? "page" : undefined}
                    className={last ? "text-teal-dark font-semibold truncate" : "truncate"}>{c.label}</span>
                ) : (
                  <Link href={c.href} className="hover:text-bronze transition shrink-0">{c.label}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
