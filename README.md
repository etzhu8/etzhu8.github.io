# Esther Zhu portfolio: how this site works

This is a "static" site: plain HTML, CSS, and a little JavaScript. There is no
database and no build step. The files you see are the files a visitor gets.
That makes it fast, free to host, and easy to understand.

## What each file does

    index.html                  Home page: hero map + project list + contact
    about.html                  About page: summary, experience, awards, skills
    projects/*.html             One page per project (the case studies)
    assets/css/style.css        ALL the styling. Colors and fonts are at the top.
    assets/js/projects-data.js  The places and projects the home map uses
    assets/js/home-map.js       Builds the map on the home page (Leaflet)
    assets/js/inner-mongolia-map.js   Builds the circle map on that project page
    assets/fonts/               The two typefaces, stored locally
    assets/vendor/leaflet/      The Leaflet library (not my code, do not edit)
    assets/img/                 Images, one folder per project
    assets/papers/              PDFs you link to
    LEARN-LEAFLET.md            Exercises for learning Leaflet using this site

## The three languages, in one sentence each

- **HTML** says what things are (a heading, a paragraph, a link, an image).
- **CSS** says how they look (size, color, spacing, layout).
- **JavaScript** says what they do (here: draw maps and respond to clicks).

## Changing things (start here)

- **Text:** open the .html file in VS Code, find the sentence, change it, save,
  refresh the browser. Keep the tags around it (`<p>...</p>`) intact.
- **Colors and fonts:** the `:root { ... }` block at the top of `style.css`
  holds every color and font. Change `--lapis` and every link changes.
- **Replace a placeholder image:** put your file in `assets/img/<project>/`,
  then replace the grey `<div class="placeholder">...</div>` with
  `<img src="../assets/img/<project>/<file>.jpg" width="1600" height="1000" alt="Describe what the map shows">`.
  Always write alt text: it is what a screen reader says, and it shows up if the
  image fails to load. Exporting maps at about 1600 px wide as JPG keeps pages fast.
- **Add a project:** copy an existing file in `projects/`, rename it, edit the
  text; add a row to the list in `index.html`; add an entry to `PROJECTS` in
  `projects-data.js` (and a place in `PLACES` if it needs a new marker).
- **Move a marker:** edit the lat/lng numbers in `projects-data.js`.
- **Find unfinished spots:** search the whole folder for `TODO`
  (in VS Code, Ctrl+Shift+F or Cmd+Shift+F). The yellow dashed boxes on
  the pages are TODOs too. Delete them as you fill them in.

The header and footer are copied into every page. That is the simplest approach
but it means changing the nav means editing every file. If that gets annoying,
a tool called Eleventy can fill in shared pieces for you. It is a good next skill.

## See it on your computer

Double-click `index.html` and it opens in your browser. For the most reliable
behavior, serve the folder instead. In a terminal, from this folder:

    python3 -m http.server 8000

then visit http://localhost:8000. Tools: install VS Code (free) as your editor.

## Put it online (free): GitHub Pages

1. Create a free GitHub account and a new repository (public) named
   `yourusername.github.io` (this gives you the address https://yourusername.github.io).
2. Upload this folder's contents (the files themselves, not the folder) to the
   repository. GitHub's website lets you drag and drop at first; learning
   `git` is worth it later.
3. In the repository, Settings, Pages: set the source to the main branch.
   After a minute the site is live.
4. Optional: buy a custom domain (for example yourname.com, roughly $12 a year)
   and connect it under Settings, Pages, Custom domain. GitHub's docs walk through
   the DNS records.
Netlify and Cloudflare Pages work the same way if you prefer them.

## Before you launch

- Search for TODO and finish or delete each one.
- Add your resume as `assets/Esther-Zhu-Resume.pdf` (the Resume links point there).
- Add GitHub and LinkedIn links in the footer of each page.
- Check privacy: this site shows your email but not your phone number. Keep it that way.
- Do not publish anything from the Explorer Pipeline work, and ask the Ancient
  World Mapping Center before showing unpublished maps.
- Test on your phone.
- Put the site address at the top of your resume and on LinkedIn.

## Credits

Base map tiles are (c) OpenStreetMap contributors. The attribution
shows on every map and must stay. Fonts: EB Garamond and Instrument Sans (SIL Open
Font License). Maps are drawn with Leaflet (BSD license).
