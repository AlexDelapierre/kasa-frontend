"use client";

import Image from "next/image";
import { useState } from "react";

export default function PropertyGallery({
  title,
  pictures,
}: {
  title: string;
  pictures: string[];
}) {
  const [index, setIndex] = useState(0);

  if (pictures.length === 0) {
    return null;
  }

  const hasSeveral = pictures.length > 1;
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
          hasSeveral ? "lg:w-[303px] lg:shrink-0" : "lg:w-full"
        }`}
      >
        {pictures.map((picture, position) => (
          <Image
            key={picture}
            src={picture}
            alt={`${title}, photo ${position + 1} sur ${pictures.length}`}
            aria-hidden={position !== index}
            fill
            sizes="(min-width: 1024px) 303px, calc(100vw - 32px)"
            loading={position === 0 ? "eager" : "lazy"}
            className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
              position === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <button
          type="button"
          aria-label="Ajouter aux favoris"
          className="rounded-small bg-light-grey text-dark-grey absolute top-4 right-4 flex size-8 items-center justify-center"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            opacity="0.7"
            aria-hidden="true"
          >
            <path d="M8 12.658C7.968 12.658 7.938 12.65 7.908 12.636C7.708 12.532 3 10.056 3 6.28604C3 4.66404 4.32 3.34204 5.942 3.34204C6.71 3.34204 7.448 3.65004 8 4.19604C8.552 3.65004 9.29 3.34204 10.058 3.34204C11.68 3.34204 13 4.66404 13 6.28604C13 10.058 8.292 12.532 8.092 12.636C8.062 12.65 8.032 12.658 8 12.658Z" />
          </svg>
        </button>

        {hasSeveral && (
          <>
            <button
              type="button"
              aria-label="Photo précédente"
              onClick={() =>
                setIndex((index - 1 + pictures.length) % pictures.length)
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
              onClick={() => setIndex((index + 1) % pictures.length)}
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
              {index + 1} / {pictures.length}
            </p>
          </>
        )}
      </div>

      {hasSeveral && (
        <ul className="grid grid-cols-4 gap-2 lg:w-[303px] lg:shrink-0 lg:grid-cols-2 lg:content-start lg:gap-2.5">
          {pictures.slice(1, 5).map((picture, position) => (
            <li key={picture}>
              <button
                type="button"
                aria-label={`Afficher la photo ${position + 2} sur ${pictures.length}`}
                aria-current={index === position + 1}
                onClick={() => setIndex(position + 1)}
                className="rounded-card relative block h-[109px] w-full overflow-hidden bg-white lg:h-[174px]"
              >
                <Image
                  src={picture}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 147px, 25vw"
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
