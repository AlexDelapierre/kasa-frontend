import { getProperties } from "@/api";

export default async function HomePage() {
  const { data, error } = await getProperties();

  return (
    <main>
      <h1>Kasa</h1>
      {error && <p role="alert">{error}</p>}
      <ul>
        {data?.map((property) => (
          <li key={property.id}>{property.title}</li>
        ))}
      </ul>
    </main>
  );
}
