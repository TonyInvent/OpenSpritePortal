# Maintaining the site

- Edit English pages in `docs/` and Chinese counterparts under `i18n/zh-Hans/docusaurus-plugin-content-docs/current/`. Keep filenames and stable route IDs aligned. Tags and chronology for development posts should match across locales.
- Set landing-page facts and project repositories in `data/project.json`. Update `SOURCE_MAP.md` when an evidence commit changes. Prefer commit links, release tags and artifact hashes for technical claims.
- Add authorized images under `static/media/` with descriptive alt text. State the robot revision and distinguish a rendered model from physical hardware. Link to upstream for large videos, weights and mesh sets.
- Refresh hardware pages with `node scripts/sync-hardware.mjs /path/to/open_sprite_BOM`. Check the upstream license and notice, inspect the HTML diff, and retest the BOM enhancement and inter-page links. The stock hardware pages remain in English.
- To re-render the product images, run `python scripts/export-studio-mesh.py <locked-mujoco-scene.xml> /tmp/opensprite-studio.obj` with MuJoCo and NumPy, then `swift scripts/render-studio.swift /tmp/opensprite-studio.obj static/media` on a Mac with Metal access. Use the model revision in the source map. The legacy gallery poster has its own `render-model.py` script.
- Capture a matching poster for the current product video with `swift scripts/extract-video-poster.swift <released-mp4> static/media/sprite-r1-poster.jpg` on macOS.
- Before review, run `pnpm typecheck`, `pnpm build`, and `pnpm verify`. Verify both languages in the production preview.
