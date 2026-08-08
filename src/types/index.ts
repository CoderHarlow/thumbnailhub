export type ThumbnailQualityLabel =
  | "Max Resolution"
  | "Standard Definition"
  | "High Quality"
  | "Medium Quality"
  | "Default";

export interface ThumbnailResult {
  videoId: string;
  url: string;
  quality: ThumbnailQualityLabel;
  width: number;
  height: number;
}

export type ProcessState = "idle" | "loading" | "success" | "error";

export interface AppError {
  message: string;
}

export type Theme = "light" | "dark";
