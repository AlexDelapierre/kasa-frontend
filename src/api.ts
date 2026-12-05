import { cookies } from "next/headers";
import type { AuthData, Property, PropertyDetails } from "@/types";

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<{ data?: T; error?: string; status?: number }> {
  const token = (await cookies()).get("token")?.value;

  try {
    const response = await fetch(`${process.env.API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    const body = await response.json();

    return response.ok
      ? { data: body }
      : { error: body.error, status: response.status };
  } catch {
    return { error: "Serveur indisponible, réessayez plus tard" };
  }
}

export async function login(email: string, password: string) {
  return request<AuthData>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function register(name: string, email: string, password: string) {
  return request<AuthData>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

export async function getProperties() {
  return request<Property[]>("/api/properties");
}

export async function getProperty(slug: string) {
  return request<PropertyDetails>(`/api/properties/${slug}`);
}

export async function getFavorites() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return {};
  }

  try {
    const { id } = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString(),
    );
    return request<Property[]>(`/api/users/${id}/favorites`);
  } catch {
    return {};
  }
}

export async function addFavorite(propertyId: string) {
  return request<{ ok: boolean }>(
    `/api/properties/${encodeURIComponent(propertyId)}/favorite`,
    { method: "POST" },
  );
}

export async function removeFavorite(propertyId: string) {
  return request<{ ok: boolean }>(
    `/api/properties/${encodeURIComponent(propertyId)}/favorite`,
    { method: "DELETE" },
  );
}
