# Asset provenance and license audit

Audit date: 2026-07-17.

| Repository asset | SHA-256 | Dimensions | Provenance |
|---|---|---:|---|
| `assets/world-atlas.png` | `2e15ffae1cb26fb9675929e9b3cfe8b1c12d4c64f1701a3c42ac03f840650820` | 1536×1024 | Generated for this project with OpenAI image generation on 2026-07-17; copied byte-for-byte from the retained generation output. |
| `assets/community-center-atlas.png` | `e6f538e1abf079f12ac04461d522865b8568d4f77f564a80c190c4ca015aaa6e` | 1536×1024 | Generated for this project with OpenAI image generation on 2026-07-18 using `world-atlas.png` as a style/world-continuity reference. Canonical landmarks: Welcome Center gate, Moonlit Market, Dungeon Grove, Town Hall dome, Community Commons/Federation HQ castle, and Starlit Library observatory. |
| `assets/icon.png` | `102d222d24e54d234a60f42a9e13f83c3db8db1ad8d1c6837a48d3d2bc0e4134` | 1254×1254 | Generated project sigil from the same project-owned generation session. |
| `assets/adaptive-icon.png` | same as icon | 1254×1254 | Byte-for-byte reuse of the generated sigil. |
| `assets/favicon.png` | same as icon | 1254×1254 | Byte-for-byte reuse of the generated sigil. |
| `assets/splash.png` | same as icon | 1254×1254 | Byte-for-byte reuse of the generated sigil. |

No downloaded stock art, RPG Awesome glyphs, Phosphor icons, avatar assets, fonts, music, or sound files are embedded in the audited slice. Custom sigils in `src/ui/Icons.tsx` are repository-authored SVG code.

All installed direct JavaScript dependencies report MIT licenses except TypeScript, which reports Apache-2.0. Package names and versions remain governed by `pnpm-lock.yaml`; transitive notices should be regenerated before public distribution. The repository has no public project license, so distribution terms must be selected separately. OpenAI-generated asset use must remain consistent with the applicable OpenAI terms and the project's own trademark review.

Known asset work: create appropriately cropped/resized Android adaptive layers, favicon, and splash variants instead of shipping the same 1254×1254 bitmap in all roles; add alt-text/art-direction records and any future third-party notices at import time.
