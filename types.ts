
export enum AppState {
  LANDING = 'LANDING',
  PROCESSING = 'PROCESSING',
  RESULTS = 'RESULTS',
}

export interface AnalysisSection {
  title: string;
  content: string | string[];
}

export interface GeneratedCopy {
  version: string;
  headline: string;
  body: string;
  cta: string;
}

export interface AnalysisResult {
  analysis: AnalysisSection[];
  generated_copy: GeneratedCopy[];
}

export interface UploadedFile {
  name: string;
  size: number;
}
