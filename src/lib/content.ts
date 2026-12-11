export type FaqItem = { q: string; a: string };

export const thumbnailGuide = `
How to download a YouTube thumbnail in Max HD (and why previewing it first matters)

YouTube thumbnails are the billboard of every video in a feed. A strong still can double click-through rate; a cropped or muddy one can bury an otherwise great edit. CreatorKit’s YouTube Thumbnail Downloader & Previewer runs entirely in your browser: you paste a public YouTube link, we extract the eleven-character video ID, and we load the official stills YouTube already hosts on i.ytimg.com. Nothing is uploaded to our servers because we do not have any.

Start by copying a watch URL (youtube.com/watch?v=…), a short link (youtu.be/…), a Shorts URL, an embed URL, or even a Live URL. You can also paste the raw video ID. Hit preview. The tool validates the ID, then requests maxresdefault.jpg (the highest public resolution, typically 1280×720), hq720.jpg, sddefault.jpg, hqdefault.jpg, and smaller fallbacks. If a video was published before YouTube generated a true max-resolution still, the CDN may return a tiny 120×90 placeholder. We detect that and fall back so you are not downloading a grey square by mistake.

Use the Max HD button when you need a file up to 1280×720 for mood boards, end screens, or comparing your own custom thumbnail against the auto-generated frame. It requests YouTube’s highest public still, which is typically 1280×720. Thumbnail files download directly to your device as JPGs.

The live Desktop vs Mobile preview is the part most “thumbnail grabbers” skip. Desktop YouTube shows a wide 16:9 card with title, channel name, and view metadata beneath the image. Mobile YouTube stacks a slightly tighter card, larger type, and a circular avatar. Text that looks balanced in Photoshop’s 1280×720 artboard can sit under a duration badge or feel cramped on a phone. Drop your downloaded still into this preview before you upload. Check contrast against the dark YouTube chrome, keep faces out of the lower-right duration pill, and avoid tiny type that vanishes on a small screen.

For any channel, design at 1280×720, keep safe margins of about 5–8% on every edge, and test both light-on-dark and dark-on-light treatments. YouTube compresses uploads, so oversaturated reds and ultra-thin fonts degrade first. Preview on this page, then upload in YouTube Studio. Because the extractor never sends your URL to a backend, you can even work on unlisted videos whose IDs you already know — the stills are fetched directly from Google’s image hosts in your browser.

Respect copyright. Only download thumbnails for videos you own, videos you have permission to use, or fair-dealing / fair-use research such as competitive analysis. Redistributing someone else’s custom art as your own is a policy and legal risk. CreatorKit is a preview and download convenience, not a license.

When you are done, jump to the File Size Calculator to plan the render, or the Safe-Zone Checker if the same campaign also needs a 9:16 cutdown. All three tools stay on-device so you can work on client projects without parking assets on a third-party server.
`.trim();

export const thumbnailFaqs: FaqItem[] = [
  {
    q: "What YouTube URL formats are supported?",
    a: "Watch, youtu.be short links, Shorts, embed, live, music.youtube.com, youtube-nocookie.com, mobile m.youtube.com, and a raw 11-character video ID all work. The parser reads the v= parameter or the path segment after /shorts/, /embed/, /live/, or /v/.",
  },
  {
    q: "What is the maximum thumbnail size?",
    a: "YouTube’s public thumbnail CDN typically tops out at 1280×720 (maxresdefault.jpg). Choose Max HD to request the highest public still available for the video.",
  },
  {
    q: "Does this tool store the videos I look up?",
    a: "No. Extraction, image requests, and downloads happen in your browser. We do not run a thumbnail proxy or database.",
  },
  {
    q: "Why did HD fail and HQ work?",
    a: "Older or low-resolution uploads sometimes lack maxresdefault.jpg. YouTube then serves a 120×90 placeholder. The previewer detects that and offers the next real size.",
  },
  {
    q: "Can I use a downloaded thumbnail commercially?",
    a: "Only if you own the video, have a license, or your use qualifies as fair use / fair dealing. The file is a copy of YouTube-hosted artwork, not a new license from CreatorKit.",
  },
];

export const bitrateGuide = `
How to calculate video file size from bitrate, duration, resolution, and FPS

Storage and upload time are the unglamorous half of YouTube production. A 12-minute 4K timeline that “looks fine” in Premiere can explode into tens of gigabytes at a high bitrate, then stall on a slow home connection or a busy hotspot. CreatorKit’s Video File Size & Bitrate Calculator turns the export dialog into a back-of-the-napkin estimate you can trust before you hit Render.

The physics are simple. Bitrate is how many bits the encoder spends each second. Multiply video bitrate (in megabits per second) by duration (in seconds) and divide by eight to get bytes. Add audio: a stereo AAC track at 320 kbps is small next to 4K video, but a 90-minute podcast-style cut adds up. The formula we use is:

(videoMbps × 1,000,000 + audioKbps × 1,000) × durationSeconds / 8 = file size in bytes.

Resolution and FPS do not change that equation if you lock a constant bitrate. They do change what bitrate you should pick. YouTube’s recommended upload bitrates (SDR) are roughly 8 Mbps for 1080p at 24/30 fps, 12 Mbps for 1080p at 60 fps, 16–24 Mbps for 1440p, and 35–68 Mbps for 4K depending on frame rate. Our recommended-bitrate toggle fills those starting points so you are not guessing. If you then raise FPS from 24 to 60 at the same Mbps, quality per frame drops — you will see bits-per-pixel fall in the readout. That is why 60 fps sports and gaming channels in the US often budget more Mbps, not just more frames.

Worked example: a 10-minute (600-second) 1080p30 tutorial at 8 Mbps video plus 320 kbps audio is (8,000,000 + 320,000) × 600 / 8 = 624 MB. The same piece in 4K60 at 68 Mbps is several gigabytes. Creators on metered connections or uploading over hotel Wi-Fi can check this tool before overnight renders.

Use minutes and seconds for accuracy. A “15-minute” video that is actually 14:47 saves a few percent; a 15:20 cut does the opposite. Match the FPS to your timeline (24 for cinematic YouTube, 30 for talking-head, 60 for gameplay). If you use VBR, treat the calculator as a ceiling: enter the target maximum bitrate. Two-pass VBR often lands 10–20% under CBR at the same cap.

After you have a number, compare it to disk and to YouTube’s processing. Huge 4K masters are fine for an archive drive; they are painful as a daily mezzanine. Many editors keep a 1080p H.264/H.265 proxy for review and only push 4K for the hero upload. Pair this calculator with the Thumbnail Downloader when you package the listing, and with the Safe-Zone Checker when you cut a 9:16 for Shorts. Everything stays in the browser — no project files leave your machine.

Finally, remember compression is not quality. Bits-per-pixel is a sanity check, not a promise. High-motion 4K needs more bits than a static talking head at the same resolution. If the estimate looks small for fireworks or football, raise Mbps before you blame the encoder.
`.trim();

export const bitrateFaqs: FaqItem[] = [
  {
    q: "Does FPS change the file size if bitrate is fixed?",
    a: "Not at constant bitrate. FPS changes how those bits are spread across frames. Higher FPS at the same Mbps usually means less quality per frame, which is why we also show bits-per-pixel.",
  },
  {
    q: "Should I use MB (decimal) or MiB (binary)?",
    a: "Drives and YouTube generally talk in decimal MB/GB (1 GB = 1,000 MB). Some OS file dialogs show MiB/GiB. We display both so the number matches whichever screen you are comparing.",
  },
  {
    q: "Where do the recommended bitrates come from?",
    a: "They track YouTube’s public recommended upload bitrates for SDR video, rounded for 24/30/60 fps at 720p, 1080p, 1440p, and 4K. HDR and 48 fps sit between those rungs — bump Mbps if you shoot HDR.",
  },
  {
    q: "Is audio included?",
    a: "Yes. Set audio kbps (320 is a safe YouTube-quality default). Mute or music-only beds can drop to 128–192 kbps if you need to shave a little size.",
  },
  {
    q: "Will VBR match this estimate?",
    a: "Treat the result as an upper bound when you enter your maximum bitrate. Average VBR is often lower on talking-head content and closer to the cap on high-motion games.",
  },
];

export const safeZoneGuide = `
How to check Instagram Story, TikTok, YouTube Shorts, and Instagram Reels safe zones before you export

Vertical video is no longer a side format. Shorts, Reels, and TikTok are how many viewers meet a channel for the first time. The painful part is not the 9:16 crop — it is the chrome. Captions, username rows, like columns, search icons, and bottom navigation sit on top of your frame. Text that was perfectly readable in Premiere can vanish under an app button or caption bar.

CreatorKit’s Social Media Safe-Zone Checker supports images (PNG, JPG, or WebP) and videos (MP4, WebM, or MOV) with realistic UI overlays for TikTok, YouTube Shorts, and Instagram Reels. Your file is opened locally in your browser and displayed in a 9:16 stage; it never leaves your device. Switch platforms with one tap. If your file is not close to 9:16 we warn you, then letterbox or cover so you can still judge the layout.

What to look for. On TikTok, the right-side stack (profile, like, comment, bookmark, share) and the spinning record sit over the lower-right third. Usernames and captions occupy a band above the home bar. On YouTube Shorts, likes, comments, share, and remix hug the right edge while the title and channel row compete with captions near the bottom; a search icon and camera live at the top. Instagram Reels add a similar right rail plus audio credits and a more compact caption. If your hook text, price, or URL lives in those bands, it will be eaten on device.

Instagram Stories use a different viewing rhythm: progress bars and the account header sit at the top, while reply and reaction controls occupy the bottom. Keep a brand name, product, or call to action away from both edges, and leave the central area open enough for the Story to read at a glance. For an Instagram Story Safe Zone check, select the Story preset and keep critical information clear of those controls. For a TikTok & Reels Ads Safe Zone review, treat buttons and captions as occupied space, place offer text and disclaimers well inside the frame, and preview the final CTA in the actual ad placement before launch.

A practical rule: keep essential type and logos inside a center “safe” rectangle — roughly the middle 80% of width and the middle 70% of height, with extra padding at the bottom for captions. Burned-in subtitles should sit slightly higher than you would place them on a clean 9:16 because every app draws its own caption layer. Faces in talking-head Shorts belong in the upper two-thirds so the chin is not covered by the username.

Export stills at 1080×1920 (or 1080×1920 from a 4K timeline) so the overlay matches the pixels you will ship. If you design on 4K vertical (2160×3840), the same proportions apply; upload a JPEG still. Check all three overlays even if you only post to one app today — clients almost always ask for a recut, and a thumbnail-safe composition travels.

Do not upload competitor faces or private client frames to random “online overlay” sites. This checker is local by design. Clear the image when you finish a confidential job. Pair it with the Thumbnail Downloader when the same campaign needs a 16:9 YouTube listing, and with the File Size Calculator when the vertical master is 60 fps 4K and you need to know whether it will fit on a preview stick.

If text collides, move it — do not shrink it below about 7% of frame height for hooks. Mobile thumbs and bright daylight reflections forgive large type and punish clever lockups. Recheck after you add captions in CapCut or Premiere’s caption track, because those sit in the same danger zone as the native UI.
`.trim();

export const safeZoneFaqs: FaqItem[] = [
  {
    q: "Where should text go in an Instagram Story?",
    a: "Keep key copy clear of the top progress/header area and the bottom reply controls. The Story preset shows common interface bands; check the actual placement because platform layouts can change.",
  },
  {
    q: "Can I use this to check TikTok and Reels ads?",
    a: "Yes, use the TikTok or Instagram Reels overlay to identify common areas covered by controls and captions. Ad placements vary, so leave extra room around CTAs, disclaimers, and essential product details and review them in the platform preview.",
  },
  {
    q: "What aspect ratio should I upload?",
    a: "9:16 is the target (for example 1080×1920). Ratios within about 5% still work. Other ratios can be uploaded but will be fitted into a 9:16 stage so the overlay stays honest.",
  },
  {
    q: "Are my images or videos uploaded to a server?",
    a: "No. Images (PNG, JPG, WebP) and videos (MP4, WebM, MOV) are opened locally in your browser and displayed on the page. Your file never leaves your device.",
  },
  {
    q: "Are the overlays pixel-perfect to every app version?",
    a: "They match current high-level chrome (right-side actions, captions, top icons, bottom navigation) used across iOS and Android. Apps A/B test spacing, so always leave extra padding.",
  },
  {
    q: "Do burned-in captions count as safe?",
    a: "Only if they sit above the caption/username band. Native captions plus your burned-in captions will stack and collide. Preview with the overlay, then nudge the lower third up.",
  },
  {
    q: "Can I check landscape or 1:1 posts?",
    a: "This tool is built for 9:16 Shorts, Reels, and TikTok. Landscape YouTube listings belong in the Thumbnail Previewer instead.",
  },
];
