export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover: string | null;
  location: string | null;
  price_per_night: number;
  rating_avg: number;
  ratings_count: number;
  host: {
    id: number;
    name: string;
    picture: string | null;
  };
}

export interface PropertyDetails extends Property {
  pictures: string[];
  equipments: string[];
  tags: string[];
}

export interface AuthData {
  token: string;
  user: { id: number; name: string; picture: string | null };
}
