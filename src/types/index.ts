export interface DataPoint {
  _id: string;
  end_year: string;
  intensity: number;
  sector: string;
  topic: string;
  insight: string;
  url: string;
  region: string;
  start_year: string;
  impact: string;
  added: string;
  published: string;
  country: string;
  relevance: number;
  pestle: string;
  source: string;
  title: string;
  likelihood: number;
}

export interface DataRecord {
  _id: string;
  end_year: string;
  intensity: number;
  sector: string;
  topic: string;
  insight: string;
  url: string;
  region: string;
  start_year: string;
  impact: string;
  added: string;
  published: string;
  country: string;
  relevance: number;
  pestle: string;
  source: string;
  title: string;
  likelihood: number;
}

export interface ApiFilters {
  regions: string[];
  sectors: string[];
  topics: string[];
  years: string[];
  pestle: string[];
  source: string[];
  country: string[];
  city: string[];
  swot: string[];
}

export interface ApiResponse {
  statusCode: number;
  data: {
    filters: ApiFilters;
    records: DataRecord[];
  };
}

export interface FilterParams {
  region: string;
  sector: string;
  topic: string;
  end_year: string;
  pestle: string;
  source: string;
  country: string;
  city: string;
  swot: string;
}