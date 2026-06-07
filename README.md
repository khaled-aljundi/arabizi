# Arabizi Converter — Latin to Arabic Transliterator

A modern, single-page React application that performs real-time Arabizi-to-Arabic transliteration entirely in the browser. No backend needed — all processing happens client-side.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.0-3178C6.svg)
![Vite](https://img.shields.io/badge/vite-5-646CFF.svg)

## Features

- **Real-time transliteration** — Type Arabizi on the left, see Arabic on the right instantly
- **Markdown support** — Use `**bold**`, `*italic*`, `# headings`, lists, code blocks, tables, and more; formatting is preserved and rendered in Arabic
- **Longest-match engine** — Correctly handles multi-character sequences like `kh`, `sh`, `gh`, `th`, `dh`, `6'`, `9'`, `3'` before falling back to single letters
- **Dark/Light mode** — Toggle between themes with system preference detection and localStorage persistence
- **Violet gradient design** — Modern, elegant UI with violet color palette
- **Reference Guide** — Built-in cheat sheet, common phrases, and complete mapping table

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Build Tool | Vite 5 |
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS v4 |
| Markdown | `react-markdown` + `remark-gfm` |
| Icons | `lucide-react` |

## Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+ (for Vite 6+ compatibility)
- If using Node.js 22.0, use Vite 5 (already configured)

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npx vite --host
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
npx vite build
```

Static files are output to the `dist/` directory.

### Preview Production Build

```bash
npx vite preview --host
```

## Project Structure

```
src/
├── App.tsx                 # Main component with editor + guide
├── main.tsx                # Entry point
├── index.css               # Tailwind imports + markdown styles
├── lib/
│   ├── transliterator.ts   # Core longest-match engine
│   └── mappings.ts         # All Arabizi→Arabic mappings + data
└── hooks/
    └── useTheme.ts         # Dark/light mode with persistence
```

## Core Mappings

### Number-based "Arithmographemes"

| Arabizi | Arabic | Letter |
|---------|--------|--------|
| 2 | ء | Hamza |
| 3 | ع | Ayn |
| 5 | خ | Kha |
| 6 | ط | emphatic Ta |
| 7 | ح | Ha |
| 8 | غ | Ghayn |
| 9 | ص | emphatic Sad |

### Common Digraphs

| Arabizi | Arabic | Letter |
|---------|--------|--------|
| sh | ش | Sheen |
| kh | خ | Kha |
| gh | غ | Ghayn |
| th | ث | Tha |
| dh | ذ | Thal |

## Sample Conversions

| Arabizi Input | Arabic Output |
|---------------|---------------|
| `mar7aba` | مرحبا |
| `keef 7alak` | كيف حالك |
| `ana b7ebbak` | أنا بحبك |
| `3andi so2al` | عندي سؤال |
| `**7abibi**` | **حبيبي** (bold) |
| `# yalla nroo7` | # يلا نروح (heading) |

## Notes

- All processing is done client-side; no data is sent to any server
- The transliteration engine preserves punctuation, spaces, and markdown syntax
- For dialect variations (e.g., Gulf `8alb` vs Levantine `2alb` for قلب), the mapping uses the most common form

## License

MIT