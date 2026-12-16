# IMMENSIVA · Collective Cartographies

Barcelona, 16 December 2026. A static Catalan, English and Spanish edition of the festival site. Vercel serves only `public/`. Preview from this folder with `python -m http.server 8806 --bind 127.0.0.1 --directory public`. Open the site at http://127.0.0.1:8806/.

## Editing

- Catalan is the default in index.html. Keep ca.html identical for existing links. English and Spanish use en.html and es.html. The opening in intro.js uses the official wordmark once per tab. Direct links and reduced motion skip the opening. The menu, programme, team, project order and archive routes live in app.js. The audio and film controls are in art.js.
- The archive files contain one object keyed by stable record ID per language. Each record holds the title, year, source link, language and sanitized editorial HTML. Keep the keys stable for shared links such as #archive/2024 and #read/esp-immensiva-days-2026. The source-to-route inventory is in sources.tsv. Named artist entries in people.js combine available language versions. The full original artist list is also readable at #read/artists.
- The 2019 launch precedes the seven annual editions. The older 2023 calendar URL contains a 2022 programme and is grouped with that year. The 2026 exhibition uses the seven projects credited by name in Espronceda’s programme. Earlier proposals and calls are historical records. Some records are only available in their original language.
- This is a snapshot. Links to the original records, external films, document downloads, project portfolios and partner services still require an internet connection. Contact goes to the institute via email. No analytics, form database or newsletter service is installed.

## Media

Opening photographs and film excerpts come from the ESPRONCEDA archive. The master was Immensiva 2026 - ESPRONCEDA_1226mp4.mp4. The moving sequences use headset footage around 02:43, 02:51, 03:55, 04:20, 04:27, 08:56 and 09:01. Web Audio is an original optional sound layer. The historic archive retains published artist images, posters and programme materials. All rights remain with their respective authors and organisations.

The shared gallery shot comes from 04:19.76–04:23.08 in the master. It plays at 00:03.44–00:06.76 of festival.mp4. If the edit changes, update the framing interval in art.js so the portrait crop stays aligned with the shot.

All seven project cards use silent excerpts with stills for reduced motion. O, Modern Fossils and Imaginary Lines come from the master at 03:10.04, 06:29.08 and 07:24.92 respectively. Lord Lyrical uses the original headset capture ScreenRecording_2026.11.02-17.03.57.mp4 at 01:41.90. Feu Bleu opens on the artists’ FeuBleu_poster.png, cuts to the master at 03:28.88 and returns to the poster. The project view shows the complete poster.

Ancient Future Underwater and Relats de la Terra use the master's in-work recordings at 08:22.24 and 05:27.28. The About image is a frame from the same film at 04:27.56.

## Project films and artists

The project pages at `#work/1` through `#work/7` load a film with sound only on request. The files in `public/films/` share their names with the silent previews in `public/media/`. The player shows the running time in whole seconds. Update the display times, translated artist profiles and supplied social handles in `public/residents.js` when revising a project.

| Work | Archive film | In and out |
|---|---|---|
| Modern Fossils | ESPRONCEDA festival master | 06:07.24–07:00.44 |
| Imaginary Lines | ESPRONCEDA festival master | 07:01.40–08:07.60 |
| Feu Bleu | ESPRONCEDA festival master | 03:24.72–03:52.84 |
| Ancient Future Underwater | ESPRONCEDA festival master | 08:07.72–08:54.56 |
| Relats de la Terra | ESPRONCEDA festival master | 05:08.28–06:07.08 |
| Lord Lyrical | ScreenRecording_2026.11.02-17.03.57.mp4 | 00:05.96–02:39.54 |
| O | ESPRONCEDA festival master | 02:42.04–03:24.72 |

Festival excerpts retain the master’s original sound and embedded subtitles. The square Lord Lyrical capture omits the headset menus. Profiles and portraits draw on the artists’ supplied biographies and the IMMENSIVA 2026 cohort dossier. Aimi Sekiguchi and Jeru the Damaja appear in frames from the festival master. Background on Jeru’s recording career also comes from his [press kit](https://thefunkypandas.com/press-kit.html) and the [Amsterdam Dance Event biography](https://www.amsterdam-dance-event.nl/en/artists-speakers/jeru-the-damaja/24647/).

## Editions and partner credits

The images, stories and captions for 2020–2026 are in editions.js. The selected year opens at #archive/2025 and a specific frame at #frames/2025/2. Keep the order stable when adding photographs. The year pages retain the original catalogue entries and open the festival posters separately.

The 2025 diptych uses two recordings from the IMMENSIVA Expo 04.12 folder in ESPRONCEDA’s archive, dated 5 December 2025. The left panel uses 00:00.02–00:02.87 from 10.23.55 and the right uses 00:04.12–00:06.97 from 10.23.33. Both are silent and play at the same reduced speed. The additional Expo stills are from the selection for the festival website. The 2026 reel uses space.mp4 from the festival master. Earlier galleries use photographs, published works and edition graphics from the two source sites. The 2020 Venice VR photograph is by Jacopo Salvi, courtesy of La Biennale di Venezia.

The six featured credits in partners.js follow the 2026 Expo poster. STYLY, PICO and Barcelona come from the 4K festival film at 09:39. The spark and XR4Europe marks come from the archived SPARK_XR4Europe presentation. The Generalitat de Catalunya artwork retains the Departament de Cultura credit. The past editions use the 24 published IMMENSIVA network marks and additional artwork from official festival, residency and event materials. Some marks are only available on the original posters. Keep the full set available without animation and preserve each logo’s aspect ratio. The December showcase remains in the archive.

DM Sans is licensed under the SIL Open Font License, included with the font.
