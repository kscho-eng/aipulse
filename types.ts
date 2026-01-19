
export interface AIPlatform {
  id: string;
  name: string;
  provider: string;
  description: string;
  website: string;
  logo: string;
}

export interface BodyUpdate {
  title: string;
  date: string;
  summary: string;
  link?: string;
}

export interface UpdateResponse {
  updates: BodyUpdate[];
  sources: { title: string; uri: string }[];
}
