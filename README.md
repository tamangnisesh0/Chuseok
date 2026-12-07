# CHUSEOK — Korea's Harvest Festival

**A Celebration of Family, Tradition and Gratitude.**

An editorial-style Korean cultural documentary website created as an educational final project by **Tamang Nisesh** (Student ID: `2530129`).

## Architecture (Three-Layer Documentary Experience)

1. **Experience** — Full-screen cinematic hero and a featured 16:9 HTML5 documentary cinema stage (`THE STORY OF CHUSEOK`) with chapter navigation.
2. **Explore** — Historical origins (*Hangawi*, Silla kingdom, *Samguk Sagi* weaving contest), *Gwiseong* homecoming migration, ancestral traditions (*Charye*, *Seongmyo*, family gatherings), *Songpyeon* craft, Typical Chuseok Foods (*Songpyeon*, *Jeon*, *Hangwa*, *Namul*), *Hanbok* structure, and Regional Traditions & Folk Games (*Ganggangsullae*, *Jegichagi*, *Pungmulnori*, *Talchum*).
3. **Understand** — Traditional vs. Modern Chuseok evolution, contemporary gift-giving culture, closing reflection, and academic references.

## Replacing the Documentary Video

Your documentary video is configured cleanly in a single location:

- **File path:** `public/videos/chuseok-documentary.mp4`
- **Poster image:** `public/images/documentary-poster.jpg`
- **Configuration constant:** `DOCUMENTARY_CONFIG` in `src/data/chuseokData.js`

To swap the video later without touching any component code, simply replace `public/videos/chuseok-documentary.mp4` with your updated MP4 file (the player automatically detects and displays the new runtime).

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
