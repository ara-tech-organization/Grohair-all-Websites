# Treatments Images

Drop treatment images into this folder. Filenames are matched to treatment slugs.

Supported file extensions: `.jpg`, `.jpeg`, `.png`, `.webp`.

Examples (filenames without extension):
- `hair-prp`
- `gfc-hair-treatment`
- `hydrafacial`
- `chemical-peel`
- `lip-micropigmentation`
- `glutathione-iv`
- `regen-pro-9`
- `laser-hair-reduction`
- `acne-scar-treatment`
- `anti-aging-therapy`

The Services page automatically picks up any image whose filename matches a slug
defined in `src/data/treatments.js`. When a local image is missing, a curated
fallback image is used so the UI always renders.
