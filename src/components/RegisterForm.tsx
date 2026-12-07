"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/actions";

const inputClassName =
  "border-field-border h-10 w-full rounded-sm border bg-white px-2.5 text-sm";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, {
    error: "",
    lastName: "",
    firstName: "",
    email: "",
  });

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="rounded-card border-light-grey flex w-full max-w-[742px] flex-col items-center gap-[38px] border bg-white px-4 py-8 md:p-20">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-main-red text-2xl font-bold md:text-[32px] md:leading-[1.426]">
            Rejoignez la communauté Kasa
          </h1>
          <p className="max-w-[488px] text-sm">
            Créez votre compte et commencez à voyager autrement : réservez des
            logements uniques, découvrez de nouvelles destinations et partagez
            vos propres lieux avec d’autres voyageurs.
          </p>
        </div>

        <form
          action={formAction}
          className="flex w-full max-w-[360px] flex-col items-center gap-[22px]"
        >
          <label className="flex w-full flex-col gap-1 text-sm font-medium">
            Nom
            <input
              name="lastName"
              type="text"
              defaultValue={state.lastName}
              autoComplete="family-name"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex w-full flex-col gap-1 text-sm font-medium">
            Prénom
            <input
              name="firstName"
              type="text"
              defaultValue={state.firstName}
              autoComplete="given-name"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex w-full flex-col gap-1 text-sm font-medium">
            Adresse email
            <input
              name="email"
              type="email"
              defaultValue={state.email}
              autoComplete="email"
              required
              className={inputClassName}
            />
          </label>

          <label className="flex w-full flex-col gap-1 text-sm font-medium">
            Mot de passe
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
              className={inputClassName}
            />
          </label>

          <label className="text-dark-grey flex w-full items-center gap-2 text-xs">
            <input
              name="terms"
              type="checkbox"
              required
              className="accent-main-red size-3"
            />
            <span>
              J’accepte les{" "}
              <span className="underline">
                conditions générales d’utilisation
              </span>
            </span>
          </label>

          {state.error && (
            <p role="alert" className="text-main-red text-sm">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="rounded-card bg-main-red hover:bg-dark-orange w-[230px] px-8 py-2 text-sm font-medium text-white disabled:opacity-70"
          >
            {isPending ? "Inscription..." : "S’inscrire"}
          </button>

          <p className="text-main-red text-sm">
            Déjà membre ?{" "}
            <Link href="/login" className="font-bold">
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
