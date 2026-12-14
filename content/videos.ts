import fs from "node:fs";
import path from "node:path";

import data from "./videos.json";

// Server-only: reads the public/videos folders at build time.
//
// Two ways to add a video (see docs/ADDING-VIDEOS.md):
// 1. Upload an .mp4 into public/videos/<category>/ — it appears automatically,
//    titled from its file name ("shoulder-pain.mp4" -> "Shoulder pain").
// 2. Add an entry to content/videos.json for full control (description,
//    languages, YouTube links).

export type VideoCategory = "tips" | "exercises" | "inside" | "stories" | "community";

export type VideoSource = {
  /** Shown on the language switch when a video has more than one version. */
  language?: string;
  /** A file in public/videos ("/videos/name.mp4") or a YouTube link. */
  src: string;
  poster?: string;
};

export type ClinicVideo = {
  id: string;
  category: VideoCategory;
  title: string;
  description?: string;
  /** "portrait" for phone videos (default), "landscape" for wide ones. */
  shape?: "portrait" | "landscape";
  sources: VideoSource[];
};

export const videoCategories: { id: VideoCategory; title: string; light: string; intro: string }[] = [
  {
    id: "tips",
    title: "Health",
    light: "tips",
    intro: "Short explainers from our physiotherapists, some in English and Kinyarwanda.",
  },
  {
    id: "exercises",
    title: "Exercises",
    light: "to try",
    intro: "Exercises our physiotherapists use in rehabilitation. Ask us before starting if you are in pain or recovering from injury.",
  },
  {
    id: "inside",
    title: "Inside",
    light: "Oleander Physio Clinic",
    intro: "See where your recovery happens.",
  },
  {
    id: "stories",
    title: "Patient",
    light: "stories",
    intro: "Shared with our patients' permission.",
  },
  {
    id: "community",
    title: "In the",
    light: "community",
    intro: "Outreach and health education beyond the clinic.",
  },
];

const listed = (data.videos as ClinicVideo[]).filter((video) => video.sources?.length);
const listedSrc = new Set(listed.flatMap((video) => video.sources.map((source) => source.src)));

function titleFromFile(file: string) {
  const words = file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\bwide\b/i, "")
    .trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function uploadedVideos(): ClinicVideo[] {
  const root = path.join(process.cwd(), "public", "videos");
  const found: ClinicVideo[] = [];
  for (const category of videoCategories.map((item) => item.id)) {
    const dir = path.join(root, category);
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((file) => /\.(mp4|webm|mov)$/i.test(file))
      .sort();
    for (const file of files) {
      const src = `/videos/${category}/${file}`;
      if (listedSrc.has(src)) continue;
      const base = file.replace(/\.[^.]+$/, "");
      const posterFile = path.join(process.cwd(), "public", "images", "videos", `${base}.jpg`);
      found.push({
        id: `${category}-${base}`,
        category,
        title: titleFromFile(file),
        shape: /wide/i.test(file) ? "landscape" : "portrait",
        sources: [
          {
            src,
            poster: fs.existsSync(posterFile) ? `/images/videos/${base}.jpg` : undefined,
          },
        ],
      });
    }
  }
  return found;
}

export const clinicVideos: ClinicVideo[] = [...listed, ...uploadedVideos()];

export function getVideo(id: string) {
  return clinicVideos.find((video) => video.id === id);
}

export function videosIn(category: VideoCategory) {
  return clinicVideos.filter((video) => video.category === category);
}
