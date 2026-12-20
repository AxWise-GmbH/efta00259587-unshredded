# Orqanix v16 — Postmortem & FBI-98 Addendum Bundle

RU: Это отдельный архив-дополнение (addendum) к замороженному архиву витрины `orqanix-v15-showcase-static.tar.gz`
(SHA-256 \`cfe002aa06aaac105fae1be0598efb449b0718a99ce0db4e4d81f6b0fd9812d2\`). Архив v15 не изменён и хранится рядом; этот бандл содержит только артефакты v16:
постмортем V8→V16 (RU), карту/данные панелей ФБР (98 панелей), физика seamnet v11 и пилот Epson v16
(VLM-разметка + переупаковка 61 полоски, честный визуальный вывод).
EN: Separate publication addendum for the untouched `orqanix-v15-showcase-static.tar.gz`
(SHA-256 `cfe002aa06aaac105fae1be0598efb449b0718a99ce0db4e4d81f6b0fd9812d2`, stored alongside). Contains v16-only artifacts: postmortem (RU),
FBI 98-panel anchor map/data, seamnet v11 physics, and the Epson v16 pilot
(VLM annotation + 61-strip repack, honest visual conclusion).

## File roles
- `POSTMORTEM_V8_TO_V16_RU.md` — postmortem v8→v16 (RU), incl. §7 addendum on 61-strip repack.
- `fbi_98_panels/fbi_full_anchor_map_v16.json` — full FBI anchor map, 98 panels (EFTA00276784.pdf).
- `fbi_98_panels/fbi_full_panels_v16.json` — extracted FBI panel data, 98 panels.
- `forensics/seamnet_v11_physics_verified.json` — verified seam physics (v11).
- `forensics/seamnet_v11_forensics.json` — raw seamnet v11 forensics.
- `epson_v16_pilot/epson_v16_vlm_manifest.json` — VLM annotation manifest (one-pass).
- `epson_v16_pilot/posthoc_audit_v16_vlm.json` — post-hoc audit vs JShred #356 (VLM run).
- `epson_v16_pilot/epson_v16_repack_manifest.json` — width-aware adaptive repack, 61/61 strips.
- `epson_v16_pilot/posthoc_audit_v16_repack.json` — post-hoc audit vs JShred #356 (repack run).
- `epson_v16_pilot/epson_v16_vlm_vs_v15_vs_jshred_dark.png` — visual: VLM run vs v15 vs JShred.
- `epson_v16_pilot/epson_v16_repack_vs_v16_vs_jshred_dark.png` — visual: repack vs v16 vs JShred.
- `MANIFEST.json` — file list, sizes, SHA-256, key summary metrics.
- `SHA256SUMS.txt` — relative-path checksums (verify with `shasum -a 256 -c SHA256SUMS.txt`).

## v17 pilot addendum (2026-12-20)
- `v17_epson_pilot/v17_cost_log.json` — v17.1 diagnostic run cost log (15 calls, $0.365582).
- `v17_epson_pilot/v17_v2_cost_log.json` — v17.2 clean 4-round run cost log (15 calls, $0.552968).
- `v17_epson_pilot/posthoc_audit_v17.json` — post-hoc geometry audit vs JShred #356.
- `v17_epson_pilot/epson_v17_vs_v16repack_vs_jshred_dark.png` — visual: v17 vs v16 repack vs JShred.
- Postmortem §8 records the v17 pilot and the formal stop decision on v15 + v16.
