# Orqanix v15 · EFTA00259587 static showcase archive

Local run:

```bash
python3 -m http.server 8080
# then open http://127.0.0.1:8080/
```

## At a glance (v15, 2026-12-20)

- 282 duplex sheets of the EFTA00259587 corpus · 0 duplicates.
- 308 horizontal strips across 5 sheets (H2=33, H3=38).
- 440/440 unique v15 strips · 0 duplicates · 0 overlaps.
- DOJ mirror audit (2026-12-20): no native 300-DPI scan of
  EFTA00259587.pdf exists on justice.gov or on any of the 4 checked public mirrors;
  everywhere it is a 96-DPI PDF (~75–78 MB); "300 DPI" in _scandata.xml is 300-ppi rasterization.
- Epson #356 300-ppi rasterization control test: honest negative result:
  PSNR 27.66 dB, tooth noise ×3.5, LR gap 0.115→0.086, +0 OCR tokens.

Fully self-contained package: all assets are plain files, no symlinks.
