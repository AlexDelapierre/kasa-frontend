"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/actions";

export default function UserMenu({ isLoggedIn }: { isLoggedIn: boolean }) {
  const pathname = usePathname();

  return (
    <details key={pathname} className="relative">
      <summary
        aria-label="Menu de connexion"
        title="Connexion / déconnexion"
        className="flex cursor-pointer list-none items-center"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M8 2.5v5" />
          <path d="M4.8 4.6a5 5 0 1 0 6.4 0" />
        </svg>
      </summary>

      <div className="rounded-card border-light-grey shadow-header absolute top-full right-0 z-10 mt-2 w-40 border bg-white p-2 text-sm text-black">
        {isLoggedIn ? (
          <form action={logoutAction}>
            <button type="submit" className="w-full px-4 py-2 text-left">
              Se déconnecter
            </button>
          </form>
        ) : (
          <Link href="/login" className="block px-4 py-2">
            Se connecter
          </Link>
        )}
      </div>
    </details>
  );
}
