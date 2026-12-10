import { cookies } from "next/headers";
import type {
  AuthData,
  Conversation,
  Message,
  Property,
  PropertyDetails,
} from "@/types";

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<{ data?: T; error?: string; status?: number }> {
  const token = (await cookies()).get("token")?.value;

  try {
    const response = await fetch(`${process.env.API_URL}${path}`, {
      ...options,
      headers: {
        ...(typeof options.body === "string"
          ? { "Content-Type": "application/json" }
          : {}),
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

export async function getUserId() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return;
  }

  try {
    const { id } = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString(),
    );
    return id as number;
  } catch {
    return;
  }
}

export async function getFavorites() {
  const id = await getUserId();

  if (!id) {
    return {};
  }

  return request<Property[]>(`/api/users/${id}/favorites`);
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

export async function becomeOwner(password: string) {
  return request<AuthData>("/auth/become-owner", {
    method: "POST",
    body: JSON.stringify({ password }),
  });
}

export async function uploadImage(file: File) {
  const body = new FormData();
  body.append("file", file);

  return request<{ url: string }>("/api/uploads/image", {
    method: "POST",
    body,
  });
}

export async function updateUser(
  id: number,
  changes: { name?: string; picture?: string },
) {
  return request<{ id: number }>(`/api/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export async function createProperty(property: {
  title: string;
  description: string;
  location: string;
  price_per_night: number;
  host_id: number;
  cover: string;
  pictures: string[];
  equipments: string[];
  tags: string[];
}) {
  return request<{ slug: string }>("/api/properties", {
    method: "POST",
    body: JSON.stringify(property),
  });
}

export async function getConversations() {
  return request<Conversation[]>("/api/conversations");
}

export async function getMessages(propertyId: string, peerId: string) {
  return request<Message[]>(
    `/api/conversations/${encodeURIComponent(propertyId)}/${encodeURIComponent(peerId)}/messages`,
  );
}

export async function sendMessage(
  propertyId: string,
  peerId: string,
  content: string,
) {
  return request<Message>(
    `/api/conversations/${encodeURIComponent(propertyId)}/${encodeURIComponent(peerId)}/messages`,
    { method: "POST", body: JSON.stringify({ content }) },
  );
}
