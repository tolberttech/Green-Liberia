# Voices for a Green Liberia (VGL) Media

The website of VGL Media, Monrovia. Plain HTML, CSS and JavaScript with no build step: edit a file, then publish.

## Pages
| File | What it is |
| --- | --- |
| `index.html` | Home |
| `about.html` | Mission, vision, ten objectives, organization facts |
| `work.html` | Six areas of work and the six-step community model |
| `issues.html` | Ten issue guides, each with a direct link such as `issues.html#flooding`, and the quiz |
| `calendar.html` | Thirteen environmental dates with reminders |
| `environmental-hour.html` | The radio program |
| `newsroom.html` | Discussions, campaigns and documented action |
| `gallery.html` | Nine photographs with a full-screen viewer |
| `partners.html` | Partnership |
| `action.html` | Clean-up planner, invitation maker and pledge card maker |
| `contact.html` | Contact details and message form |
| `privacy.html`, `404.html` | Privacy, and the page shown for a wrong address |

`styles.css`, `site.js` and `motion.js` are shared by every page. `action.js`, `contact.js`, `gallery.js` and `quiz.js` belong to one page each. `calendar.js` runs the calendar page and the "next date" on the home page. `sw.js` keeps visited pages readable offline.

## Publish
**Merging to `main` publishes the site automatically**, because Settings > Pages > Source is set to deploy from the branch. To make publishing manual, change Source to GitHub Actions, then use Actions > **Publish VGL Media website** > Run workflow. That workflow copies every page and asset, and stops if any internal link is broken. To run the same check yourself: `python3 .github/check_links.py .`

## Common edits
- **Broadcast times:** replace the text in the `id="schedule"` section of `environmental-hour.html`.
- **Quiz:** questions are in `quiz.js`, correct answer first. Keep them matched to the figures in `issues.html`.
- **Calendar date:** change it in both `calendar.html` and the list at the top of `calendar.js`.
- **New video:** copy one `<li>` in the `vids` list in `newsroom.html` and `index.html`.
- **New photograph:** add 800 and 1400 pixel wide WebP versions, then copy a `<figure>` in `gallery.html`.
- **New page:** copy an existing one, add it to the footer and `sitemap.xml`, and add a line to `INDEX` in `site.js` so that search finds it.
- **Header or footer:** these are repeated in every HTML file, so change them all.
- **Replacing an image under the same filename:** change the `CACHE` name in `sw.js`, or returning visitors keep the old one.
- **Custom domain:** replace `https://tolberttech.github.io/Green-Liberia/` in every page and `sitemap.xml`, and remove `/Green-Liberia` from the paths in `404.html`.

## Design
- Colors come from VGL's own photographs: the painted wall behind the team (`--wall`) and the volunteers' shirts (`--sun`, `--sea`, `--leaf`). Each page opens in one of them and the header matches.
- Headlines use Archivo at a condensed width, text uses Archivo regular. Both are served from this site (SIL Open Font License).
- The `cut-*.webp` files are people cut out of VGL photographs and placed on plain color. The people themselves are not altered. In `cut-sweep`, a partly hidden person in the background is left out.
- Every photograph on the site shows a real VGL activity. Stock pictures and one digitally altered picture were removed in the redesign.

## Motion
- `motion.js` runs the header color change, the home page slideshow, the voice trace, and the step and sum sequences. The rest is CSS in the block marked "Motion".
- Every page is complete without it. Visitors who ask their device for reduced motion get a still page, with the slideshow as ordinary photographs.
- **Home page slideshow:** photographs change every five seconds (`HOLD` in `motion.js`) and visitors can pause, swipe or tap the bars. Each `<figure>` in the `story` section has a `data-min` value, the camera time in minutes after midnight (9:34 is 574). The times are read from the stamps on the photographs, so use real ones when changing it.
- The voice trace runs for under five seconds and then rests, and the slideshow has a pause button.

## Content notes
- Organization text comes from the VGL profile (`PROFILE Voices for a Green Liberia.docx`).
- Figures in `issues.html` link to their sources and were checked in December 2026. Review them yearly.
- Clean-up planner quantities are starting estimates set in `KIT` in `action.js`, not an official standard.
- YouTube and Facebook load only after the visitor presses a button. Nothing typed on the site is sent or stored by it.
- `file_00000000d0188243baf20b9f515b8f73.png` (logo) and `vgl-studio-1300.jpg` are kept as source files and are not published.
