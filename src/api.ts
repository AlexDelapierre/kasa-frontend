import type { Property, PropertyDetails } from "@/types";

async function request<T>(
  path: string,
): Promise<{ data?: T; error?: string; status?: number }> {
  try {
    const response = await fetch(`${process.env.API_URL}${path}`);
    const body = await response.json();

    return response.ok
      ? { data: body }
      : { error: body.error, status: response.status };
  } catch {
    return { error: "Serveur indisponible, réessayez plus tard" };
  }
}

export async function getProperties() {
  return request<Property[]>("/api/properties");
}

export async function getProperty(slug: string) {
  return request<PropertyDetails>(`/api/properties/${slug}`);
}
