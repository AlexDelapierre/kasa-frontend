"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/actions";

const inputClassName =
  "border-light-grey h-10 w-full rounded-sm border bg-white px-2.5 text-sm";

export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, isPending] = useActionState(loginAction, {
    error: "",
    email: "",
  });

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="rounded-card border-light-grey flex w-full max-w-[742px] flex-col items-center gap-[38px] border bg-white px-4 py-8 md:p-20">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-main-red text-2xl font-bold md:text-[32px] md:leading-[1.426]">
            Heureux de vous revoir
          </h1>
          <p className="max-w-[390px] text-sm">
            Connectez-vous pour retrouver vos réservations, vos annonces et tout
            ce qui rend vos séjours uniques.
          </p>
        </div>

        <form
          action={formAction}
          className="flex w-full max-w-[360px] flex-col items-center gap-[22px]"
        >
          <input type="hidden" name="next" value={next} />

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
              autoComplete="current-password"
              required
              className={inputClassName}
            />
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
            {isPending ? "Connexion..." : "Se connecter"}
          </button>

          <div className="text-main-red flex flex-col items-center gap-3 text-sm">
            <button type="button">Mot de passe oublié</button>
            <p>
              Pas encore de compte ?{" "}
              <Link href="/register" className="font-bold">
                Inscrivez-vous
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
