# Adding a video to the website

Videos appear on the **Videos** page (oleanderphysio.com/videos/), and the first
three health tips also appear on the home page. You can add a video from a phone
or computer, using the GitHub website. The live site updates by itself about two
minutes after you save.

## Option A: a YouTube link (best for long videos)

1. Upload the video to the clinic's YouTube channel.
2. On GitHub, open `content/videos.json` and tap the pencil (Edit).
3. Copy an existing entry and change it, using the YouTube link as `src`:

```json
{
  "id": "shoulder-pain",
  "category": "tips",
  "shape": "portrait",
  "title": "Shoulder pain",
  "description": "Common causes of shoulder pain and when to see us.",
  "sources": [
    { "src": "https://youtube.com/shorts/XXXXXXXXXXX" }
  ]
}
```

4. Tap **Commit changes**.

## Option B: upload the video file (videos under 25 MB)

1. Make the file small: export at 720p. Name it with lower-case letters and
   dashes, e.g. `shoulder-pain.mp4`.
2. On GitHub, open the `public/videos` folder, tap **Add file → Upload files**,
   choose the file and tap **Commit changes**.
3. (Optional) Upload a cover picture to `public/images/videos`, e.g.
   `shoulder-pain.jpg`.
4. Add an entry to `content/videos.json` as above, with
   `"src": "/videos/shoulder-pain.mp4"` and
   `"poster": "/images/videos/shoulder-pain.jpg"`.

## Two languages

Give a video two sources and the site shows an English / Kinyarwanda switch:

```json
"sources": [
  { "language": "English", "src": "/videos/shoulder-pain-en.mp4" },
  { "language": "Kinyarwanda", "src": "/videos/shoulder-pain-rw.mp4" }
]
```

## The fields

| Field | What to write |
|---|---|
| `id` | A short unique name, lower-case with dashes |
| `category` | `tips`, `exercises`, `inside`, `stories` or `community` |
| `shape` | `portrait` for phone videos, `landscape` for wide videos |
| `title` | The video's title |
| `description` | One short sentence |
| `sources` | One or more video files or YouTube links |

Keep a comma between entries, and only publish patient videos with the
patient's written consent (a parent's for children).
