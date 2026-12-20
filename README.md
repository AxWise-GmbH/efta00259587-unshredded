# How a 10,000-Scrap Shredder Experiment Became a 220x AI Efficiency Business Case

Public forensic benchmark, interactive 282-sheet blind reconstruction showcase, executive whitepapers (EN/RU), and frozen SHA-256 verification bundles for DOJ archive `EFTA00259587.pdf` (9,975 two-sided shredded paper strips at 96 DPI).

## Live Web Links & Downloads

- **Live Benchmark Hub (GitHub Pages):** https://axwise-gmbh.github.io/efta00259587-unshredded/
- **Interactive 282-Sheet Showcase (v15, Front/Back flip + OCR search):** https://axwise-gmbh.github.io/efta00259587-unshredded/v15/
- **8-Page Executive Whitepaper (EN PDF):** https://axwise-gmbh.github.io/efta00259587-unshredded/orqanix-220x-ai-efficiency-whitepaper-en.pdf
- **6-Slide LinkedIn Carousel (PDF):** https://axwise-gmbh.github.io/efta00259587-unshredded/orqanix-220x-ai-efficiency-carousel-en.pdf
- **8-Page Executive Whitepaper (RU PDF):** https://axwise-gmbh.github.io/efta00259587-unshredded/orqanix-system1-system2-unshred-whitepaper-ru.pdf
- **GitHub Release v16 (Frozen `.tar.gz` Bundles + SHA-256):** https://github.com/AxWise-GmbH/efta00259587-unshredded/releases/tag/v16
- **Archived v8.1 Viewer:** https://axwise-gmbh.github.io/efta00259587-unshredded/v8.1.html

## Key Measured Results

| Milestone | Scope & Proof |
| --- | --- |
| **Orqanix Blind Corpus (v15)** | **5,742 unique strips** placed across **282 dual-sided sheets**, **0 duplicates**, **0 overlaps**; 5 clean readable horizontal documents (308 strips, 89.9% duplex back match) including Windows Printer Test Page (front + handwritten back), Staff Roster with redactions, and Petty Cash Log. |
| **Full 98-Panel FBI Anchor Map (v16)** | Matched `EFTA00276784.pdf` across all 98 partial FBI assemblies: **91/98 strict** (1,129 unique anchors, 226/282 sheets) and **96/98 extended** (2,932 unique anchors, 272/282 sheets). |
| **Isolated Single-Page VLM Verification Pilot (v17, $0.92)** | One-page Epson #356 test only: 30 calls total (`v17.1` $0.37 + `v17.2` $0.55 = $0.9186, rounded $0.92). In `v17.2`, reasoning consumed **93.3% of output tokens ($0.3836 R2)** while a single **$0.0136 visual verification call (R3, 27x cheaper)** caught **6/6 bad merges (`KEEP=0, SPLIT=6`)**. |
| **Synthetic-to-Real Forensics** | Audited 5 public mirrors (no 300-DPI master exists; 3x artificial upscaling amplified noise 3.5x with zero recovered words). A neural edge-matcher trained on synthetic cuts matched only 3/79 real left-right seams and 0/34 top-bottom seams (3.7x blurrier, 43% vertical shifts outside training window, coin-flip 0.44 to 0.53 ZNCC AUC). |

## Enterprise Unit Economics (Per 10,000 Documents, Retail API Rates)

| Architecture | Workload Split | 10,000 Docs | Per Doc | Cost Reduction |
| --- | --- | ---: | ---: | ---: |
| Multi-step Frontier Agent (`GPT-6.3 Astra`) | 3 to 5 reasoning loops per doc | $2,160 to $3,600+ | $0.22 to $0.36+ | 1x baseline |
| Single-Pass Frontier LLM (`GPT-6.3 Astra`) | 100% routed to heavy reasoning | $720.00 | $0.0720 | 3 to 5x |
| Batch VLM Without System 1 (`v17.2`) | 100% through 4-round `gemini-helium` | ~$90.65 | $0.0091 | 24 to 40x |
| **Orqanix Cascade (Standard)** | CV ($0) + 100% `gemini-decision-2` ($1.95) + 15% `gemini-helium` + 3% `gemini-4-neon` | **$32.08** | **$0.0032** | **22x / 67 to 112x** |
| **Orqanix Cascade (Mass)** | CV ($0) + 100% `gemini-decision-2` ($1.95) + 15% `qwen4` + 3% `gemini-4-neon` | **$16.29** | **$0.0016** | **44x / 133 to 221x** |

At **1,000,000 documents per year**, Orqanix Mass costs **$1,629/year** vs **$216,000 to $360,000/year** for multi-step frontier agents, saving **$214,000 to $358,000 annually**.

## Spend Transparency (R&D vs Production)

All figures at published retail API rates. The 4-day project (v1 to v17) cost about **$573** in total; the $0.92 figure is the isolated single-page VLM verification pilot only, not the whole project.

- **~$573 full 4-day R&D + publishing ($572.65):** $496.69 iterative agentic R&D across 17 versions + $55.12 direct dataset AI inference + $20.84 whitepapers, carousel & publishing; plus ~$0.88 Spot GPU for SeamNet training.
- **$55.12 direct AI inference across all dataset runs:** 4,914 direct calls = $39.19 VLM corpus & pilot scripts + $8.92 vision zoom + $6.64 `gemini-decision-2` across 22,008 dual-sided seam crops + $0.37 Qwen4 vision benches.
- **$0.92 isolated single-page VLM verification pilot:** Epson #356, 30 calls (`v17.1` $0.37 + `v17.2` $0.55); R2 reasoning $0.3836 vs R3 visual check $0.0136 (27x cheaper), 6/6 bad merges caught.
- **$16.29 to $32.08 per 10,000 docs steady-state production** (once the cascade is built) vs $2,160 to $3,600+ for multi-step frontier agent loops, up to 221x lower inference cost.

## Frozen SHA-256 Artifact Registry

| Artifact | Size | SHA-256 |
| --- | ---: | --- |
| `orqanix-v15-showcase-static.tar.gz` | 139 MiB (900 files) | `256a36ece637c607858481c76a3eafa4456eb5bf024f594a723fef1df6d8f646` |
| `orqanix-v16-postmortem-fbi98-bundle.tar.gz` | 5.64 MiB (18 files) | `51124139ce7725972b535b1a0119614fa0a8c979ba97e5e584d2d9b0fa6886b7` |
| `orqanix-220x-ai-efficiency-whitepaper-en.pdf` | 2.3 MiB (8 pages) | `2e38ce19e2d40d7006d522b96dc502058b157c49ba8e01a18401ccd524b1c755` |
| `orqanix-220x-ai-efficiency-carousel-en.pdf` | 1.5 MiB (6 slides) | `85e49b6d1cc57bc9b6d40bad1185d989fb416f3f2e1db76759b5ceb59d8f7d3f` |
| `orqanix-system1-system2-unshred-whitepaper-ru.pdf` | 2.4 MiB (8 pages) | `fe5ce3479c5a65e84b06a731eaa33a6d8cf10c85e91f3fdcad3dfb498b293db4` |
