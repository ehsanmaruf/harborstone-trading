"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

export function isActive(pathname: string, href: string) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? p === "/" : p.startsWith(href);
}

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-7 xl:gap-10">
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_100%] pb-1 text-sm transition-[background-size] duration-500 ease-out-expo hover:bg-[length:100%_1px] ${active ? "bg-[length:100%_1px] font-bold" : "bg-[length:0%_1px]"}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
