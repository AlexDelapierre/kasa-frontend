import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable | Kasa",
};

const buttonClassName =
  "rounded-card bg-main-red hover:bg-dark-orange w-[200px] px-8 py-2 text-center text-sm font-medium text-white";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 px-4 py-10">
      <div className="flex w-full max-w-[342px] flex-col items-center text-center">
        <h1 className="text-main-red text-[100px] leading-[1.426] font-black">
          404
        </h1>
        <p className="text-sm text-black">
          Il semble que la page que vous cherchez ait pris des vacances… ou
          n’ait jamais existé.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <Link href="/" className={buttonClassName}>
          Accueil
        </Link>
        <Link href="/" className={buttonClassName}>
          Logements
        </Link>
      </div>
    </div>
  );
}
