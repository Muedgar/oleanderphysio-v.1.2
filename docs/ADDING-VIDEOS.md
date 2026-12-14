# Adding videos to the website

New videos appear on the **Videos** page (oleanderphysio.com/videos/). The live
site updates by itself about two minutes after you upload.

## The easy way: upload a file (no editing needed)

1. Name the video with lower-case words and dashes, e.g. `shoulder-pain.mp4`.
   The name becomes the title ("Shoulder pain"). Add `-wide` for a landscape
   video, e.g. `clinic-open-day-wide.mp4`.
2. Open the upload page for the right topic, sign in to GitHub, drop the file
   in and tap **Commit changes**:
   - Health tips: https://github.com/Muedgar/oleanderphysio-v.1.2/upload/main/public/videos/tips
   - Exercises: https://github.com/Muedgar/oleanderphysio-v.1.2/upload/main/public/videos/exercises
   - Patient stories: https://github.com/Muedgar/oleanderphysio-v.1.2/upload/main/public/videos/stories
   - Community: https://github.com/Muedgar/oleanderphysio-v.1.2/upload/main/public/videos/community
   - Inside the clinic: https://github.com/Muedgar/oleanderphysio-v.1.2/upload/main/public/videos/inside
3. Optional cover picture: upload a `.jpg` with the same name (e.g.
   `shoulder-pain.jpg`) to `public/images/videos`. Without one, the site shows
   the video's first frame.

## Size limits

- **25 MB per file** when uploading on the GitHub website (100 MB is GitHub's
  absolute limit). Aim for **under 15 MB**: most phones can export at 720p, and
  TikTok/Instagram downloads of a 30–60 second video are usually 5–15 MB.
- Longer or bigger videos: put them on YouTube and add the link (below).
- Keep the whole video library modest (a few hundred MB at most) so the site
  stays fast to update.

## More control: content/videos.json

To add a description, two languages, or a YouTube link, edit
https://github.com/Muedgar/oleanderphysio-v.1.2/edit/main/content/videos.json
and copy an existing entry:

```json
{
  "id": "shoulder-pain",
  "category": "tips",
  "shape": "portrait",
  "title": "Shoulder pain",
  "description": "Common causes of shoulder pain and when to see us.",
  "sources": [
    { "language": "English", "src": "https://youtube.com/shorts/XXXXXXXXXXX" },
    { "language": "Kinyarwanda", "src": "/videos/tips/shoulder-pain-rw.mp4" }
  ]
}
```

Categories: `tips`, `exercises`, `inside`, `stories`, `community`.

Only publish videos of patients with their written consent (a parent's for
children), and avoid dates or offers that will go out of date.
