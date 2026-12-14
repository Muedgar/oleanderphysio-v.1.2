import data from "./videos.json";

// Videos are listed in content/videos.json so the clinic can add new ones
// without touching code. See docs/ADDING-VIDEOS.md.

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
    light: "Oleander",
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

export const clinicVideos = (data.videos as ClinicVideo[]).filter(
  (video) => video.sources?.length,
);

export function getVideo(id: string) {
  return clinicVideos.find((video) => video.id === id);
}

export function videosIn(category: VideoCategory) {
  return clinicVideos.filter((video) => video.category === category);
}

export function youTubeId(src: string) {
  const match = src.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match?.[1];
}
