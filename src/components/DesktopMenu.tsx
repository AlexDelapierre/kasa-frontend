"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import UserMenu from "@/components/UserMenu";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
];

const linkClassName =
  "flex flex-col text-sm aria-[current=page]:font-bold aria-[current=page]:text-main-red after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]";

export default function DesktopMenu({ isLoggedIn }: { isLoggedIn: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      className="rounded-card shadow-header mx-auto mt-4 hidden w-[782px] items-center justify-between gap-12 bg-white px-[88px] py-2 lg:flex"
    >
      <ul className="flex gap-7">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              data-label={link.label}
              className={linkClassName}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/">
        <Image
          src="/logo.svg"
          alt="Kasa"
          width={113}
          height={40}
          loading="eager"
        />
      </Link>

      <div className="flex items-center gap-7">
        <Link
          href="/properties/new"
          aria-current={pathname === "/properties/new" ? "page" : undefined}
          data-label="+Ajouter un logement"
          className={`text-main-red ${linkClassName}`}
        >
          +Ajouter un logement
        </Link>

        <div className="text-main-red flex items-center gap-2">
          <Link
            href="/favorites"
            aria-label="Favoris"
            aria-current={pathname === "/favorites" ? "page" : undefined}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0.8"
              aria-hidden="true"
            >
              <path d="M8 12.658C7.968 12.658 7.938 12.65 7.908 12.636C7.708 12.532 3 10.056 3 6.28604C3 4.66404 4.32 3.34204 5.942 3.34204C6.71 3.34204 7.448 3.65004 8 4.19604C8.552 3.65004 9.29 3.34204 10.058 3.34204C11.68 3.34204 13 4.66404 13 6.28604C13 10.058 8.292 12.532 8.092 12.636C8.062 12.65 8.032 12.658 8 12.658ZM5.942 3.74204C4.54 3.74204 3.4 4.88404 3.4 6.28604C3.4 9.53604 7.344 11.864 8 12.23C8.656 11.864 12.6 9.53604 12.6 6.28604C12.6 4.88404 11.46 3.74404 10.058 3.74404C9.334 3.74404 8.638 4.06404 8.152 4.62204C8.076 4.70804 7.926 4.70804 7.85 4.62204C7.362 4.06204 6.666 3.74204 5.942 3.74204Z" />
            </svg>
          </Link>
          <span aria-hidden="true" className="bg-main-red h-[5px] w-px" />
          <Link
            href="/messages"
            aria-label="Messagerie"
            aria-current={pathname === "/messages" ? "page" : undefined}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0.8"
              aria-hidden="true"
            >
              <path d="M5.02017 12.1287C4.95275 12.1287 4.88458 12.1145 4.81941 12.0855C4.63987 12.0055 4.52832 11.8343 4.52851 11.6378L4.5287 10.6868H3.7544C3.33842 10.6868 3 10.3484 3 9.9326V4.62554C3 4.20975 3.33842 3.87134 3.7544 3.87134H12.2458C12.6616 3.87134 13 4.20976 13 4.62554V9.9326C13 10.3484 12.6616 10.6868 12.2458 10.6868H6.80033L5.34619 12.0014C5.25361 12.0852 5.13811 12.1287 5.02017 12.1287ZM3.7544 4.25595C3.55044 4.25595 3.38462 4.42178 3.38462 4.62554V9.9326C3.38462 10.1365 3.55044 10.3022 3.7544 10.3022H4.721C4.77209 10.3022 4.82091 10.3225 4.85697 10.3585C4.89303 10.3946 4.91331 10.4434 4.91331 10.4945L4.91313 11.6378C4.91313 11.6994 4.9567 11.7257 4.97547 11.734C4.99482 11.7426 5.0429 11.758 5.08815 11.716L6.59732 10.3518C6.63281 10.3198 6.67864 10.3022 6.72634 10.3022H12.2458C12.4497 10.3022 12.6154 10.1365 12.6154 9.9326V4.62554C12.6154 4.42178 12.4497 4.25595 12.2458 4.25595H3.7544Z" />
            </svg>
          </Link>
          <UserMenu isLoggedIn={isLoggedIn} />
        </div>
      </div>
    </nav>
  );
}
