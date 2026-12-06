"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { addFavorite, login, register, removeFavorite } from "@/api";

async function saveToken(token: string) {
  (await cookies()).set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function loginAction(
  previousState: { error?: string; email: string },
  formData: FormData,
) {
  const email = String(formData.get("email"));
  const response = await login(email, String(formData.get("password")));

  if (!response.data) {
    return {
      error:
        response.status === 401
          ? "Adresse email ou mot de passe incorrect"
          : response.error,
      email,
    };
  }

  await saveToken(response.data.token);

  const next = String(formData.get("next"));
  redirect(/^\/(?![/\\])/.test(next) ? next : "/");
}

export async function registerAction(
  previousState: {
    error?: string;
    lastName: string;
    firstName: string;
    email: string;
  },
  formData: FormData,
) {
  const lastName = String(formData.get("lastName")).trim();
  const firstName = String(formData.get("firstName")).trim();
  const email = String(formData.get("email"));
  const response = await register(
    `${firstName} ${lastName}`,
    email,
    String(formData.get("password")),
  );

  if (!response.data) {
    return {
      error:
        response.status === 409
          ? "Cette adresse email est déjà utilisée"
          : response.error,
      lastName,
      firstName,
      email,
    };
  }

  await saveToken(response.data.token);
  redirect("/");
}

export async function toggleFavoriteAction(
  propertyId: string,
  isFavorite: boolean,
) {
  if (isFavorite) {
    await removeFavorite(propertyId);
  } else {
    await addFavorite(propertyId);
  }

  revalidatePath("/", "layout");
}

export async function transferFavoritesAction(propertyIds: string[]) {
  await Promise.all(propertyIds.map((propertyId) => addFavorite(propertyId)));
  revalidatePath("/", "layout");
}

export async function logoutAction() {
  (await cookies()).delete("token");
  redirect("/");
}
