# HELIXA — 3D Precision Genomics

Website company profile bioteknologi (genomics) dengan animasi 3D untai DNA ganda yang berputar halus.
Dibangun dengan **React + TypeScript + Tailwind CSS + Three.js** (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`).

## ✨ Fitur
- 12 section: Navbar, Hero, About, Stats, Platform, Solutions, 3D Showcase, Process, Applications, Partners, CTA, Footer.
- **Untai DNA ganda (double helix) 3D** dari primitif Three.js: bola untai bercahaya + rung pasangan basa.
- **Putaran konstan yang lambat** + parallax kursor + pembesaran saat scroll — semuanya dihaluskan dengan `THREE.MathUtils.damp` (tanpa gerakan menyentak).
- **Environment kustom** (Lightformer) untuk pantulan lembut tanpa file HDR eksternal.
- **Bloom** membuat untai DNA bercahaya (efek memukau).
- Reveal antar-section dengan **framer-motion** (easing cubic-bezier halus).
- Estetika: deep teal-black + aksen emerald/teal/cyan, font Sora.

## 🚀 Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang muncul (biasanya http://localhost:5173).

## 🏗️ Build Produksi

```bash
npm run build
npm run preview
```

## 📁 Struktur

```
src/
├── components/
│   ├── Navbar  Hero  About  Stats  Platform  Solutions
│   ├── Showcase  Process  Applications  Partners  CTA  Footer
│   └── three/
│       ├── Scene.tsx    # Canvas, Environment, Bloom
│       └── Helix.tsx    # untai DNA 3D + putaran halus
├── hooks/   useMouse.ts, useScrollProgress.ts
├── lib/     motion.ts (preset framer-motion halus)
├── data/    content.ts (konten section)
└── App.tsx  main.tsx  index.css
```

## 🧠 Logika Interaksi 3D (semua halus)
- **Putaran helix**: kecepatan sudut konstan yang lambat di sumbu Y — mulus tanpa hentakan.
- **Kursor**: `useMouse` memberi tilt parallax lembut yang memudar saat scroll.
- **Scroll**: `useScrollProgress` (0→1) membesarkan helix perlahan menuju Showcase, dihaluskan dengan `THREE.MathUtils.damp` (independen frame rate).
- Helix dibangun dari 22 "rung group": tiap grup berisi dua bola untai (±radius) dan satu silinder pasangan basa, lalu diputar bertahap untuk membentuk spiral ganda.
