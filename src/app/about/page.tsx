import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "À propos | Kasa",
  description:
    "Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se sentir bien.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1163px] flex-col gap-[51px] px-4 pt-10 pb-20 lg:gap-10 lg:px-6 lg:pb-10">
      <div className="flex flex-col items-center gap-10 px-2 lg:px-0">
        <div className="flex max-w-[742px] flex-col items-center gap-2 text-center">
          <h1 className="text-main-red text-[32px] leading-[1.426] font-bold">
            À propos
          </h1>
          <div className="flex flex-col gap-5 text-sm text-black">
            <p>
              Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où
              se sentir bien.
            </p>
            <p>
              Depuis notre création, nous mettons en relation des voyageurs en
              quête d’authenticité avec des hôtes passionnés qui aiment partager
              leur région et leurs bonnes adresses.
            </p>
          </div>
        </div>
        <div className="rounded-large relative h-[458px] w-full overflow-hidden bg-white">
          <Image
            src="/about-wooden-house.jpg"
            alt=""
            fill
            sizes="1115px"
            loading="eager"
            className="object-cover"
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_494px] lg:grid-rows-[1fr_auto_auto_1fr]">
        <div className="flex flex-col gap-4 lg:row-start-2">
          <h2 className="text-main-red text-lg font-bold">
            Notre mission est simple :
          </h2>
          <ol className="flex list-decimal flex-col gap-5 pl-5 text-sm text-black">
            <li>Offrir une plateforme fiable et simple d’utilisation</li>
            <li>Proposer des hébergements variés et de qualité</li>
            <li>
              Favoriser des échanges humains et chaleureux entre hôtes et
              voyageurs
            </li>
          </ol>
        </div>
        <div className="rounded-large relative h-[458px] overflow-hidden bg-white lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <Image
            src="/about-red-house.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 494px, (min-width: 526px) 100vw, 494px"
            className="object-cover"
          />
        </div>
        <p className="text-main-red text-lg font-medium lg:col-start-1 lg:row-start-3">
          Que vous cherchiez un appartement cosy en centre-ville, une maison en
          bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que
          chaque séjour devienne un souvenir inoubliable.
        </p>
      </div>
    </div>
  );
}
