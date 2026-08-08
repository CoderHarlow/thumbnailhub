export function extractVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  const videoId = match?.[2];
  return videoId && videoId.length === 11 ? videoId : null;
}

export interface YouTubeVideoData {
  id: string;
  title: string;
  thumbnailUrl: string;
  viewCount: number;
}

export async function fetchYouTubeData(url: string): Promise<YouTubeVideoData | null> {
  const videoId = extractVideoId(url);
  if (!videoId) return null;

  const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  if (!apiKey) {
    console.error("YouTube API Key is missing in .env.local");
    return null;
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${apiKey}`
    );
    const data = await response.json();

    if (!data.items || data.items.length === 0) return null;

    const item = data.items[0];
    const snippet = item.snippet;
    const statistics = item.statistics;

    return {
      id: videoId,
      title: snippet.title,
      thumbnailUrl:
        snippet.thumbnails.maxres?.url ||
        snippet.thumbnails.high?.url ||
        snippet.thumbnails.default?.url ||
        "",
      viewCount: parseInt(statistics.viewCount || '0', 10),
    };
  } catch (error) {
    console.error("Error fetching YouTube data:", error);
    return null;
  }
}