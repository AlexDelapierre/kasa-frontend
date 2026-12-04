"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { logoutAction } from "@/actions";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/messages", label: "Messagerie" },
  { href: "/favorites", label: "Favoris" },
];

export default function MobileMenu({ isLoggedIn }: { isLoggedIn: boolean }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);

  const close = () => dialog.current?.close();

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between bg-white p-4">
        <Link href="/">
          <Image
            src="/logo-icon.svg"
            alt="Kasa"
            width={46}
            height={53}
            loading="eager"
          />
        </Link>
        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => dialog.current?.showModal()}
          className="text-dark-grey"
        >
          <svg
            width="46"
            height="46"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.5 5C5.5 4.72387 5.72387 4.5 6 4.5H12.5C12.7761 4.5 13 4.72387 13 5C13 5.27613 12.7761 5.5 12.5 5.5H6C5.72387 5.5 5.5 5.27611 5.5 5ZM12.5 7.5H3.5C3.22387 7.5 3 7.72389 3 8C3 8.27613 3.22387 8.5 3.5 8.5H12.5C12.7761 8.5 13 8.27613 13 8C13 7.72389 12.7761 7.5 12.5 7.5ZM12.5 10.5H8C7.72389 10.5 7.5 10.7239 7.5 11C7.5 11.2761 7.72389 11.5 8 11.5H12.5C12.7761 11.5 13 11.2761 13 11C13 10.7239 12.7761 10.5 12.5 10.5Z" />
          </svg>
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col gap-10 bg-white p-4 open:flex"
      >
        <div className="flex items-center justify-between">
          <Link href="/" onClick={close}>
            <Image src="/logo-icon.svg" alt="Kasa" width={46} height={53} />
          </Link>
          <button type="button" aria-label="Fermer le menu" onClick={close}>
            <svg
              width="46"
              height="46"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3.67578 3.67407C3.91352 3.43668 4.29839 3.4367 4.53613 3.67407L8 7.13794L11.4648 3.67603C11.7027 3.4382 12.0883 3.4382 12.3262 3.67603C12.5637 3.91387 12.5639 4.29962 12.3262 4.53735L8.86133 7.99927L12.3262 11.4631C12.5639 11.7009 12.5637 12.0866 12.3262 12.3245C12.2066 12.444 12.0502 12.5031 11.8955 12.5032C11.7393 12.5032 11.5845 12.4441 11.4648 12.3245L8 8.85962L4.53516 12.3245C4.41695 12.4441 4.2607 12.5032 4.10449 12.5032C3.94838 12.5031 3.79338 12.444 3.67383 12.3245C3.43628 12.0866 3.4361 11.7009 3.67383 11.4631L7.13867 7.99829L3.67578 4.5354C3.43795 4.29757 3.43795 3.9119 3.67578 3.67407Z" />
            </svg>
          </button>
        </div>

        <nav aria-label="Navigation mobile">
          <ul>
            {links.map((link) => (
              <li
                key={link.href}
                className="border-light-grey border-b py-7 first:pt-0 last:border-b-0 last:pb-0"
              >
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={close}
                  className="text-2xl aria-[current=page]:font-bold aria-[current=page]:text-main-red"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="border-light-grey border-b py-7 first:pt-0 last:border-b-0 last:pb-0">
              {isLoggedIn ? (
                <form action={logoutAction} onSubmit={close}>
                  <button type="submit" className="text-2xl">
                    Se déconnecter
                  </button>
                </form>
              ) : (
                <Link
                  href="/login"
                  aria-current={pathname === "/login" ? "page" : undefined}
                  onClick={close}
                  className="text-2xl aria-[current=page]:font-bold aria-[current=page]:text-main-red"
                >
                  Se connecter
                </Link>
              )}
            </li>
          </ul>
        </nav>

        <Link
          href="/properties/new"
          onClick={close}
          className="rounded-card bg-main-red hover:bg-dark-orange self-start px-8 py-2 text-sm font-medium text-white"
        >
          Ajouter un logement
        </Link>
      </dialog>
    </div>
  );
}
