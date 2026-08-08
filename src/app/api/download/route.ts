import { NextRequest, NextResponse } from "next/server";
import ytdl from "@distube/ytdl-core";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const videoUrl = searchParams.get("url");
  const format = searchParams.get("format") || "mp4";

  if (!videoUrl || !ytdl.validateURL(videoUrl)) {
    return NextResponse.json({ error: "Invalid or missing YouTube URL" }, { status: 400 });
  }

  try {
    const info = await ytdl.getInfo(videoUrl);
    const title = info.videoDetails.title.replace(/[^a-zA-Z0-9]/g, "_");

    // Configure headers to force file download directly from server stream
    const isAudio = format === "mp3";
    const mimeType = isAudio ? "audio/mpeg" : "video/mp4";
    const fileName = `${title}.${format}`;

    // Create stream directly from ytdl
    const stream = ytdl(videoUrl, {
      quality: isAudio ? "highestaudio" : "highestvideo",
      filter: isAudio ? "audioonly" : "videoandaudio",
    });

    // Convert Node.js readable stream to Web ReadableStream for Next.js response
    const webStream = new ReadableStream({
      start(controller) {
        stream.on("data", (chunk) => controller.enqueue(chunk));
        stream.on("end", () => controller.close());
        stream.on("error", (err) => controller.error(err));
      },
    });

    return new NextResponse(webStream, {
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error("YTDL Error:", error);
    return NextResponse.json({ error: "Failed to stream media file." }, { status: 500 });
  }
}