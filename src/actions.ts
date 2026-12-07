"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  addFavorite,
  becomeOwner,
  createProperty,
  login,
  register,
  removeFavorite,
  sendMessage,
  updateUser,
  uploadImage,
} from "@/api";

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

export async function addPropertyAction(
  previousState: { error?: string },
  formData: FormData,
) {
  const title = String(formData.get("title")).trim();
  const description = String(formData.get("description")).trim();
  const postalCode = String(formData.get("postalCode")).trim();
  const location = String(formData.get("location")).trim();
  const price = String(formData.get("price"));
  const hostName = String(formData.get("hostName")).trim();

  const cover = formData.get("cover") as File;
  const pictures = (formData.getAll("pictures") as File[]).filter(
    (file) => file.size > 0,
  );
  const hostPicture = formData.get("hostPicture") as File;
  const equipments = formData.getAll("equipments").map(String);
  const tags = formData.getAll("tags").map(String);

  if (!cover.size) {
    return { error: "Ajoutez une image de couverture" };
  }

  if (equipments.length === 0) {
    return { error: "Sélectionnez au moins un équipement" };
  }

  const images = [cover, ...pictures, hostPicture].filter(
    (file) => file.size > 0,
  );

  if (images.some((file) => !file.type.startsWith("image/"))) {
    return { error: "Seules les images sont acceptées" };
  }

  if (images.some((file) => file.size > 10 * 1024 * 1024)) {
    return { error: "Chaque image doit faire moins de 10 Mo" };
  }

  const owner = await becomeOwner(String(formData.get("password")));

  if (!owner.data) {
    return {
      error: owner.status === 401 ? "Mot de passe incorrect" : owner.error,
    };
  }

  await saveToken(owner.data.token);

  const uploads = await Promise.all(
    [cover, ...pictures].map((file) => uploadImage(file)),
  );
  const hostUpload = hostPicture.size ? await uploadImage(hostPicture) : null;
  const failedUpload = [...uploads, hostUpload].find(
    (upload) => upload && !upload.data,
  );

  if (failedUpload) {
    return { error: failedUpload.error };
  }

  const urls = uploads.map(
    (upload) => `${process.env.API_URL}${upload.data!.url}`,
  );

  if (hostName || hostUpload) {
    await updateUser(owner.data.user.id, {
      ...(hostName ? { name: hostName } : {}),
      ...(hostUpload
        ? { picture: `${process.env.API_URL}${hostUpload.data!.url}` }
        : {}),
    });
  }

  const response = await createProperty({
    title,
    description,
    location: `${location} - ${postalCode}`,
    price_per_night: Number(price),
    host_id: owner.data.user.id,
    cover: urls[0],
    pictures: urls,
    equipments,
    tags,
  });

  if (!response.data) {
    return { error: response.error };
  }

  revalidatePath("/", "layout");
  redirect(`/properties/${response.data.slug}`);
}

export async function sendMessageAction(
  previousState: { error?: string; content: string },
  formData: FormData,
) {
  const content = String(formData.get("content")).trim();
  const response = await sendMessage(
    String(formData.get("propertyId")),
    String(formData.get("peerId")),
    content,
  );

  if (!response.data) {
    return {
      error: response.status
        ? "Le message n'a pas pu être envoyé"
        : response.error,
      content,
    };
  }

  revalidatePath("/messages");
  return { content: "" };
}

export async function logoutAction() {
  (await cookies()).delete("token");
  redirect("/");
}
