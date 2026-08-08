/**
 * Fetches the thumbnail as a blob and triggers a browser download with a
 * clean, predictable filename. Falls back to opening the image in a new
 * tab if the fetch is blocked (e.g. by strict network policies), so the
 * user is never left with a dead button.
 */
export async function downloadThumbnail(imageUrl: string, videoId: string): Promise<boolean> {
  const filename = `youtube-thumbnail-${videoId}.jpg`;

  try {
    const response = await fetch(imageUrl);
    if (!response.ok) throw new Error("Network response was not ok");

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(objectUrl);
    return true;
  } catch {
    try {
      window.open(imageUrl, "_blank", "noopener,noreferrer");
      return true;
    } catch {
      return false;
    }
  }
}
