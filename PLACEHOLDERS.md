# Open placeholders

Content that is still missing before the site can go live. Nothing here should be made up;
each item needs real information from the business owner.

| Item | Where | Current state |
|---|---|---|
| Legal notice (Impressum) | Footer link in `index.html` | Link points to `#`, page and text missing; no option chosen yet |
| Privacy policy (Datenschutz) | Footer link in `index.html` | Link points to `#`; the business owner will provide the text |
| Domain, `og:url`, `og:image` | `<head>` of `index.html`, `url`/`logo` in the JSON-LD | Left out until the final domain is registered. Preferred: vital-movement-center.com or vmc.com (not registered yet) |
| Canonical link | `<link rel="canonical">` in `index.html` | Missing, needs the final domain |
| `robots.txt` | Repository root | Missing; its sitemap line needs the final domain |
| `sitemap.xml` | Repository root | Missing, needs absolute URLs of the final domain |
| Approval of the Kinesiology Taping pop-up text | `taping` entry in `service-info.js` | Shown as taken from the Facebook post; approval not answered yet |

## Done

| Item | Resolution |
|---|---|
| Opening hours | "By appointment only" (contact block in `index.html`) |
| Street address | Intentionally not shown; the business does not want a public address. Service area plus "Home service available" instead |
| Pop-up details for Personal Medical Training | `training` entry in `service-info.js` |
| Pop-up details for Wellness Massage | `massage` entry in `service-info.js`, including prices |
