# Unshredding DOJ EFTA00259587 — v8 + v7.5 + v7 Cold-Audited Public Release

**Zero-Hallucination Dual-Process Reconstruction (`System 1` + `System 2` + Phase 3 Cold Cross-Audit + v8 FBI-Anchored 2D Page Reassembly) on `9,975` Physical Shreds from FBI Evidence `1B104` / `Item 25`**

[![Interactive Archive](https://img.shields.io/badge/Live_Archive-323_Certified_v8_2D_Strips-b3261e?style=for-the-badge)](https://axwise-gmbh.github.io/efta00259587-unshredded/)
[![Verified JSON](https://img.shields.io/badge/Verified_Data-v8_archive_index.json-1a1917?style=for-the-badge)](data/v8_archive_index.json)
[![Redaction Manifest](https://img.shields.io/badge/Redaction-42_Boxes_0_Leaks-92400e?style=for-the-badge)](data/redaction_manifest.json)
[![Certified JSON](https://img.shields.io/badge/Verified_Data-v7_certified_final.json-1a1917?style=for-the-badge)](data/v7_certified_final.json)
[![Gapped Lists JSON](https://img.shields.io/badge/Gapped_Data-v75_gapped_lists.json-2b4f9e?style=for-the-badge)](data/v75_gapped_lists.json)
[![PDF Dossier](https://img.shields.io/badge/PDF_Dossier-Download_Report-1a1917?style=for-the-badge)](epstein-unshred-dossier-v8.1.pdf)
[![Orqanix](https://img.shields.io/badge/Built_with-Orqanix_S1%2BS2%2BCold-2b4f9e?style=for-the-badge)](https://orqanix.com)

<p align="center">
  <img src="assets/orqanix-epstein-unshred-infographic.png" alt="Orqanix System 1 + System 2 Unshredding Scorecard" width="680" />
</p>

---

> ## ⚠️ Retired-v3 Erratum Notice (Corrected Greedy-Grid Denominator)
>
> We audited and retired our earlier v3 headline claim of **`94.77%`**. The actually-published Dec 17 v3 headline was **`9,453 / 9,975`** (**`94.77%`** — matching the original Dec 17 LinkedIn post, PDF v3 page 1, and `data/ocr_orientation_report.json`); an intermediate draft of this erratum had misquoted the denominator as `7,544 / 7,960`, contradicting the published v3 release — corrected here. `9,975` remains the **total shreds extracted** across the 109-page DOJ PDF. That v3 metric measured *greedy grid attachment* inside Rust, **not** verified true-neighbor accuracy.
>
> Deep visual QA across the v1–v4 assemblies exposed **5 concrete failure modes**:
> 1. **Renderer `ori >= 2` front/back swap bug:** Certain rotated orientations swapped front and back faces during panel rendering.
> 2. **`inset=3` edge cropping:** Cropping 3 px off strip edges removed real cut-boundary ink and stroke continuations.
> 3. **7 px plastic-sleeve shadow poisoning:** Dark scanner sleeve borders around strips poisoned Top–Bottom (`TB`) row matching.
> 4. **1 px-only edge matching & duplicate clones:** Single-pixel boundary matching missed inter-letter whitespace and cloned duplicate Amazon printouts across unrelated regions.
> 5. **99.8% unaudited greedy merges:** Unaudited greedy attachment chained unrelated documents into unreadable 64-piece jumbles — and quoted roster terms like `Plumber` / `1st Captain` appeared inside **single intact strips**, not multi-strip joins.
>
> **v7 `STRICT_VERIFIED_ONLY` Fix:** We rebuilt the entire pipeline from the raw `9,975` shreds, enforced **0 unverified greedy attaches** and **0 Pure-S1 auto-locks** in v7/v7.5, ran exhaustive System 1 (`gemini-decision-2`) + System 2 (`gemini-4-hydrogen`) + adversarial audits, added the Phase 3 **Cold Cross-Audit**, and individually inspected all certified chains by eye — certifying **`48` publishable touching blocks (`107` strips, `59` verified seams, `0` TB multi-row locks)**. v8.1's **`323`** certified strips (**`3.24%`** of `9,975`) are anchored to public FBI Matchmaker tray photos, whereas strictly blind zero-FBI verification (v7) certified `107` strips across `48` blocks (`59` seams).

---

## v8 FBI-Anchored 2D Page Reconstruction (Headline Release)

v8 rebuilds the certified v7/v7.5 blocks into **2D page reconstructions anchored directly on the FBI tray photography**, with per-strip deskew correction, dual-sided (`FRONT` + `BACK`) verification, and an isolated cold-audit veto pass. Canonical receipt: [`data/v8_archive_index.json`](data/v8_archive_index.json) (`v8-archive-public`).

| Metric | v8 Verified Value | Notes |
| :--- | :--- | :--- |
| **Certified 2D Strips** | **`323`** across **`13`** panels | S2-verified & cold-audited physical strips |
| **Tier 1 — Crisp 2D Pages** | **`6`** pages · **`281`** strips | Full-page reconstruction, dual-sided verified |
| **Tier 2 — Partial Pages** | **`3`** pages · **`35`** strips | Usable partial reconstructions |
| **Tier 3 — Anchor Clusters** | **`4`** panels · **`7`** strips | `p34`, `p43`, `p75` downgraded by Cold Audit; `p15` unreviewed |
| **Dead / Unassembled Trays Excluded** | **`4`** | `fbi_p05`, `fbi_p07`, `fbi_p20`, `fbi_p21` |
| **Cold-Audit Vetoes Applied** | **`5`** | Isolated `gemini-4-hydrogen-cold-isolated` worker |
| **Net-New vs v7 / v7.5** | **`320`** brand-new strips | Only `2` v7 overlap + `1` v7.5 overlap — `323` strips are orthogonal to earlier releases |
| **Leaked PII Tokens** | **`0`** | Phase 5 DOJ/victim-privacy redaction (see below) |

### Headline Dual-Sided Discovery — `fbi_p33_c00` (Unphotographed Flight Itinerary)

On the **physical back** of an American Express Fine Hotels & Resorts / Cuba OFAC compliance page (`+6°` deskew, `29` strips, `93.1%` dual-sided), v8 reconstructed an **unphotographed American Airlines `AA 1943` Miami → Charlotte itinerary** (`10:56 AM` → `01:51 PM`, `2 Hr 55 Min`, `Boeing 737-800`, `Economy Class`, `Non-stop`, `AMERICAN EXPRESS`) that the FBI's **single-sided photographs never captured**. Sanitized verbatim back transcript excerpt: `AA 1943 · Miami / Charlotte · 10:56 AM · 01:51 PM · Economy Class · Boeing 737-800 · Non-stop · AMERICAN EXPRESS`. Narrow booking-locator / account-code fragments on this panel are blacked out (Phase 5).

### All 6 Tier 1 Pages (Crisp 2D, Dual-Sided Verified)

| Panel | Strips | Angle | Dual-Sided | Cold-Audit Verdict | Redaction | Sanitized Highlights | Preview |
| :--- | :---: | :---: | :---: | :--- | :--- | :--- | :---: |
| `fbi_p06_c00` | **104** | `0°` | 90.4% | `CONFIRM_TIER1` | 1 box (workstation username) | Grocery receipt (`CALABAZA PUMPKIN`, `PRODUCE`, `CASH / CHANGE`) | [page_clean.png](panels/v8_redacted/fbi_p06_c00/page_clean.png) |
| `fbi_p16_c00` | **55** | `0°` | 78.2% | `CONFIRM_TIER1` | 2 boxes (public WAN IP prefix) | Epson Wi-Fi Direct status sheet (`EPSONC3`, `GROUP`, RFC-1918 left visible) | [page_clean.png](panels/v8_redacted/fbi_p16_c00/page_clean.png) |
| `fbi_p17_c00` | **41** | `0°` | 73.2% | `CONFIRM_TIER1` | 0 boxes | Epson Wi-Fi Direct / Cloud / TCP-IP status fragments; cold audit verified zero PII | [page_clean.png](panels/v8_redacted/fbi_p17_c00/page_clean.png) |
| `fbi_p33_c00` | **29** | `+6°` | 93.1% | `CONFIRM_TIER1` | 3 boxes (booking locator & account-code fragments) | Amex Fine Hotels & Resorts / Cuba OFAC front; **`AA 1943` Miami → Charlotte back** | [page_clean.png](panels/v8_redacted/fbi_p33_c00/page_clean.png) |
| `fbi_p12_c00` | **27** | `-8°` / `0°` | 77.8% | `CONFIRM_TIER1` | 4 boxes (payment auth/sequence codes) | Four St. Thomas receipts (Terminal, Fresh/Banana, Cravin’ Crabs, The Fruit Bowl); merchant names/dates preserved; zero `C:\WINDOWS` content on this panel | [page_clean.png](panels/v8_redacted/fbi_p12_c00/page_clean.png) |
| `fbi_p76_c00` | **25** | `0°` | 0% (all 25 backs blank) | `PROMOTED_TIER1_V81` | 18 boxes (recipient name & street address) + full DOJ-redacted FBI cover | NEW Tier 1 #6 — Amazon order slips (`GriNsmile` / `CARBONA` / `Superkleen Direct`); `+19` strips promoted via deskew slot-fill at `0°`; front-only ink, backs visually blank | [page_clean.png](panels/v8_redacted/fbi_p76_c00/page_clean.png) |

### Tier 2 & Tier 3 Panels

**Tier 2 (`3` partial pages, `35` strips):** `fbi_p22_c00` (**20** strips, `0°`, 75% dual-sided, 4 recipient-name/signature boxes + full DOJ-redacted FBI cover — partial ledger cluster from a mixed 4-column tray; v8.1 hygiene ejected `5` Windows-driver/inverted strips [`25 → 20`]), `fbi_p64_c00` (**11** strips, `0°` / `+7°` deskew recovering `+2` extra strips, FBI redaction zone + third-party email column black-boxed), `fbi_p54_c00` (**4**, `0°`, 100%, employee roster & phone column redacted + full FBI cover).

**Tier 3 (`4` anchor clusters, `7` strips):** `fbi_p34_c00` (**2**, `±8°`), `fbi_p43_c00` (**2**, `0°`) — both **downgraded by Cold Audit** anchor clusters; `fbi_p75_c00` (**2** certified `0°` strips of `6` dual-sided back strips; a `4`-strip `-6°` proposal **downgraded by Cold Audit**); `fbi_p15_c00` (**1**, `0°`, unreviewed).

---

## Mandatory DOJ & Victim-Privacy Redaction (Phase 5)

Canonical manifest: [`data/redaction_manifest.json`](data/redaction_manifest.json) (`v8-phase5-redacted`). Policy: solid-black boxes (`+12 px` 2× padding, pane-clipped) over FBI redaction zones, third-party email columns, employee roster, workstation credentials, public WAN IP, payment auth/sequence codes, recipient names/addresses, and booking-locator fragments — back-pane boxes mirrored (`x_back = W2 − (x2 + w2)`), with safety margins.

| Phase 5 Redaction Metric | Value |
| :--- | :--- |
| **Panels audited & redacted** | **`9`** |
| **Redaction boxes applied** | **`42`** |
| **FBI redaction zones enforced** | **`1`** (`fbi_p64_c00`) |
| **PII zones redacted** | **`8`** |
| **Leaked PII tokens** | **`0`** |

Redacted categories: employee roster names & phones (`fbi_p54_c00`, 2 boxes + full FBI cover), recipient names & street addresses (`fbi_p76_c00` 18 boxes + full FBI cover; `fbi_p22_c00` 4 boxes + full FBI cover), personal email column (`fbi_p64_c00`, 4 boxes), workstation login credential fragment (`fbi_p06_c00`, 1 box), public WAN IP prefix (`fbi_p16_c00`, 2 boxes), card-terminal authorization/sequence codes (`fbi_p12_c00`, 4 boxes), booking-locator / account-code fragments (`fbi_p33_c00`, BACK, 3 boxes). Every redacted PNG carries SHA-256 unredacted/redacted hash receipts in the manifest.

---

## How Orqanix's System 1 + System 2 + Cold Audit Works (v8.1 Story)

On December 16, 2026, Stanford CS student **Thijs Simonian** published his reconstruction of DOJ file `EFTA00259587.pdf` — **`99h 32m 44s`** of machine time across **`9,975`** physical shreds — and showed what a single deterministic pass can leave behind: unreconstructed boards, silent front/back swaps, and unreadable paper. We asked **[Orqanix](https://orqanix.com)** to do the same job with a different brain.

**The human event → the machine audit:** Thijs's December 16 post ran on GPT-6.3 Astra. Orqanix reruns the same evidence through a dual-process stack: **System 1** (`gemini-decision-2`, zero-reasoning triage at `0` output tokens) casts the fast, cheap veto votes; **System 2** (`gemini-4-hydrogen` visual reasoning + adversarial lexical audits) double-checks every proposed join; and an isolated **Cold Cross-Audit** (`gemini-4-hydrogen-cold-isolated`) reviews the finalists with no context from the builders.

**The cold audit's honest verdict:** it **retired our own v1–v4 releases outright** — the `94.77%` greedy-grid headline was a placement fraction, not verified accuracy — and forced a full rebuild from the raw shreds. The rebuild lives in **2D deskewed physical space with back-side flipping**: strips are deskewed per panel (`0°` / `±6°` / `±8°`, incl. the `+7°` pass on `fbi_p64_c00`), every strip is verified **FRONT + BACK** (recovering the unphotographed `AA 1943` itinerary on `fbi_p33_c00`'s physical back), and nothing publishes unless both sides agree. Final tally: **`323` certified strips / `6` Tier 1 / `3` Tier 2 / `4` Tier 3 / `42` redaction boxes / `0` PII leaks**.

### Head-to-Head — Thijs (GPT-6.3 Astra) vs Orqanix (S1 + S2 + Cold Audit, v8.1)

| Dimension | Thijs Simonian · Dec 16, 2026 | Orqanix v8.1 (this release) |
| :--- | :--- | :--- |
| Compute | `99h 32m 44s` single-model run | `9,975` shreds · `146` verified chains → `323` certified 2D strips |
| Verification model | Single greedy pass | System 1 triage + System 2 adversarial + isolated Cold Cross-Audit |
| Front/back coverage | Front-side photography only | Dual-sided (`FRONT` + `BACK`) — unphotographed `AA 1943` back recovered |
| Deskew | None reported | Per-strip deskew `0°` / `±6°` / `±7°` / `±8°` (`fbi_p64_c00` +7°, `fbi_p76_c00` +19-strip slot-fill at `0°`) |
| Self-criticism | None published | v1–v4 retired by cold audit; retired-v3 erratum preserved |
| Privacy | Raw scans | Phase 5: `42` solid-black boxes / `9` panels / `0` PII leaks |

---

## Executive Summary & v7 Cold-Audited Scorecard

On December 16, 2026, Stanford CS student Thijs Simonian published a reconstruction of DOJ file `EFTA00259587.pdf` (109 pages of scans across 60 FBI boards of shredded paper seized on August 12, 2019 from Building A4, Room Q on Little St. James) ([thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded)). We ran `EFTA00259587.pdf` through **[Orqanix](https://orqanix.com)** blind — without consulting FBI 2021 reconstructions or external layout hints.

In v7 (`v7_strict_verified_only`), we report **only** physically verified, cold-audited multi-strip joins:

| Metric | v7 Verified Value | Notes |
| :--- | :--- | :--- |
| **Physical Shreds Extracted** | **`9,975`** | `400/400` 180° symmetry self-tests passed (`max_rot_err = 0.000036`) |
| **Unique Hard Vetoes Enforced** | **`2,954`** (`11,816` D2) | Combined S1 + S2 + adversarial lexical vetoes |
| **Unique Verified Seams Locked** | **`201`** (`804` D2) | `60` double-verified R1 S1 + `134` R1 S2 + `7` R2 lexical locks |
| **Strictly Verified Single-Row Chains** | **`146`** | `313` shreds · `167` seams · `2–4` strips · `0` greedy attaches |
| **Chains Dropped in Page-by-Page QA** | **`98`** | Plain paper, baseline-only stragglers, color/font jumps |
| **Certified Touching Blocks** | **`48`** | **`27` Readable Text** (`62` strips, `35` seams) + **`21` Visual / Photo** (`45` strips, `24` seams) |
| **Certified Strip & Seam Breakdown** | **`107` strips · `59` seams** | `11×` 3-strip + `37×` 2-strip · `8` dual-sided (`FRONT` + `BACK`) · **`0` TB multi-row locks** · **`0` unverified attaches** |
| **Pure-S1 Auto-Locks (v7/v7.5)** | **`0`** | Every lock passes System 2 (and cold isolation for v7.5) |
| **v7.5 Verified Gapped Strips (non-adjacent)** | **`146`** | Template-aligned same-`y` strips across `[...]` gaps · **`0` newly proposed adjacent seams** |

### 11× Certified 3-Strip Blocks
**Canonical 3-strip roster (11, from `data/v7_certified_final.json`):** `P001`, `P002`, `P003`, `P005`, `P007`, `P009`, `P014`, `P033`, `P012`, `P013`, `P019`. The remaining **`37`** certified blocks are 2-strip. All 48 certified block images live under `panels/v7_certified/` as `v7_pXXX_front.png` (plus `v7_pXXX_back.png` for the 8 dual-sided blocks), and every path is verified on disk.

---

## v7 Adjacent Seam Pilot & Phase 1 Verdicts

Funnel: Rust `extend_v7.rs` on **`10`** target blocks (`20` Hop-1 + `4` Hop-2 open edges) — **`11/11`** GT self-test in Top 20 (median rank `5`) — **`279,966`** oriented candidates scanned → **`1,108`** emitted → System 1 `gemini-decision-2` (**`1,108`** audited, `limit=48`, **`0`** timeouts, **`0`** auto-locks) → **`199`** shortlisted → System 2 adversarial `gemini-4-hydrogen` (**`197`** final vetoes, **`1`** uncertain, **`1`** confirmed lock).

### Phase 1 Adjacent Seam Verdicts
- ✅ **`v7_0151` CONFIRMED** — `P033 L` + strip `2113` (`b13_s068`) → genuine **3-strip Amazon B&W header** `...rder 112-05 / ...n.com®` (`[2113, 581, 4506]`). Stage 0 Rank **`#2`**, Stage 1 prob **`0.86`**, independently **CONFIRMED in Phase 3 cold cross-audit**.
- ❌ **`v7_0374` VETOED** — `P079 L` + strip `7683` (`tml/x_orde`) rejected as a **non-adjacent gap**: Amazon print URLs require `ref=pp` between `.html/` and `x_orde`; strip `7683` stops below `ip1`; Hop-2 strip `365` literally reads `ppx`. Moved to `gapped_template_anchors` alongside `3299` (`Am/a`), `7683`, and `365` (`ppx`), with strip `8935` stamped **`COLD_AUDIT_VETOED_FROM_A1_SHEET`** and **excluded from the `146` gapped strips**.

---

## v7.5 Gapped Sparse Sheets (Strictly Separated from Certified Touching Blocks)

> **Legend:** Solid emerald frame = **certified touching seam** (verified physical adjacency). Dashed blue frame + `[...]` spacer = **template-aligned same-`y` strip** — **NON-ADJACENT**; never implies physical adjacency or single-copy identity across a gap.

Funnel: Rust global 1D `y`-profile (`match_v75.rs`, ignoring cut-edge adjacency, **`413`** emitted across **`12`** slots) → System 1 `gemini-decision-2` (**`413`** audited, `limit=48`, **`0`** timeouts, **`0`** auto-locks) → **`200`** shortlisted → System 2 parallel `gemini-4-hydrogen` (**`200`** audited, **`153`** kept, **`47`** vetoed) → **Phase 3 Cold Cross-Audit** (isolated `gemini-4-hydrogen-cold-isolated` worker: `P033` **CONFIRMED**, **`7`** gapped strips vetoed [`v75_0030, v75_0022, v75_0180, v75_0171, v75_0183, v75_0278, v75_0281`], **`1`** text correction [`v75_0036`: `on. / ma`]) → **`146` verified gapped strips**, **`0`** newly proposed adjacent seams.

| Sheet | File | Gapped Strips | Slot Breakdown |
| :--- | :--- | :---: | :--- |
| **A — Amazon Orders & URLs** | [`panels/v75_sheets/sheet_A_amazon_orders_urls.png`](panels/v75_sheets/sheet_A_amazon_orders_urls.png) | **43** | `A1` B&W Amazon (`P033`): `7` · `A2` Color Amazon (`P009`): `12` · `A3` Print URLs (`P079/P003/P005/P023/P034`): `24` |
| **B — Receipts, Ledgers & Tables** | [`panels/v75_sheets/sheet_B_receipts_ledgers_tables.png`](panels/v75_sheets/sheet_B_receipts_ledgers_tables.png) | **53** | `B1` (`P001`): `18` · `B2` (`P014`): `17` · `B3` (`P087`): `5` · `B4` (`P104`): `10` · `B5` (`P035`): `3` |
| **C — Ruled Forms & Blue Legal** | [`panels/v75_sheets/sheet_C_ruled_forms_blue_legal.png`](panels/v75_sheets/sheet_C_ruled_forms_blue_legal.png) | **31** | `C1` (`P036`): `9` · `C2` (`P002`): `4` · `C3` Conditions of Use / Privacy Notice / `ty litig` (`P039`): `18` |
| **D — Dual-Sided Knit Printout** | [`panels/v75_sheets/sheet_D_dual_sided_knit_printout.png`](panels/v75_sheets/sheet_D_dual_sided_knit_printout.png) | **19** | `D1` Schweitzer Linen / Luxury Linens cream-knit back (`P129`): `19` |

Full verbatim gapped text lists per slot: [`data/v75_gapped_lists.json`](data/v75_gapped_lists.json) and the interactive v7.5 section in [`index.html`](index.html).

---

## Release Lineage

| Release | Status | Certified Output | Notes |
| :--- | :--- | :--- | :--- |
| **v3 / v4** | 🚫 Retired erratum | Greedy grid fraction only | `94.77%` measured greedy grid attachment, not verified neighbor accuracy; preserved for reproducibility |
| **v6** | Historical baseline | Baseline certified set | Superseded by v7; receipt preserved |
| **v7** | ✅ Cold-audited | **`48` blocks / `107` strips / `59` seams** | `STRICT_VERIFIED_ONLY` rebuild, `0` greedy attaches, `0` Pure-S1 auto-locks |
| **v7.5** | ✅ Cold-audited | **`146` gapped strips** | Template-aligned non-adjacent same-`y` strips across 4 sheets |
| **v8** | ✅ **Headline release** | **`323` 2D strips / `6` Tier 1 pages** | FBI-anchored 2D page reconstruction, `320` net-new strips, Phase 5 redaction (`42` boxes), `0` PII leaks |
| **v8.1** | ✅ **Hygiene release** | **`323` certified strips · `42` redaction boxes** | v8.1 hygiene fixes (5 mixed-tray Windows-driver/inverted strips ejected from `fbi_p22_c00`, `25 → 20`; `fbi_p76_c00` deskew slot-fill promoted `6 → 25` as Tier 1), tightly-cropped high-res `front.png` / `back.png` / `fbi.png` for all 9 public panels, pinpoint hotspot map, and an interactive pan/zoom FRONT/BACK/FBI viewer |

---

## v7 Architecture & Dual-Process Audit Funnel

1. **Rust 2D Multi-Scale Solver (`stage2_solver_v6.rs`):**
   - Full-Row Baseline ZNCC + 4 px Band ZNCC/L1 + 1 px MGC + 2D row-demeaned anti-clone filter (`clone_corr`) + D2 chain-flip merging.
   - Passed `400/400` 180° symmetry self-tests (`max_rot_err = 0.000036`) and extracted **`9,975`** physical shreds.
2. **System 1 — Zero-Reasoning Classifier (`evaluate_decisions` on `gemini-decision-2`, `0` output tokens):**
   - **Round-1 LR seam crops:** Audited 100% of **`2,464`** candidates → **`1,331`** hard vetoes, **`125`** raw auto-locks, **`634`** escalated to System 2.
   - **Round-2 chain-extension crops:** Audited **`1,133`** candidates → **`559`** S1 hard vetoes (`574` passed to System 2).
   - **Round-2 Top–Bottom (`TB`) crops:** Audited **`200`** candidates → **`124`** S1 hard vetoes (`76` passed to System 2).
3. **System 2 (`gemini-4-hydrogen` Visual Reasoning Swarm + Independent Adversarial Lexical-Readability Audits):**
   - **Double-audit of Round-1 S1 auto-locks:** All **`125`** raw S1 auto-locks were double-audited using the union of two independent visual audits → **`59`** hard vetoes + **`6`** uncertain dropped → **`60`** clean double-verified S1 locks.
   - **Escalated Round-1 seams:** Audited **`634`** seams → **`134`** locks, **`500`** hard vetoes.
   - **Round-2 chain extensions:** Audited **`574`** candidates → **`220`** initial visual locks → **`66`** dropped as tainted-anchor or independent audit `w2_vetoes_37` → remaining `154` put through a strict **adversarial lexical-readability + typography-continuity audit**, which caught baseline-only gibberish/font/color false positives and vetoed **`147`**, leaving **`7`** rock-solid lexical extensions.
   - **Top–Bottom row-stack candidates:** Audited **`76`** TB candidates → **`0`** verified TB multi-row locks (`26` vetoes, `50` uncertain).
4. **Closed-Loop `STRICT_VERIFIED_ONLY` Rust Re-Solve:**
   - Enforced **`201`** unique locked seams (`804` D2) and **`2,954`** unique hard vetoes (`11,816` D2) with **0 unverified greedy attaches, 0 collisions, 0 duplicates, 0 veto violations** → **`146`** strictly verified single-row chains (`313` shreds, `167` seams, `2–4` strips, `0` TB multi-row locks).
5. **Page-by-Page Visual Readability QA:**
   - All **`146`** chains were individually inspected by eye plus final straggler overrides: **`98`** chains dropped (plain paper, baseline-only stragglers, color/font jumps) → **`48`** certified publishable touching blocks (`27` text + `21` visual/photo).
6. **v7 Adjacent Seam Pilot (`extend_v7.rs`) + Phase 3 Cold Cross-Audit:**
   - See funnel above; final yield **`1`** confirmed lock (`v7_0151`) and **`1`** non-adjacent veto reclassified to `gapped_template_anchors` (`v7_0374`).
7. **v7.5 Gapped Sparse Sheets (`match_v75.rs`):**
   - Global 1D `y`-profile ignoring cut-edge adjacency → **`146`** verified gapped strips across 4 sheets, **`0`** newly proposed adjacent seams, cold-audit isolated worker (`gemini-4-hydrogen-cold-isolated`).
8. **v8 FBI-Anchored 2D Page Reconstruction:**
   - FBI tray photography as fixed geometric anchors, per-strip deskew (`0°` / `±6°` / `±8°` per panel), dual-sided strip verification (`FRONT` + `BACK` back-strips), isolated cold-audit veto pass (`gemini-4-hydrogen-cold-isolated`, **`5`** vetoes) and Phase 5 DOJ/victim-privacy redaction → **`323`** certified 2D strips / **`13`** panels / **`6`** Tier 1 pages / **`42`** redaction boxes / **`0`** PII leaks.

---

## Certified Touching Blocks — `27` Text Blocks (`62` Strips · `35` Seams)

Every block below is upright-locked, strictly verified (`0` greedy merges), and genuinely readable across every cut (`panels/v7_certified/`):

| Code | Strips (Seams) | Document Type | Label | Verbatim OCR / Inspected Text | Orientation | Image |
| :---: | :---: | :--- | :--- | :--- | :---: | :--- |
| **P001** | 3 (2) | Receipt / Totals | $65.81 / $0.60 Receipt Totals | `$65.81. / $0.60. / -------- / $65.81. / $0.60.` | upright | [Front](panels/v7_certified/v7_p001_front.png) |
| **P002** | 3 (2) | Ruled Table / Form | Ruled Table: 'ndry, a' + 'McDow' bleed-through | `ndry, a / [McDow bleed-through]` | upright | [Front](panels/v7_certified/v7_p002_front.png) |
| **P003** | 3 (2) | URL / Printout Header | URL Query Fragment '8&d/re=p' | `8&d/re=p` | upright | [Front](panels/v7_certified/v7_p003_front.png) |
| **P005** | 3 (2) | URL / Printout Header | Hex Path Fragment '354ed15/' | `354ed15/` | upright | [Front](panels/v7_certified/v7_p005_front.png) |
| **P007** | 3 (2) | Document Header | Hyphenated Header '- um - 49' | `- um - 49` | 180° flipped upright | [Front](panels/v7_certified/v7_p007_front.png) |
| **P009** | 3 (2) | Amazon Order Printout | Amazon.com Order Header + Smile Logo | `.com - O / azon [orange smile]` | upright | [Front](panels/v7_certified/v7_p009_front.png) |
| **P014** | 3 (2) | Receipt / Ledger | Aligned Receipt Columns (00000 / 33188 / 00840 / 3328) | `00000 / ------ / 33188 / 00840 / ------ / 3328 / - / 962` | upright | [Front](panels/v7_certified/v7_p014_front.png) |
| **P020** | 2 (1) | Grid / Table | Grid Cell Labels ('ndie / P / zes') | `ndie / P / zes` | upright | [Front](panels/v7_certified/v7_p020_front.png) |
| **P023** | 2 (1) | URL / Printout Header | Amazon URL Path '/1/maz' | `/1/maz` | upright | [Front](panels/v7_certified/v7_p023_front.png) |
| **P027** | 2 (1) | Printout / Media | Bold Serif 'HBO' Header | `HBO` | upright | [Front](panels/v7_certified/v7_p027_front.png) |
| **P029** | 2 (1) | Printed Body Text | 4-Line Document Block ('Est / meric / w hot / ssage') | `) Est / meric / w hot / ssage` | upright | [Front](panels/v7_certified/v7_p029_front.png) |
| **P033** | 3 (2) | Amazon Order Printout | Amazon Order Header ...rder 112-05 / ...n.com® (v7 Extended 3-Strip) | `...rder 112-05 / ...n.com®` | upright | [Front](panels/v7_certified/v7_p033_front.png) |
| **P034** | 2 (1) | URL / Printout Header | URL Parameter '935D=' | `935D=` | upright | [Front](panels/v7_certified/v7_p034_front.png) |
| **P035** | 2 (1) | 2019 Ledger / Header | Shaded Date Header ('Date / 7/25/19') | `Date / 7/25/19` | upright | [Front](panels/v7_certified/v7_p035_front.png) |
| **P036** | 2 (1) | Insurance / Property Table | Ruled Table ('ssura / wner / On') | `: P / ssura / wner / On` | upright | [Front](panels/v7_certified/v7_p036_front.png) |
| **P038** | 2 (1) | Form / Reference ID | Orange Reference Digits '389-' | `389-` | upright | [Front](panels/v7_certified/v7_p038_front.png) |
| **P039** | 2 (1) | Legal / Web Printout | Blue Hyperlink 'ty litig[ation]' | `ty litig` | upright | [Front](panels/v7_certified/v7_p039_front.png) |
| **P054** | 2 (1) | Dual-Sided Printout | Orange '331' + Blue Link 'dsco' | `331 / dsco` | upright | [Front](panels/v7_certified/v7_p054_front.png) · [Back](panels/v7_certified/v7_p054_back.png) |
| **P056** | 2 (1) | Reference Number | 5-Digit Code '83436' | `83436` | upright | [Front](panels/v7_certified/v7_p056_front.png) |
| **P067** | 2 (1) | Web / Catalog Printout | Blue Hyperlink 'sel Pri' + '48' | `sel Pri / 48` | upright | [Front](panels/v7_certified/v7_p067_front.png) |
| **P072** | 2 (1) | 2019 Email / Printout | 2019 Date + Blue Link '19, Co' | `19, Co` | upright | [Front](panels/v7_certified/v7_p072_front.png) |
| **P076** | 2 (1) | Form / Reference ID | Bold Orange '3861' | `3861` | upright | [Front](panels/v7_certified/v7_p076_front.png) |
| **P079** | 2 (1) | Order Printout | Header 'ip1' + 'x_orde[r]' | `ip1 / x_orde` | upright | [Front](panels/v7_certified/v7_p079_front.png) |
| **P087** | 2 (1) | Financial / Invoice Table | Zebra-Striped Table Row 'son $18' | `son $18` | upright | [Front](panels/v7_certified/v7_p087_front.png) |
| **P104** | 2 (1) | Redacted Financial Table | 9-Row Masked Account/SSN Column ('XXX-XX-XXXX') | `-XXXX / -XXXX / XXXX / XXXX- / XXX-X / XXX-X / XXX-X / XXX-XX / XX-XX` | upright | [Front](panels/v7_certified/v7_p104_front.png) · [Back](panels/v7_certified/v7_p104_back.png) |
| **P120** | 2 (1) | Financial Statement | Orange 'Fina[ncial]' + Ref '-264178' | `-264178 / Fina` | upright | [Front](panels/v7_certified/v7_p120_front.png) · [Back](panels/v7_certified/v7_p120_back.png) |
| **P129** | 2 (1) | Dual-Sided Web Printout | Dual-Sided Printout ('https: / ofes / etaile / Lines for') + Knit Back | `https: / ofes / etaile / Lines for / cs, w exclus` | upright | [Front](panels/v7_certified/v7_p129_front.png) · [Back](panels/v7_certified/v7_p129_back.png) |

---

## Certified Touching Blocks — `21` Visual / Photo Blocks (`45` Strips · `24` Seams)

| Code | Strips (Seams) | Document Type | Label | Verbatim OCR / Inspected Text | Orientation | Image |
| :---: | :---: | :--- | :--- | :--- | :---: | :--- |
| **P012** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | `—` | upright | [Front](panels/v7_certified/v7_p012_front.png) |
| **P013** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | `—` | upright | [Front](panels/v7_certified/v7_p013_front.png) |
| **P019** | 3 (2) | Garment / Texture Photo | Visual/Photo Block (3 strips) | `—` | upright | [Front](panels/v7_certified/v7_p019_front.png) |
| **P053** | 2 (1) | Photograph | B&W Architectural Building Facade Photo | `—` | upright | [Front](panels/v7_certified/v7_p053_front.png) |
| **P059** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p059_front.png) · [Back](panels/v7_certified/v7_p059_back.png) |
| **P060** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p060_front.png) |
| **P061** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p061_front.png) · [Back](panels/v7_certified/v7_p061_back.png) |
| **P101** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p101_front.png) |
| **P102** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p102_front.png) |
| **P103** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p103_front.png) · [Back](panels/v7_certified/v7_p103_back.png) |
| **P108** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p108_front.png) |
| **P109** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p109_front.png) |
| **P110** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p110_front.png) |
| **P132** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p132_front.png) |
| **P133** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p133_front.png) · [Back](panels/v7_certified/v7_p133_back.png) |
| **P134** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p134_front.png) |
| **P136** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p136_front.png) |
| **P139** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | 180° flipped upright | [Front](panels/v7_certified/v7_p139_front.png) |
| **P141** | 2 (1) | Photograph | B&W Outdoor Tree & House Roof Photo | `—` | upright | [Front](panels/v7_certified/v7_p141_front.png) |
| **P142** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p142_front.png) |
| **P143** | 2 (1) | Garment / Texture Photo | Visual/Photo Block (2 strips) | `—` | upright | [Front](panels/v7_certified/v7_p143_front.png) |

---

## Repository Contents, PDFs & Historical v3/v4 Records

### Active v8 / v7.5 / v7 Artifacts & Reports
- **[`index.html`](index.html)** — Interactive browser archive: **v8 2D Pages** (default tab: `323` strips, Tier 1/Tier 2 cards with FRONT/BACK + FBI Compare toggles, click-to-zoom lightbox, sanitized verbatim transcripts, redaction badges), Phase 5 Redaction & Cold Cross-Audit panel, all `48` v7 certified touching blocks, and the dedicated **v7.5 Gapped Sparse Sheets (`146` strips, `[...]` gaps)** section.
- **[`data/v8_archive_index.json`](data/v8_archive_index.json)** — Canonical v8 receipt (`v8-archive-public`, v8.1): `323` certified 2D strips, `13` panels, Tier 1/2/3 breakdown, cold-audit vetoes, provenance overlaps, sanitized verbatim transcripts, and public redacted panel paths.
- **[`data/redaction_manifest.json`](data/redaction_manifest.json)** — Canonical Phase 5 receipt (`v8.1-phase5-redacted`): `42` redaction boxes across `9` panels, redaction policy, per-panel categories, and SHA-256 unredacted/redacted hash receipts.
- **[`data/v7_certified_final.json`](data/v7_certified_final.json)** — Canonical v7 machine-readable receipt (`v7_strict_verified_only`): `48` blocks, `107` strips, `59` seams, pilot verdicts, and `gapped_template_anchors`.
- **[`data/v75_gapped_lists.json`](data/v75_gapped_lists.json)** — Canonical v7.5 receipt (`v75_gapped_sheets`): `146` verified gapped strips, cold-audit vetoes/corrections, and per-slot full text lists.
- **[`data/v6_certified_final.json`](data/v6_certified_final.json)** — Historical v6 baseline receipt (preserved; superseded by v7).
- **[`panels/v8_redacted/`](panels/v8_redacted/)** — Public redacted v8 pages: `<pid>/page_clean.png` (redacted 2D page) and `<pid>/page_compare.png` (FBI-side compare, with FBI-panel originals fully boxed where required).
- **[`epstein-unshred-dossier-v8.1.pdf`](epstein-unshred-dossier-v8.1.pdf)** — Complete 9-page forensic dossier (English). (The legacy `epstein-unshred-dossier-v3.pdf` is kept on disk for old external links.)
- **[`epstein-unshred-dossier-ru.pdf`](epstein-unshred-dossier-ru.pdf)** — Complete 9-page Russian edition.
- **[`orqanix-epstein-unshred-carousel.pdf`](orqanix-epstein-unshred-carousel.pdf)** — 6-slide LinkedIn Document Carousel.
- **[`assets/orqanix-epstein-unshred-infographic.png`](assets/orqanix-epstein-unshred-infographic.png)** — 2160×2700 editorial scorecard.

### Historical v3/v4 Greedy-Attachment Archive (Preserved for Reproducibility Only)
> **Legacy Notice:** The directories `panels/top10/`, `panels/gallery_top16/`, `panels/v4_split/`, and files `data/*v3*` (`data/transcripts_v3.json`, `data/tier1_panels_v3.json`, `data/gallery_top16.json`, `data/ocr_orientation_report.json`, `data/stage3_triage_summary.json`, `data/stage4_split_report.json`, `data/phase3_questions.json`) are preserved **strictly as historical v3/v4 greedy-attachment records** so independent researchers can reproduce and inspect the failure modes documented in our erratum. Do **not** cite the retired-v3 `94.77%` (`9,453 / 9,975`) as verified neighbor accuracy.

---

## Corpus Coverage: Done & Validated vs. Remaining (Project v9 Roadmap)

Release v8.1 certifies **`323` / `9,975` strips** (**`3.24%`** of the corpus, cold-audited & DOJ/PII-redacted; **`320`** net-new strips orthogonal to v7/v7.5).

**Done & Validated in Release v8.1 (`323` strips):**
- **`6` Tier 1 reconstructed pages (`281` strips):** `fbi_p06_c00` (`104`), `fbi_p16_c00` (`55`), `fbi_p17_c00` (`41`), `fbi_p33_c00` (`29` — with the `AA 1943` back-side discovery), `fbi_p12_c00` (`27`), and newly promoted `fbi_p76_c00` (`25` — Amazon order slips).
- **`3` Tier 2 partial panels (`35` strips):** `fbi_p22_c00` (`20` clean ledger strips — mixed tray; Windows-driver strips rejected), `fbi_p64_c00` (`11` strips at `+7°` deskew), `fbi_p54_c00` (`4` strips).
- **`4` Tier 3 verified micro-fragments (`7` strips)** retained in `data/` + manifest only (`4` dead unassembled sorting trays excluded; `5` cold-audit vetoes applied).
- **`42` Phase-5 solid-black DOJ/PII redaction boxes** across `9` audited public panels — `0` PII leaks verified visually and programmatically across HTML, JSON, and all PDFs.

**Remaining Work — Project v9 (Held Off / Upcoming Scope):**
- **Full-corpus assembly (`~9,652` remaining non-anchored strips, `96.76%` of corpus):** expanding beyond FBI reference-photo anchors to assemble unanchored strip clusters across the full `9,975`-strip `EFTA00259587` dataset.
- **Untangling mixed sorting trays:** separating interleaved documents in `fbi_p21_c00` and the Windows Printer Test Page driver half of `fbi_p22_c00` (kept quarantined in v8.1 so hygiene is preserved).
- **Expanding Tier 2 / Tier 3 panels:** filling remaining gaps on `fbi_p64_c00` (`11` strips), `fbi_p54_c00` (`4` strips), and the `4` Tier 3 micro-fragments (`7` strips).

---

## Primary Sources & Attribution

- **Source Scans:** U.S. Department of Justice public release `EFTA00259587.pdf` (FBI Evidence `1B104` / Lab `Item 25`, 109 pages, 60 plastic boards).
- **Benchmark Reference:** Thijs Simonian, *“Unshredding the Epstein Files”*, [thijs.net/posts/epstein-files-unshredded](https://thijs.net/posts/epstein-files-unshredded) (published December 16, 2026).
- **Reconstruction Engine:** [Orqanix](https://orqanix.com) (AxWise GmbH) — `stage2_solver_v6.rs` + `extend_v7.rs` + `match_v75.rs` + v8 FBI-anchored 2D page reconstruction + System 1 (`gemini-decision-2`, `0`-output-token classifier) + System 2 (`gemini-4-hydrogen` visual reasoning swarm + adversarial lexical-readability audit) + Phase 3 cold cross-audit (`gemini-4-hydrogen-cold-isolated`).