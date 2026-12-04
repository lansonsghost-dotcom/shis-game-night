# Shi's Game Night — website

Plain static HTML/CSS/JS. No build step, no framework, no external assets —
everything in this folder is the whole site, ready for GitHub Pages as-is.

## File layout

```
index.html              Home / face page: hero, games slideshow, About (the promise)
games.html              Games tab: selection grid of her games
programs.html           Programs tab: selection grid of her other programs
games/trivia-game.html  The Trivia Game's own page (its own quiz-night theme)
games/_template.html    Reusable template for a NEW game/program page (copy it)
games/trivia-theme.css  The Trivia Game page's OWN theme (loaded after style.css)
style.css               Shared styles + the business theme (retro pink/purple/black)
script.js               Shared scripts (the homepage slideshow)
sitemap.xml             Page list for search engines
robots.txt              Search-engine rules + sitemap pointer
```

## Adding a new game or program

She has more ideas coming — the site is built to grow. Three copy-a-block spots,
each marked with a comment in the code:

1. **New page:** copy `games/_template.html`, rename it (e.g. `games/my-new-game.html`),
   and follow the "FILL IN" comments inside. The template already has the header/nav,
   a details section, a video slot, and the Gumroad placeholder.
   **Themes:** the retro pink/purple/black theme in `style.css` is the *business*
   theme — it applies to the homepage, Games index, and Programs index only.
   Every game/program page carries its **own** theme, themed to that program
   itself: copy `games/trivia-theme.css`, rename it, and change the colors to fit
   the new program (the Trivia Game uses navy & gold game-show colors, for example).
2. **Selection grid:** in `games.html` (or `programs.html`), copy one whole
   `<a class="card">…</a>` block between the "CARDS START / CARDS END" comments
   and change the tag, title, line, and link. On `programs.html`, delete the
   "Coming soon" empty-state block when the first program card goes in.
3. **Homepage slideshow:** in `index.html`, copy one whole `<div class="slide">…</div>`
   block between the "SLIDES START / SLIDES END" comments and change the title,
   line, and link. Arrows and dots handle themselves.

Also add the new page's URL to `sitemap.xml` so search engines find it.

## The Gumroad embed (placeholder for now)

Her Gumroad store is https://shianna12.gumroad.com — but no products are live
there yet, so there is nothing to embed yet. On `games/trivia-game.html` the buy
area is marked with this comment:

```
<!-- GUMROAD EMBED GOES HERE once the Trivia Game product is live on shianna12.gumroad.com -->
```

Until then the page shows a "Get it on Gumroad" button that links to her store.
Once the Trivia Game product is live, paste Gumroad's embed code for that product
where the comment sits (the same spot exists in `games/_template.html` for future
pages). The footer of every page also links to her store.

## Video slots — drag and drop

Each game/program page (and the template) has a drag-and-drop video slot.
Drop a video file named **`demo.mp4`** into the `videos/` folder next to the
page (for the Trivia Game: `games/videos/demo.mp4`) and it plays on the page
automatically — no code changes. Until a file is there, the page shows a
styled "Gameplay video coming soon" note instead. Keep videos under 100 MB
(GitHub's file limit); short demo clips are ideal.

## Deploying

Deploying = pushing the contents of this `site/` folder to a **public** GitHub
repo with GitHub Pages enabled (Settings → Pages → deploy from the main branch,
root folder). Her game source code stays in its own private repo — only these
website files go in the public one.

The sitemap and robots.txt currently use this base URL:

```
https://lansonsghost-dotcom.github.io/shis-game-night/
```

If the repo is named something other than `shis-game-night`, update the base URL
in `sitemap.xml` and `robots.txt` to match the real Pages address.
