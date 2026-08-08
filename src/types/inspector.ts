export interface VideoSnapshot {
  id: string;
  title: string;
  thumbnailUrl: string;
  viewCount: number;
  versionLabel: 'Version A' | 'Version B';
  loggedAt: string;
}

export interface TrackedVideo {
  youtubeId: string;
  snapshots: VideoSnapshot[];
}