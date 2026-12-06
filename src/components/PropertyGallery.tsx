"use client";

import Image from "next/image";
import { useState } from "react";
import FavoriteButton from "@/components/FavoriteButton";

export default function PropertyGallery({
  propertyId,
  title,
  pictures,
}: {
  propertyId: string;
  title: string;
  pictures: string[];
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (pictures.length === 0) {
    return null;
  }

  const hasSeveralPictures = pictures.length > 1;
  const thumbnailIndexes = Array.from(
    { length: Math.min(pictures.length - 1, 4) },
    (_, offset) => (currentIndex + 1 + offset) % pictures.length,
  );
  const arrowClassName =
    "rounded-small bg-near-black/70 absolute top-1/2 flex size-8 -translate-y-1/2 items-center justify-center text-white";

  return (
    <section
      aria-roledescription="carrousel"
      aria-label={`Photos du logement : ${title}`}
      className="flex flex-col gap-2.5 lg:flex-row"
    >
      <div
        className={`rounded-card relative h-[422px] overflow-hidden bg-white lg:h-[358px] ${
          hasSeveralPictures ? "lg:w-[303px] lg:shrink-0" : "lg:w-full"
        }`}
      >
        {pictures.map((picture, position) => (
          <Image
            key={picture}
            src={picture}
            alt={`${title}, photo ${position + 1} sur ${pictures.length}`}
            aria-hidden={position !== currentIndex}
            fill
            sizes="(min-width: 1024px) 303px, calc(100vw - 32px)"
            loading={position === 0 ? "eager" : "lazy"}
            className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
              position === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <FavoriteButton propertyId={propertyId} />

        {hasSeveralPictures && (
          <>
            <button
              type="button"
              aria-label="Photo précédente"
              onClick={() =>
                setCurrentIndex(
                  (currentIndex - 1 + pictures.length) % pictures.length,
                )
              }
              className={`${arrowClassName} left-2`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 3L5 8L10 13" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Photo suivante"
              onClick={() =>
                setCurrentIndex((currentIndex + 1) % pictures.length)
              }
              className={`${arrowClassName} right-2`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3L11 8L6 13" />
              </svg>
            </button>
            <p
              aria-live="polite"
              className="rounded-small bg-near-black/70 absolute bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 text-xs text-white"
            >
              {currentIndex + 1} / {pictures.length}
            </p>
          </>
        )}
      </div>

      {hasSeveralPictures && (
        <ul className="grid grid-cols-4 gap-2 lg:w-[303px] lg:shrink-0 lg:grid-cols-2 lg:content-start lg:gap-2.5">
          {thumbnailIndexes.map((pictureIndex) => (
            <li key={pictures[pictureIndex]}>
              <button
                type="button"
                aria-label={`Afficher la photo ${pictureIndex + 1} sur ${pictures.length}`}
                onClick={() => setCurrentIndex(pictureIndex)}
                className="rounded-card relative block h-[109px] w-full overflow-hidden bg-white lg:h-[174px]"
              >
                <Image
                  src={pictures[pictureIndex]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 147px, 25vw"
                  loading="eager"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
