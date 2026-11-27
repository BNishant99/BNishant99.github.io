# Nishant Vinod Bhorkar — Research Portfolio

A static website (plain HTML/CSS/JS, no build step) based on the portfolio design mockup.
Open `index.html` in a browser to view it locally.

## Structure

```
index.html          Home: intro, featured video, research areas, selected projects
research.html       All research topics
topic.html?t=…      Projects inside one topic
project.html?p=…    One project: main video, description, video/image gallery
experience.html     Work timeline + CV button
publications.html   Publications by year, filterable by type
about.html          Bio, education, interests, skills, contact
assets/js/content.js   ← ALL TEXT AND MEDIA LINKS LIVE HERE
assets/js/main.js      Page rendering (normally no need to edit)
assets/css/style.css   Design (colours at the top)
assets/media/          Videos and images
assets/files/          CV PDF
```

## Editing content

Everything is in `assets/js/content.js`. Replace every `PLACEHOLDER`.

- **Add a project:** copy a block in `projects`, give it a unique `slug`, and set `topic`
  to one of the topic slugs. Set `featured: true` to show it on the homepage.
- **Add a topic:** add an entry to `topics`. It appears automatically on the Research page.
- **Videos:** save as `.mp4` (H.264), ideally under 10–15 MB, in `assets/media/`, then set
  `video: "assets/media/name.mp4"`. Project-card videos play muted on hover.
  For long videos, upload to YouTube and use `{ caption: "…", youtube: "VIDEO_ID" }` in a gallery.
- **Images:** set `cover` (project/topic thumbnail) or `image` (gallery item).
  Use 16:9 images. If no media is given, an illustrated placeholder is drawn instead.
- **Publications:** add entries to `publications`; your name (`fullName`) is bolded automatically.
- **CV:** put the PDF at `assets/files/Nishant_CV.pdf` (or change `cv`).

Compress a video with ffmpeg:
```
ffmpeg -i input.mov -vcodec libx264 -crf 26 -preset slow -an -vf "scale=1280:-2" output.mp4
```
(`-an` removes audio, which is fine for muted simulation clips.)

## Publishing (free)

- **GitHub Pages:** push this folder to a repository, then Settings → Pages → deploy from the `main` branch root.
- **Netlify:** drag and drop this folder at app.netlify.com/drop.
- A custom domain (e.g. nishant.com) can be added in either service.

Use only your own research visuals. Do not publish confidential employer material or unpublished sensitive results.
