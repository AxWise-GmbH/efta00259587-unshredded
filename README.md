# Unshredding DOJ EFTA00259587 with Calibrated Classification & Verification

**Thinking Fast & Slow (System 1 + System 2) on 9,975 Physical Shreds from FBI Evidence 1B104 / Item 25**

[![Interactive Web Archive](https://img.shields.io/badge/Live_Archive-Browse_Panels_Online-0f6b53?style=for-the-badge)](https://axwise-gmbh.github.io/efta00259587-unshredded/)
[![12-Page Forensic PDF Dossier](https://img.shields.io/badge/PDF_Dossier-Download_12pp_Report-141413?style=for-the-badge)](epstein-unshred-dossier-v3.pdf)
[![Orqanix](https://img.shields.io/badge/Built_with-Orqanix_S1%2BS2-c84b28?style=for-the-badge)](https://orqanix.com)

<p align="center">
  <img src="assets/orqanix-epstein-unshred-infographic.png" alt="Orqanix System 1 + System 2 Unshredding Scorecard" width="680" />
</p>

---

## Executive Summary

On December 16, 2026, Stanford CS student Thijs Simonian published an impressive reconstruction of DOJ file `EFTA00259587.pdf` (109 pages of scans across 60 FBI boards of shredded paper seized on August 12, 2019 from Building A4, Room Q on Little St. James) using OpenAI’s GPT-6.3 Astra multi-agent system ([thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded)).

Because earlier this week we noticed our production architecture in **[Orqanix](https://orqanix.com)** had organically reproduced Kahneman’s **System 1 + System 2** loop (fast deterministic execution & zero-reasoning probabilistic classification + slow, deliberate reasoning that wakes up only on uncertain cases), we ran `EFTA00259587.pdf` through Orqanix **blind — without consulting the FBI’s 2021 attempted reconstructions or external layout hints**.

### Head-to-Head Benchmark (FBI Item 25 / 1B104)

| Dimension | FBI Lab (2021) Matchmaker | Thijs Simonian (Dec 16, 2026) OpenAI GPT-6.3 Astra | Orqanix (Dec 17, 2026) System 1 + System 2 |
| :--- | :--- | :--- | :--- |
| **Physical Pieces Isolated** | Text strips on 60 boards | ~9,772 estimated (17,637 cutouts) | **9,975** double-sided pieces (+203) |
| **Pieces Placed** | 2,735 fragments (286 groups) | 8,768 / 9,772 | **9,453 / 9,975** (+685 pieces) |
| **Placement Rate** | 22.1% estimated | 89.7% | **94.77%** (+5.1 pp) |
| **Clean / Reviewed Panels** | 286 small corner clusters | 182 reviewed panels | **164 clean** (`LR≤16, ≥15 pcs`, 7,062 pcs) · **66 Tier-1** (`≥40 pcs`) |
| **Verification Architecture** | Manual examiner review | Multi-agent generative cross-check | **Calibrated abstention cascade + 3,555 hard vetoes** |
| **External FBI Hints Used** | Internal case files | Referenced FBI attempt & public data | **None (100% blind from raw scans)** |
| **Graph Invariants** | Not reported | Manual post-review | **0 duplicates · 0 cell collisions · 0 veto violations** |
| **Post-Split Upright Purity (v4)** | — | — | **91.63%** (`+692` upright OCR chars; `0` broken locks) |

---

## How Orqanix’s System 1 + System 2 Worked

1. **Rust 2D Geometry Engine (`stage2_assemble.rs`):** Deterministic dual-sided (front + back) edge color, gradient, and strip geometry across all **9,975** isolated shreds. Stage 2 v2 reached **95.68% placement (9,544 pieces)** across 351 panels (`136` clean panels at `LR ≤ 16, ≥15 pcs`), proposing **22,008** candidate seams — high recall, but with false margin bridges.
2. **System 1 — Zero-Reasoning Decision Classifier (`evaluate_decisions` on `gemini-decision-2`, `0` output tokens):** Fast probabilistic reflex auditing all **22,008** dual-sided `FRONT | BACK` seam crops on 3 binary `noul` criteria (`stroke_continuity`, `line_alignment`, `paper_edge_match`) across **3,072** top mutual pairs (Phase 3A) and **18,936** exhaustive panel seams (Phase 3B, 4 parallel shards, **0 timeouts**). Directly fires **2,823 hard vetoes (`79.4%` of all vetoes)** and **61 direct locks**, and explicitly abstains on **3,014 uncertain seams** instead of guessing.
3. **System 2 — Deliberate Reasoning Swarm (`12× Qwen4`) on System 1’s Uncertain Frontier:** Wakes up exclusively on those **3,014 uncertain seams**, resolving **884 locks (`93.5%` of all locks)**, **732 hard vetoes**, and **1,398 blank-margin abstentions** (soft priors).
4. **Closed-Loop Rust Re-Solve (v3):** Enforcing the combined **945 verified locks** (`61` S1 + `884` S2) and **3,555 hard vetoes** (`2,823` S1 + `732` S2) back inside Rust re-assembly lifted clean panels (`LR ≤ 16, ≥15 pcs`) from **136 → 164 (+20.6%)** and cut median LR error (`14.41 → 14.11`) with **0 duplicates, 0 grid collisions, and 0 veto violations**.
5. **v4 Per-Strip White-Margin & Orientation Split Pass:** Audited all `11,761` non-locked internal edges in `35.5s`, pruning `3` opposing-orientation bridges, flipping a newly isolated sub-panel upright, and raising upright OCR purity from **90.45% → 91.63% (`+692` net upright characters)** with `0` broken accepted locks.

### Live System 1 Seam Classifier & System 2 Escalation Proof (`FRONT | BACK` Crops)

| Auto-Accepted Lock (`j_lr_00009`) | Abstained → Escalated (`j_lr_00000`) | Hard-Vetoed Bridge (`j_lr_00913`) |
| :---: | :---: | :---: |
| ![Accepted](assets/seams/seam_accepted_j_lr_00009.jpg) | ![Uncertain](assets/seams/seam_uncertain_j_lr_00000.jpg) | ![Vetoed](assets/seams/seam_vetoed_j_lr_00913.jpg) |
| **Mean NOUL: `0.920`**<br/>Stroke `0.92` · Align `0.93` · Edge `0.91` | **Mean NOUL: `0.470`**<br/>Stroke `0.38` · Align `0.45` · Edge `0.58` | **Mean NOUL: `0.113`**<br/>Stroke `0.11` · Align **`0.09 (REJECT)`** · Edge `0.14` |

---

## Visually Verified Transcriptions (Top 10 Upright Panels)

Every panel below was directly inspected by eye from high-resolution renders (never auto-dumped from noisy OCR). Four major document groups emerged independently across the top 10 upright panels:

1. **Little St. James Staff & Trades Rosters:** **Plumber**, **Construction**, **PRODUCE** (`P028`); **Houseman & Extra help**, **1st Captain M…**, **Master Stone…** (`P033`); **Driver & Shopper**, **Landscaper** (`P013`) — independently corroborating and extending Thijs Simonian’s “Carpenter” staff-list finding.
2. **St. Thomas, USVI Geographic & Official Anchors:** **4605 Tutu Par[k]** (`P016`), **0080[2]** USVI ZIP (`P062`), and a circular **`* VIRGI[N ISLANDS]`** official seal (`P033`).
3. **E-Commerce, Hardware & Office Printouts:** Orange **Amazon** smile logo (`P016`), Amazon browser URL parameters `?ie=UTF[8]` / `[orde]rID` / `dt_b` (`P089`), **Sold:** / **Condition:** / **Previous Balance** (`P065`), **EPSON WF 4720** (`P037`), **PRINT DRIVE[R]** (`P062`), and Windows spooler path `…32/spool/DRIVERS/x64/…` (`P033`).
4. **2019 Correspondence & Ledgers:** Yahoo email header (`July`, `…all,`) + 5-strip continuous diagonal graphic & **Date** box (`P077`), `2019` / `1 of 5` correspondence & yellow-highlighted `048/040` ledgers (`P013`, `P024`, `P033`).

> **DOJ Victim Confidentiality & Redaction Notice:** Following DOJ guidelines and the redaction policy established on `thijs.net`, personal email handles and potentially identifying phone/account digit fragments have been redacted in both transcripts (`[redacted]`) and public panel images (black DOJ redaction bars on `P077`, `P024`, `P033`, `P013`).

> **Forensic Transparency Note:** Direct visual inspection also confirmed that inside larger 40–80 piece assemblies, narrow 20px-wide strips (carrying only 2–4 characters, below single-strip OCR recall) can occasionally remain inverted (180°) next to upright clusters. Our v4 deterministic split pass proved pixel-only white-margin cuts do not separate those strips—making a dedicated multimodal per-strip `0° vs 180°` System 1 classifier + System 2 escalation pass the clear next milestone.

### #01 — Panel P037 (63 pieces · 7x15 · Mean LR 15.80)

**Document Class:** Mixed invoice / hardware packing slip & form fragments

**Visually Inspected & Transcribed Fragments:**
- Vertical printer/hardware label: "EPSON WF 4720" (Row 3, strip 4)
- Invoice/order form block: "Item #", "2 ...", "[SHIPP]ED TO", "Out", "Sold", "[ST]ATE," (Row 5, left)
- Body paragraph fragment: "...of / [n]ot p... / othe[r] / [se]rvic[e] / ... / the p..." (Row 3, strip 3)
- Metadata labels: "[Co]de:", "[N]umber:" (Row 1, strip 1)
- Table/ledger values: "00", "00", "00", "10", "AR", "LAR", "$95" (Row 5)
- Vertical label: "Wreckshop" / "Wrecksno..." (Row 6, left)

> **Forensic Assessment:** Genuine upright invoice/Epson hardware fragments alongside inverted (180-deg) blue/orange logo strips bridged across low-texture white margins.

<details>
<summary>View Panel P037 Render (panels/top10/text_01_p037_f.jpg)</summary>

![Panel P037](panels/top10/text_01_p037_f.jpg)

</details>
### #02 — Panel P077 (38 pieces · 7x9 · Mean LR 15.82) *(DOJ-aligned visual + text PII redactions applied)*

**Document Class:** Email correspondence (Yahoo header + travel text) & ruled Date form with continuous diagonal graphic

**Visually Inspected & Transcribed Fragments:**
- Email header/recipient block (Row 2, right 4 strips, PII redacted): "[redacted]@ya[hoo].co...", "July", "Rich...", "[redacted] yah...", greeting "...all,"
- Travel/correspondence body (Row 2, left 3 strips): "...trav[el] to...", "...vel...", "...vary...", "...in th[e]...", "...ility"
- Continuous 5-strip physical graphic seam: vertical "Date" column box + smooth diagonal grey banner across 5 consecutive strips (Row 4)
- Ruled catalog/subscription fragments (Row 5, inverted): "Cata[log]", "...scri[ption]"
- Pricing/hotel tail (Row 7, inverted): "$4...", "[H]otel s..."

> **Forensic Assessment:** Strongest physical seam continuity in top 3 (5-strip diagonal grey band + Date box) plus coherent upright Yahoo email/July travel block; personal email handles redacted.

<details>
<summary>View Panel P077 Render (panels/top10/text_02_p077_f.jpg)</summary>

![Panel P077](panels/top10/text_02_p077_f.jpg)

</details>
### #03 — Panel P065 (43 pieces · 7x12 · Mean LR 13.93)

**Document Class:** E-commerce product order / billing statement & schedule grid fragments

**Visually Inspected & Transcribed Fragments:**
- E-commerce order listing (Row 4, right 4 strips): "...s Ced[ar]", "...4 c of...", "...oz...", "Sold: R..." + blue hyperlink "sell[er]", "Con[diti]on:"
- Pricing & shipping fragments (Row 5, left): "65", "for", "$16", "Shi[pping]", "Pr[ice]"
- Billing/account line (Row 6): inverted "Previous Bala[nce]", upright bold "$61" / "30", blue underlined link ".pr..."
- Timetable/calendar column (Row 3, left): repeating "6 AM" ruled rows with handwritten mark "1"; right: italic "Fl...tered"
- Top serif monogram/initial: large blue serif "J" (Row 1)
- Inverted receipt totals footer (Row 7): "tax", "0.", "[To]tal"

> **Forensic Assessment:** Low-cost LR alignment (mean LR 13.93); recovers an online order/product receipt block and billing balance lines, with some inverted strips from adjacent clusters.

<details>
<summary>View Panel P065 Render (panels/top10/text_03_p065_f.jpg)</summary>

![Panel P065](panels/top10/text_03_p065_f.jpg)

</details>
### #04 — Panel P024 (71 pieces · 8x17 · Mean LR 15.61) *(DOJ-aligned visual + text PII redactions applied)*

**Document Class:** Multi-document cluster: timestamped email/order header (2019), handwritten note fragment & orange banner

**Visually Inspected & Transcribed Fragments:**
- Document/email header (Row 4, right): "1 of [N]", "...satra", "...co.", "2019", "@[redacted]"
- Afternoon timestamp column (Row 5): "4...", "PM", "PM", blue hyperlink "(se...", "RE."
- Numeric ID / tracking line & orange graphic (Row 6, right): "178 874 61" [redacted if phone/order ID], bold orange banner "Sla...all", "2e 118"
- Handwritten cursive fragment (Row 6, center strip): dark ink cursive strokes
- Inverted ruled numerical ledger (Row 8): "34", "34", "26", "34"

> **Forensic Assessment:** Large 71-piece assembly containing distinct 2019 correspondence/order strips, PM schedule rows, orange logo continuity across 4 strips, and a handwritten strip.

<details>
<summary>View Panel P024 Render (panels/top10/text_04_p024_f.jpg)</summary>

![Panel P024](panels/top10/text_04_p024_f.jpg)

</details>
### #05 — Panel P028 (67 pieces · 8x17 · Mean LR 13.39)

**Document Class:** Little St. James staff/trades roster (Plumber, Construction, Produce) & e-commerce checkout/totals printout

**Visually Inspected & Transcribed Fragments:**
- Vertical staff/trades table (Row 8, bottom): crisp vertical cells "Plumber", "Construction", "PRODUCE" with numeric columns (0.0) — parallels Thijs Simonian"s "Carpenter" staff roster
- Order checkout & totals block (Row 6): "Total" ("tatal"), "Shipping & Handling" ("ing &"), "$0", "Tax" (":ax"), "76", "01 00"
- Web form with checkboxes (Row 5): two printed checkmarks "[x]", vertical column "MA / MA / MA", blue hyperlink "Us...ice"
- Shipping/promo header (Row 4): "promoto", "...handling" ("...dli"), quantities "2 / 2 / 1,0..."
- Yellow highlighter strip & handwritten circle mark (Row 7)

> **Forensic Assessment:** Lowest mean LR cost (13.39) in the top 10; combines a clear checkout totals block and web checkbox form with vertical trades/staff roster cells (Plumber / Construction).

<details>
<summary>View Panel P028 Render (panels/top10/text_05_p028_f.jpg)</summary>

![Panel P028](panels/top10/text_05_p028_f.jpg)

</details>
### #06 — Panel P089 (34 pieces · 5x12 · Mean LR 13.93)

**Document Class:** Printed Amazon/web order confirmation (URL query footer ?ie=UTF8 / orderID) & highlighted ledger

**Visually Inspected & Transcribed Fragments:**
- Browser printout URL parameters (Row 2-3): "?ie=", "UTF[8]", "[orde]rID", "[o]rder...dt_b" (characteristic Amazon order-detail browser printout footer)
- Header & date fragments (Row 1-2): bold "Ju[ly/ne]", "Re[ceipt]", inverted timestamp "7/15, 9:1..."
- Body & link fragments (Row 4): blue hyperlink "pro...", "for", "Sub...", "0:4...", navy serif "y"
- Repeating column & highlighted notes (Row 5): vertical list ending in "-stiza / -tiza / -za" + yellow-highlighted "(.6...)" and "Peter / Pier" / "20"

> **Forensic Assessment:** Compact, high-coherence 34-piece cluster (mean LR 13.93) clearly identifying printed web/Amazon order pages via URL query strings and yellow highlighter.

<details>
<summary>View Panel P089 Render (panels/top10/text_06_p089_f.jpg)</summary>

![Panel P089](panels/top10/text_06_p089_f.jpg)

</details>
### #07 — Panel P016 (79 pieces · 9x16 · Mean LR 15.47)

**Document Class:** St. Thomas USVI address (4605 Tutu Park), Amazon order printout & dark cover/photo strips

**Visually Inspected & Transcribed Fragments:**
- Verified St. Thomas, USVI street address (Row 5, vertical): "4605 Tutu Par[k]" (4605 Tutu Park Mall, St. Thomas, USVI)
- Recognizable e-commerce logo (Row 8, left): "[a]ma[zon]" with orange Amazon smile arrow; adjacent totals/tax lines ("tax", "[To]tal", "$")
- Form & footer fields (Row 9): "[N]ame(s):", "Yes", orange "fo..." + blue "Pri[me/nt]", "Not... 80 29"
- Timestamps & tabular text (Row 5-7): "0:43", "Gym Di...", orange "B5" / "1" + blue "co...", decorative vertical script (Row 7, far left)
- Solid black cardstock/cover cluster (Row 1-2): 5 aligned dark strips

> **Forensic Assessment:** High evidentiary value: directly identifies St. Thomas USVI local address (4605 Tutu Park) and Amazon retail printouts alongside aligned dark cover strips.

<details>
<summary>View Panel P016 Render (panels/top10/text_07_p016_f.jpg)</summary>

![Panel P016](panels/top10/text_07_p016_f.jpg)

</details>
### #08 — Panel P062 (45 pieces · 6x14 · Mean LR 15.27)

**Document Class:** 2019 USVI service/travel invoice, numeric ledger & printer driver sheet

**Visually Inspected & Transcribed Fragments:**
- St. Thomas ZIP & highlighted ID (Row 6, bottom right): "0080[2]" (USVI ZIP code), yellow-highlighted "19" / "ID", "Trave[l]"
- Vertical service/printer labels: "PRINT DRIVE[R]" (Row 6, far left); vertical service edge label "...Service C..." (Row 5, far right)
- Date & percentage/index lines (Row 2, 4): "2019", "...sley" (fragment), "0%", orange "17", orange "27", "#=U"
- Vertical numeric column (Row 6, inverted): "4.", "4.", "7.", "2.9", "7.", "8.8", "8.2", "9.5"

> **Forensic Assessment:** Cleanly clusters 2019 correspondence/service records, a highlighted 0080x USVI ZIP/ID footer, and numeric ledger columns.

<details>
<summary>View Panel P062 Render (panels/top10/text_08_p062_f.jpg)</summary>

![Panel P062](panels/top10/text_08_p062_f.jpg)

</details>
### #09 — Panel P033 (64 pieces · 8x15 · Mean LR 15.85) *(DOJ-aligned visual + text PII redactions applied)*

**Document Class:** Little St. James staff roster (Houseman & Extra help, 1st Captain), Virgin Islands official seal & Windows spooler printout

**Visually Inspected & Transcribed Fragments:**
- Little St. James staff/crew roster (Row 7, vertical cells): "Houseman & Extra help", "1st Captain M...", "Master Stone...", role initials column (P/C/Ho/El/Ho/Ho)
- Official circular seal/stamp (Row 5, far right): "* VIRGI[N ISLANDS]" circular emblem
- Windows office printer path (Row 7, center-right): "...32/spool/DRIVERS/x64/..."
- Financial statement & ledger rows (Row 1, 4): 3 aligned ruled notebook strips with pen mark; blue-shaded account statement rows ("Bala[nce]", "$...", "EC")
- Order/banner fragments (Row 2, 6): "[Con]ditio[n]", "$2...", continuous 4-strip orange/black header "Tha F[in]", redacted numeric ID

> **Forensic Assessment:** Rich operational evidence: recovers multiple Little St. James household/marine crew job titles, an official Virgin Islands circular seal, bank/statement shading, and a Windows print-spooler path.

<details>
<summary>View Panel P033 Render (panels/top10/text_09_p033_f.jpg)</summary>

![Panel P033](panels/top10/text_09_p033_f.jpg)

</details>
### #10 — Panel P013 (83 pieces · 10x16 · Mean LR 14.23) *(DOJ-aligned visual + text PII redactions applied)*

**Document Class:** Little St. James staff roster (Driver & Shopper, Landscaper), 2019 correspondence (1 of 5) & yellow-highlighted ledger

**Visually Inspected & Transcribed Fragments:**
- Little St. James staff/trades roles (Rows 3-4, far right vertical cells): "Driver & Shopper", "Landscaper"
- Multi-strip 2019 correspondence (Row 5, 7): "2019", continuous italicized phrase "...be ... over,", page counter "1 of 5", blue-shaded webmail rows
- Yellow-highlighted numeric ledger (Row 4, far left): aligned ruled rows with yellow highlighter ("048 / 040 / 048")
- Email header & markup fragments (Row 1, 4, 9): redacted "@[gmail/hotmail]" handles, HTML/markup "<div><div>", "diner / ish"
- Aligned black-and-white graphic strips (Row 7, far left) & vertical uppercase footer stamp (Row 10, bottom right)

> **Forensic Assessment:** Largest panel in top 10 (83 pieces, low mean LR 14.23); recovers two more Little St. James staff roles (Driver & Shopper, Landscaper), 2019 dated correspondence, and aligned yellow-highlighted ledger strips.

<details>
<summary>View Panel P013 Render (panels/top10/text_10_p013_f.jpg)</summary>

![Panel P013](panels/top10/text_10_p013_f.jpg)

</details>


---

## Clean Panel Gallery (Lowest-LR & Tier-1 Assemblies)

Browse all 16 gallery panels interactively at **[axwise-gmbh.github.io/efta00259587-unshredded](https://axwise-gmbh.github.io/efta00259587-unshredded/)**, or open individual renders below:

| Rank | Panel | Pieces | Grid | Mean LR | Upright Chars | Image |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| #01 | **P030** | 66 | 7×17 | 14.44 | 0 | [View image](panels/gallery_top16/gallery_01_p030_f.jpg) |
| #02 | **P048** | 52 | 7×22 | 14.40 | 3 | [View image](panels/gallery_top16/gallery_02_p048_f.jpg) |
| #03 | **P010** | 88 | 10×18 | 14.39 | 32 | [View image](panels/gallery_top16/gallery_03_p010_f.jpg) |
| #04 | **P004** | 121 | 13×22 | 14.30 | 54 | [View image](panels/gallery_top16/gallery_04_p004_f.jpg) |
| #05 | **P039** | 61 | 10×19 | 14.30 | 8 | [View image](panels/gallery_top16/gallery_05_p039_f.jpg) |
| #06 | **P011** | 86 | 10×19 | 14.28 | 0 | [View image](panels/gallery_top16/gallery_06_p011_f.jpg) |
| #07 | **P017** | 77 | 12×15 | 14.26 | 0 | [View image](panels/gallery_top16/gallery_07_p017_f.jpg) |
| #08 | **P020** | 75 | 6×27 | 14.24 | 30 | [View image](panels/gallery_top16/gallery_08_p020_f.jpg) |
| #09 | **P006** | 110 | 10×23 | 14.15 | 15 | [View image](panels/gallery_top16/gallery_09_p006_f.jpg) |
| #10 | **P023** | 72 | 10×14 | 14.12 | 20 | [View image](panels/gallery_top16/gallery_10_p023_f.jpg) |
| #11 | **P015** | 81 | 8×23 | 14.07 | 26 | [View image](panels/gallery_top16/gallery_11_p015_f.jpg) |
| #12 | **P034** | 63 | 8×15 | 14.04 | 0 | [View image](panels/gallery_top16/gallery_12_p034_f.jpg) |
| #13 | **P041** | 59 | 10×15 | 14.03 | 0 | [View image](panels/gallery_top16/gallery_13_p041_f.jpg) |
| #14 | **P000** | 178 | 12×28 | 13.67 | 22 | [View image](panels/gallery_top16/gallery_14_p000_f.jpg) |
| #15 | **P005** | 111 | 11×21 | 13.62 | 43 | [View image](panels/gallery_top16/gallery_15_p005_f.jpg) |
| #16 | **P043** | 56 | 7×18 | 13.61 | 11 | [View image](panels/gallery_top16/gallery_16_p043_f.jpg) |

---

## Repository Contents & Audit Receipts

- **[`epstein-unshred-dossier-v3.pdf`](epstein-unshred-dossier-v3.pdf)** — Complete 12-page publication-grade forensic report (English).
- **[`epstein-unshred-dossier-ru.pdf`](epstein-unshred-dossier-ru.pdf)** — Complete 14-page Russian edition with plain-language clickable glossary & links.
- **[`orqanix-epstein-unshred-carousel.pdf`](orqanix-epstein-unshred-carousel.pdf)** — 6-slide 1080×1350 (4:5) LinkedIn Document Carousel covering the Dec 17 Congressional veto override and System 1 / System 2 classification pipeline.
- **[`assets/orqanix-epstein-unshred-infographic.png`](assets/orqanix-epstein-unshred-infographic.png)** — 2160×2700 2x Retina 4:5 editorial scorecard.
- **[`index.html`](index.html)** — Interactive browser gallery & transcript explorer (served via GitHub Pages).
- **[`data/transcripts_v3.json`](data/transcripts_v3.json)** — Structured visually inspected transcripts for Top 10 upright panels.
- **[`data/tier1_panels_v3.json`](data/tier1_panels_v3.json)** — Inventory of all 66 Tier-1 clean panels (`size ≥ 40, LR ≤ 16.0`, 4,637 pieces).
- **[`data/stage3_triage_summary.json`](data/stage3_triage_summary.json)**, **[`data/ocr_orientation_report.json`](data/ocr_orientation_report.json)**, **[`data/stage4_split_report.json`](data/stage4_split_report.json)**, **[`data/phase3_questions.json`](data/phase3_questions.json)** — Verified pipeline metrics and calibrated `evaluate_decisions` rubric.

---

## Primary Sources & Attribution

- **Source Scans:** U.S. Department of Justice public release `EFTA00259587.pdf` (FBI Evidence `1B104` / Lab `Item 25`, 109 pages, 60 plastic boards).
- **Benchmark Reference:** Thijs Simonian, *“Unshredding the Epstein Files”*, [thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded) (published December 16, 2026).
- **Reconstruction Engine:** [Orqanix](https://orqanix.com) (AxWise GmbH) — deterministic Rust 2D geometry engine + System 1 (`gemini-decision-2`, `0`-output-token classifier: `2,823` vetoes, `61` locks, `3,014` uncertain) + System 2 (escalated `12× Qwen4` visual reasoning swarm: `884` locks, `732` vetoes, `1,398` abstentions).
