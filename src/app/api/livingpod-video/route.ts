import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";

const CHUNK_SIZE = 1_000_000;

export async function GET(request: Request) {
  const videoPath = path.join(
    process.cwd(),
    "src",
    "assets",
    "homepage",
    "livingpod_video.mp4",
  );

  try {
    const videoStat = await stat(videoPath);
    const range = request.headers.get("range");
    const commonHeaders = {
      "Content-Type": "video/mp4",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
    };

    if (!range) {
      const stream = createReadStream(videoPath);
      return new Response(stream as unknown as ReadableStream, {
        headers: {
          ...commonHeaders,
          "Content-Length": videoStat.size.toString(),
        },
      });
    }

    const startMatch = /bytes=(\d+)-(\d*)/.exec(range);
    if (!startMatch) {
      return new Response("Invalid range", { status: 416 });
    }

    const start = Number(startMatch[1]);
    const requestedEnd = startMatch[2] ? Number(startMatch[2]) : undefined;
    const end = Math.min(
      Number.isFinite(requestedEnd) ? (requestedEnd as number) : start + CHUNK_SIZE,
      videoStat.size - 1,
    );

    if (start >= videoStat.size || start > end) {
      return new Response("Range not satisfiable", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${videoStat.size}`,
        },
      });
    }

    const stream = createReadStream(videoPath, { start, end });

    return new Response(stream as unknown as ReadableStream, {
      status: 206,
      headers: {
        ...commonHeaders,
        "Content-Length": (end - start + 1).toString(),
        "Content-Range": `bytes ${start}-${end}/${videoStat.size}`,
      },
    });
  } catch {
    return new Response("Video not found", { status: 404 });
  }
}
