# Adaptation notes

## 1. Legal-safe adaptation constraint

This site reuses the **layout, component structure, motion design and theme-switching idea** of Sushmita Dasari's portfolio (`theme_changing_portfolio`). It must be treated as an adaptation, not a copy of someone else's identity or content.

1. **Permission first.** The source repository ships no licence file. Before publishing, get the owner's written OK (a message is enough) to reuse her layout and code. If she says no, or asks for changes, honour that, remove the credit line in `Contact.tsx` only if she agrees, and redesign the parts she objects to.
2. **Nothing personal is carried over.** Her name, photograph, hero video, turntable sprite, résumé PDF, project text, project metrics, certifications, links and email are all removed. Only code structure and visual design remain.
3. **Credit stays visible.** The footer says the layout is adapted from her portfolio template. Keep it unless she asks otherwise.
4. **Third-party assets.** Fonts (Geist, Geist Mono, Instrument Serif via Google Fonts) and npm packages keep their own licences. Nothing here relaxes them.
5. **Your own likeness only.** The portrait is Jasritha's own photograph. No other person's face or likeness is used or generated.
6. **No fabricated claims.** Nothing on the site states an achievement, number, certification or role that Jasritha's own portfolio does not support.

## 2. Information conflict rules

When two sources disagree, resolve in this order and stop at the first rule that decides it:

1. **Identity and facts belong to Jasritha.** Her résumé (newest) and original portfolio (`portfolio-site/index.html`) are the source of truth; where they differ, the résumé wins (rule 5) for name, education, skills, projects, experience, achievements and links. The friend's site is *never* a source of facts.
2. **Her photograph is the source of her appearance.** Use her real, existing portfolio headshot. Do not alter her face, and do not substitute another person.
3. **The friend's project decides design only** — layout, type, colour, animation, interaction. If her design needs a fact she does not have (a résumé PDF, a certification list, project metrics, a location), that UI is hidden or replaced, not filled with the friend's data or an invented value.
4. **Missing means omitted.** If the portfolio is silent, the site is silent. Examples: no location is shown; no certifications section; no project metrics beyond what is stated; no GitHub repo links for projects that have none.
5. **Conflicts inside her own materials:** the more specific and more recent statement wins (for example, a dated line over a general one). Record the choice here.
6. **Wording.** Her original wording is reused; only trimmed or re-ordered to fit the layout. Layout copy that is not about her (section titles, button labels) is written fresh.

### Conflicts found in this build

| Topic | Sources | Resolution |
|---|---|---|
| Hero figure | Friend's design: full-body walking video of the friend. Jasritha's materials: a still bust headshot. | Rule 3: kept the layout, replaced the video with a transparent cut-out of her headshot (shadow fade and 3D turn kept). |
| Skills-orbit figure | Friend's design: 80-frame turntable of the friend. Jasritha has no turntable of herself. | Rule 3/4: her cut-out portrait swings side to side instead of rotating a full turn. |
| Résumé download | Friend's design has résumé buttons. Jasritha's materials have no résumé file. | Rule 4: buttons replaced with "Get in touch" and a LeetCode link. |
| Certifications | Friend's design has a certifications grid. Jasritha lists none. | Rule 4: section hidden until `certifications` in `data/portfolio.ts` has entries. |
| Project figures | Friend's projects show metrics. Jasritha's projects state none. | Rule 1/4: metrics show only facts from her portfolio (status, "Finalist", "Live"). |
| Repo links | Friend's cards show Source / Private repo. Jasritha's project cards link to live apps, not repos. | Rule 4: cards link to the live app; no repo buttons or "private" labels. |
| Photo | Uploaded casual photo (embroidered kurta) vs. blazer headshot already in her portfolio. | Rule 2: the existing blazer headshot is used; the casual photo is not edited. |
| Field of study | Her education says Computer Science and Engineering; her tagline says data engineering for AI. | Both kept: degree is CSE, focus area is data engineering for AI. |
| CGPA | Portfolio: 8.85. Résumé: 8.9. | Rule 5: résumé is newer and more specific to the term; 8.9 used. |
| Projects | Portfolio lists 6 (incl. CodeSense, Art in Seashores). Résumé lists 4. | Rule 5: the résumé's 4 are shown; the other two are left out until you want them back. |
| Project detail | Portfolio descriptions are short; résumé has results (5.2% error, 629 images, 40/40 tests). | Rule 5: résumé wording and figures used. |
| Education | Portfolio omits school-level education; résumé includes ICSE. | Rule 4: added from the résumé. |
| Hero walking video | Friend's site plays a video of her. No video of Jasritha exists. | Still portrait by default. Set `heroVideo: true` in `data/portfolio.ts` after adding your own video files (see README). |
