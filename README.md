# Unshredding DOJ EFTA00259587 — v6 `STRICT_VERIFIED_ONLY` Rebuild & Audit Erratum

**Zero-Hallucination Dual-Process Reconstruction (`System 1` + `System 2` + Adversarial Lexical Audit) on `9,975` Physical Shreds from FBI Evidence `1B104` / `Item 25`**

[![Interactive v6 Archive](https://img.shields.io/badge/Live_Archive-48_Certified_v6_Blocks-b3261e?style=for-the-badge)](https://axwise-gmbh.github.io/efta00259587-unshredded/)
[![Certified JSON](https://img.shields.io/badge/Verified_Data-v6_certified_final.json-1a1917?style=for-the-badge)](data/v6_certified_final.json)
[![PDF Dossier](https://img.shields.io/badge/PDF_Dossier-Download_Report-1a1917?style=for-the-badge)](epstein-unshred-dossier-v3.pdf)
[![Orqanix](https://img.shields.io/badge/Built_with-Orqanix_S1%2BS2-b3261e?style=for-the-badge)](https://orqanix.com)

<p align="center">
  <img src="assets/orqanix-epstein-unshred-infographic.png" alt="Orqanix System 1 + System 2 Unshredding Scorecard" width="680" />
</p>

---

> ## ⚠️ v6 Audit & Erratum Notice (Retiring the Earlier v3 `94.77%` Headline)
>
> We audited and retired our earlier v3 headline claim of **`94.77%` (`9,453 / 9,975` pieces placed)**. That metric measured *greedy grid attachment* inside Rust, **not** verified true-neighbor accuracy.
>
> Deep visual QA across the v1–v4 assemblies exposed **5 concrete failure modes**:
> 1. **Renderer `ori >= 2` front/back swap bug:** Certain rotated orientations swapped front and back faces during panel rendering.
> 2. **`inset=3` edge cropping:** Cropping 3 px off strip edges removed real cut-boundary ink and stroke continuations.
> 3. **7 px plastic-sleeve shadow poisoning:** Dark scanner sleeve borders around strips poisoned Top–Bottom (`TB`) row matching.
> 4. **1 px-only edge matching & duplicate clones:** Single-pixel boundary matching missed inter-letter whitespace and cloned duplicate Amazon printouts across unrelated regions.
> 5. **`99.8%` unaudited greedy merges:** Unaudited greedy attachment chained unrelated documents into unreadable 64-piece jumbles — and quoted roster terms like `Plumber` / `1st Captain` appeared inside **single intact strips**, not multi-strip joins.
>
> **v6 `STRICT_VERIFIED_ONLY` Fix:** We rebuilt the entire pipeline from the raw `9,975` shreds (`stage2_solver_v6.rs`), enforced **0 unverified greedy attaches**, ran exhaustive System 1 (`gemini-decision-2`) + System 2 (`gemini-4-hydrogen`) + adversarial lexical-readability audits, and individually inspected all `146` strictly verified chains by eye — certifying **`48` publishable multi-strip blocks (`106` shreds, `58` verified seams, `0` TB multi-row locks)**.

---

## Executive Summary & v6 Verified Scorecard

On December 16, 2026, Stanford CS student Thijs Simonian published a reconstruction of DOJ file `EFTA00259587.pdf` (109 pages of scans across 60 FBI boards of shredded paper seized on August 12, 2019 from Building A4, Room Q on Little St. James) ([thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded)). We ran `EFTA00259587.pdf` through **[Orqanix](https://orqanix.com)** blind — without consulting FBI 2021 reconstructions or external layout hints.

In v6 (`v6_strict_verified_only`), we report **only** physically verified, visually audited multi-strip joins:

| Metric | v6 Verified Value | Notes |
| :--- | :--- | :--- |
| **Physical Shreds Extracted** | **`9,975`** | `400/400` 180° symmetry self-tests passed (`max_rot_err = 0.000036`) |
| **Unique Hard Vetoes Enforced** | **`2,954`** (`11,816` D2) | Combined S1 + S2 + adversarial lexical vetoes |
| **Unique Verified Seams Locked** | **`201`** (`804` D2) | `60` double-verified R1 S1 + `134` R1 S2 + `7` R2 lexical locks |
| **Strictly Verified Single-Row Chains** | **`146`** | `313` shreds · `167` seams · `2–4` strips · `0` greedy attaches |
| **Chains Dropped in Page-by-Page QA** | **`98`** | Plain paper, baseline-only stragglers, color/font jumps |
| **Certified Publishable Multi-Strip Blocks** | **`48`** | **`27` Readable Text** (`61` shreds, `34` seams) + **`21` Visual / Photo** (`45` shreds, `24` seams) |
| **Certified Strip & Face Breakdown** | **`106` shreds · `58` seams** | `10` 3-strip + `38` 2-strip · `8` dual-sided · **`0` TB multi-row locks** |

---

## v6 Architecture & Dual-Process Audit Funnel

1. **Rust 2D Multi-Scale Solver (`stage2_solver_v6.rs`):**
   - Full-Row Baseline ZNCC + 4 px Band ZNCC/L1 + 1 px MGC + 2D row-demeaned anti-clone filter (`clone_corr`) + D2 chain-flip merging.
   - Passed `400/400` 180° symmetry self-tests (`max_rot_err = 0.000036`) and extracted **`9,975`** physical shreds.
2. **System 1 — Zero-Reasoning Classifier (`evaluate_decisions` on `gemini-decision-2`, `0` output tokens):**
   - **Round-1 LR seam crops:** Audited 100% of **`2,464`** candidates → **`1,331`** hard vetoes, **`125`** raw auto-locks, **`634`** escalated to System 2.
   - **Round-2 chain-extension crops:** Audited **`1,133`** candidates → **`559`** S1 hard vetoes (`574` passed to System 2).
   - **Round-2 Top–Bottom (`TB`) crops:** Audited **`200`** candidates → **`124`** S1 hard vetoes (`76` passed to System 2).
3. **System 2 (`gemini-4-hydrogen` Visual Reasoning Swarm + Independent Adversarial Lexical-Readability Audits):**
   - **Double-audit of Round-1 S1 auto-locks:** All **`125`** raw S1 auto-locks were double-audited using the union of two independent visual audits → **`59`** hard vetoes + **`6`** uncertain dropped → **`60` clean double-verified S1 locks**.
   - **Escalated Round-1 seams:** Audited **`634`** seams → **`134` locks**, **`500` hard vetoes**.
   - **Round-2 chain extensions:** Audited **`574`** candidates → **`220`** initial visual locks → **`66`** dropped as tainted-anchor or independent audit `w2_vetoes_37` → remaining `154` put through a strict **adversarial lexical-readability + typography-continuity audit**, which caught baseline-only gibberish/font/color false positives and vetoed **`147`**, leaving **`7` rock-solid lexical extensions**.
   - **Top–Bottom row-stack candidates:** Audited **`76`** TB candidates → **`0` verified TB multi-row locks** (`26` vetoes, `50` uncertain).
4. **Closed-Loop `STRICT_VERIFIED_ONLY` Rust v6 Re-Solve:**
   - Enforced **`201` unique locked seams** (`804` D2) and **`2,954` unique hard vetoes** (`11,816` D2) with **0 unverified greedy attaches, 0 collisions, 0 duplicates, 0 veto violations** → **`146` strictly verified single-row chains** (`313` shreds, `167` seams, `2–4` strips, `0` TB multi-row locks).
5. **Page-by-Page Visual Readability QA:**
   - All **`146`** chains were individually inspected by eye plus final straggler overrides: **`98`** chains dropped (plain paper, baseline-only stragglers, color/font jumps) → **`48` certified publishable multi-strip blocks** (`27` text + `21` visual/photo).

### System 1 Decision Cascade Proof (`FRONT | BACK` Seam Crops)

| Auto-Accepted Lock (`j_lr_00009`) | Abstained → Escalated (`j_lr_00000`) | Hard-Vetoed Bridge (`j_lr_00913`) |
| :---: | :---: | :---: |
| ![Accepted](assets/seams/seam_accepted_j_lr_00009.jpg) | ![Uncertain](assets/seams/seam_uncertain_j_lr_00000.jpg) | ![Vetoed](assets/seams/seam_vetoed_j_lr_00913.jpg) |
| **Mean NOUL: `0.920`**<br/>Stroke `0.92` · Align `0.93` · Edge `0.91` | **Mean NOUL: `0.470`**<br/>Stroke `0.38` · Align `0.45` · Edge `0.58` | **Mean NOUL: `0.113`**<br/>Stroke `0.11` · Align **`0.09 (REJECT)`** · Edge `0.14` |

---

## Certified Multi-Strip Readable Text Blocks (`27` Blocks · `61` Shreds · `34` Seams)

Every block below is upright-locked, strictly verified (`0` greedy merges), and genuinely readable across every cut (`panels/v6_certified/`):

| Code | Strips (Seams) | Document Type | Label | Verbatim OCR / Inspected Text | Orientation | Image |
| :---: | :---: | :--- | :--- | :--- | :---: | :--- |
| **P001** | 3 (2) | Receipt / Totals | $65.81 / $0.60 Receipt Totals | `$65.81. / $0.60. / -------- / $65.81. / $0.60.` | upright | [Front](panels/v6_certified/v6_p001_front.png) |
| **P002** | 3 (2) | Ruled Table / Form | Ruled Table: 'ndry, a' + 'McDow' bleed-through | `ndry, a / [McDow bleed-through]` | upright | [Front](panels/v6_certified/v6_p002_front.png) |
| **P003** | 3 (2) | URL / Printout Header | URL Query Fragment '8&d/re=p' | `8&d/re=p` | upright | [Front](panels/v6_certified/v6_p003_front.png) |
| **P005** | 3 (2) | URL / Printout Header | Hex Path Fragment '354ed15/' | `354ed15/` | upright | [Front](panels/v6_certified/v6_p005_front.png) |
| **P007** | 3 (2) | Document Header | Hyphenated Header '- um - 49' | `- um - 49` | 180° flipped upright | [Front](panels/v6_certified/v6_p007_front.png) |
| **P009** | 3 (2) | Amazon Order Printout | Amazon.com Order Header + Smile Logo | `.com - O / azon [orange smile]` | upright | [Front](panels/v6_certified/v6_p009_front.png) |
| **P014** | 3 (2) | Receipt / Ledger | Aligned Receipt Columns (00000 / 33188 / 00840 / 3328) | `00000 / ------ / 33188 / 00840 / ------ / 3328 / - / 962` | upright | [Front](panels/v6_certified/v6_p014_front.png) |
| **P020** | 2 (1) | Grid / Table | Grid Cell Labels ('ndie / P / zes') | `ndie / P / zes` | upright | [Front](panels/v6_certified/v6_p020_front.png) |
| **P023** | 2 (1) | URL / Printout Header | Amazon URL Path '/1/maz' | `/1/maz` | upright | [Front](panels/v6_certified/v6_p023_front.png) |
| **P027** | 2 (1) | Printout / Media | Bold Serif 'HBO' Header | `HBO` | upright | [Front](panels/v6_certified/v6_p027_front.png) |
| **P029** | 2 (1) | Printed Body Text | 4-Line Document Block ('Est / meric / w hot / ssage') | `) Est / meric / w hot / ssage` | upright | [Front](panels/v6_certified/v6_p029_front.png) |
| **P033** | 2 (1) | Amazon Order Printout | Amazon Order Prefix '112-05' + 'om' Logo | `112-05 / om` | upright | [Front](panels/v6_certified/v6_p033_front.png) |
| **P034** | 2 (1) | URL / Printout Header | URL Parameter '935D=' | `935D=` | upright | [Front](panels/v6_certified/v6_p034_front.png) |
| **P035** | 2 (1) | 2019 Ledger / Header | Shaded Date Header ('Date / 7/25/19') | `Date / 7/25/19` | upright | [Front](panels/v6_certified/v6_p035_front.png) |
| **P036** | 2 (1) | Insurance / Property Table | Ruled Table ('ssura / wner / On') | `: P / ssura / wner / On` | upright | [Front](panels/v6_certified/v6_p036_front.png) |
| **P038** | 2 (1) | Form / Reference ID | Orange Reference Digits '389-' | `389-` | upright | [Front](panels/v6_certified/v6_p038_front.png) |
| **P039** | 2 (1) | Legal / Web Printout | Blue Hyperlink 'ty litig[ation]' | `ty litig` | upright | [Front](panels/v6_certified/v6_p039_front.png) |
| **P054** | 2 (1) | Dual-Sided Printout | Orange '331' + Blue Link 'dsco' | `331 / dsco` | upright | [Front](panels/v6_certified/v6_p054_front.png) · [Back](panels/v6_certified/v6_p054_back.png) |
| **P056** | 2 (1) | Reference Number | 5-Digit Code '83436' | `83436` | upright | [Front](panels/v6_certified/v6_p056_front.png) |
| **P067** | 2 (1) | Web / Catalog Printout | Blue Hyperlink 'sel Pri' + '48' | `sel Pri / 48` | upright | [Front](panels/v6_certified/v6_p067_front.png) |
| **P072** | 2 (1) | 2019 Email / Printout | 2019 Date + Blue Link '19, Co' | `19, Co` | upright | [Front](panels/v6_certified/v6_p072_front.png) |
| **P076** | 2 (1) | Form / Reference ID | Bold Orange '3861' | `3861` | upright | [Front](panels/v6_certified/v6_p076_front.png) |
| **P079** | 2 (1) | Order Printout | Header 'ip1' + 'x_orde[r]' | `ip1 / x_orde` | upright | [Front](panels/v6_certified/v6_p079_front.png) |
| **P087** | 2 (1) | Financial / Invoice Table | Zebra-Striped Table Row 'son $18' | `son $18` | upright | [Front](panels/v6_certified/v6_p087_front.png) |
| **P104** | 2 (1) | Redacted Financial Table | 9-Row Masked Account/SSN Column ('XXX-XX-XXXX') | `-XXXX / -XXXX / XXXX / XXXX- / XXX-X / XXX-X / XXX-X / XXX-XX / XX-XX` | upright | [Front](panels/v6_certified/v6_p104_front.png) · [Back](panels/v6_certified/v6_p104_back.png) |
| **P120** | 2 (1) | Financial Statement | Orange 'Fina[ncial]' + Ref '-264178' | `-264178 / Fina` | upright | [Front](panels/v6_certified/v6_p120_front.png) · [Back](panels/v6_certified/v6_p120_back.png) |
| **P129** | 2 (1) | Dual-Sided Web Printout | Dual-Sided Printout ('https: / ofes / etaile / Lines for') + Knit Back | `https: / ofes / etaile / Lines for / cs, w exclus` | upright | [Front](panels/v6_certified/v6_p129_front.png) · [Back](panels/v6_certified/v6_p129_back.png) |

---

## Certified Seamless Visual & Photo Blocks (`21` Blocks · `45` Shreds · `24` Seams)

Includes B&W architectural facade **`P053`**, B&W outdoor tree/house roof photo **`P141`**, and 3-strip knit garment photos **`P012`**, **`P013`**, **`P019`**:

| Code | Strips (Seams) | Type | Label | Visual QA Basis | Image |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **P012** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | Continuous cream ribbed knit fabric | [Front](panels/v6_certified/v6_p012_front.png) |
| **P013** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | Continuous navy cuff and white knit | [Front](panels/v6_certified/v6_p013_front.png) |
| **P019** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | Continuous cream knit and ribbed cuff | [Front](panels/v6_certified/v6_p019_front.png) |
| **P053** | 2 (1) | Photograph | B&W Architectural Building Facade Photo | Continuous grayscale building facade photo | [Front](panels/v6_certified/v6_p053_front.png) |
| **P059** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous white curve over dark ground | [Front](panels/v6_certified/v6_p059_front.png) · [Back](panels/v6_certified/v6_p059_back.png) |
| **P060** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous cream knitted ribbed fabric | [Front](panels/v6_certified/v6_p060_front.png) |
| **P061** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous navy cuff and white knit | [Front](panels/v6_certified/v6_p061_front.png) · [Back](panels/v6_certified/v6_p061_back.png) |
| **P101** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Navy-to-white knit transition and ribbing align seamlessly across cut | [Front](panels/v6_certified/v6_p101_front.png) |
| **P102** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | White-to-navy knit border and texture align cleanly across seam | [Front](panels/v6_certified/v6_p102_front.png) |
| **P103** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Navy-to-white knit border and ribbing align cleanly with blank back | [Front](panels/v6_certified/v6_p103_front.png) · [Back](panels/v6_certified/v6_p103_back.png) |
| **P108** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Cream knit ribbing and lower cuff transition align seamlessly | [Front](panels/v6_certified/v6_p108_front.png) |
| **P109** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Beige waffle knit, ribs, and cuff align cleanly across seam | [Front](panels/v6_certified/v6_p109_front.png) |
| **P110** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | White ribbed knit, blue corner, and cuff align cleanly | [Front](panels/v6_certified/v6_p110_front.png) |
| **P132** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous beige ribbed knit fabric and horizontal fold | [Front](panels/v6_certified/v6_p132_front.png) |
| **P133** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Seamless cream knit fold front and clean white back | [Front](panels/v6_certified/v6_p133_front.png) · [Back](panels/v6_certified/v6_p133_back.png) |
| **P134** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous off-white ribbed knit texture across seam | [Front](panels/v6_certified/v6_p134_front.png) |
| **P136** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Seamless beige knit crease and white hem edge | [Front](panels/v6_certified/v6_p136_front.png) |
| **P139** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Continuous knit fabric photo, upside-down header text at top | [Front](panels/v6_certified/v6_p139_front.png) |
| **P141** | 2 (1) | Photograph | B&W Outdoor Tree & House Roof Photo | Continuous upright B&W photo of building, tree, sidewalk | [Front](panels/v6_certified/v6_p141_front.png) |
| **P142** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Seamless navy knit body to white ribbed cuff transition | [Front](panels/v6_certified/v6_p142_front.png) |
| **P143** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | Seamless navy knit fabric to white cuff border | [Front](panels/v6_certified/v6_p143_front.png) |

---

## Repository Contents, PDFs & Historical v3/v4 Records

### Active v6 Artifacts & Reports
- **[`index.html`](index.html)** — Interactive browser gallery for all `48` v6 certified blocks (`27` text + `21` visual), filterable by type, 3-strip, dual-sided, and keyword search.
- **[`data/v6_certified_final.json`](data/v6_certified_final.json)** — Canonical v6 machine-readable receipt & block inventory (`48` blocks, `56` PNGs in `panels/v6_certified/`).
- **[`data/v6_audit_final_summary.json`](data/v6_audit_final_summary.json)** — Compact v6 audit funnel summary.
- **[`epstein-unshred-dossier-v3.pdf`](epstein-unshred-dossier-v3.pdf)** — Complete 12-page forensic dossier (English).
- **[`epstein-unshred-dossier-ru.pdf`](epstein-unshred-dossier-ru.pdf)** — Complete 14-page Russian edition.
- **[`orqanix-epstein-unshred-carousel.pdf`](orqanix-epstein-unshred-carousel.pdf)** — 6-slide LinkedIn Document Carousel.
- **[`assets/orqanix-epstein-unshred-infographic.png`](assets/orqanix-epstein-unshred-infographic.png)** — 2160×2700 editorial scorecard.

### Historical v3/v4 Greedy-Attachment Archive (Preserved for Reproducibility Only)
> **Legacy Notice:** The directories `panels/top10/`, `panels/gallery_top16/`, `panels/v4_split/`, and files `data/*v3*` (`data/transcripts_v3.json`, `data/tier1_panels_v3.json`, `data/gallery_top16.json`, `data/ocr_orientation_report.json`, `data/stage3_triage_summary.json`, `data/stage4_split_report.json`, `data/phase3_questions.json`) are preserved **strictly as historical v3/v4 greedy-attachment records** so independent researchers can reproduce and inspect the failure modes documented in our v6 Erratum. Do **not** cite v3 `94.77%` (`9,453 / 9,975`) as verified neighbor accuracy.

---

## Primary Sources & Attribution

- **Source Scans:** U.S. Department of Justice public release `EFTA00259587.pdf` (FBI Evidence `1B104` / Lab `Item 25`, 109 pages, 60 plastic boards).
- **Benchmark Reference:** Thijs Simonian, *“Unshredding the Epstein Files”*, [thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded) (published December 16, 2026).
- **Reconstruction Engine:** [Orqanix](https://orqanix.com) (AxWise GmbH) — `stage2_solver_v6.rs` + System 1 (`gemini-decision-2`, `0`-output-token classifier) + System 2 (`gemini-4-hydrogen` visual reasoning swarm + adversarial lexical-readability audit).
