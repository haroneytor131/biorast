export interface PlantCare {
  water: string;
  light: string;
  soil: string;
  temperature: string;
  fertilizer: string;
}

export interface PlantData {
  name: string;
  scientificName: string;
  description: string;
  care: PlantCare;
  funFact: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  data: PlantData | null;
  imagePreview: string | null;
}
