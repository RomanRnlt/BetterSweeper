<div align="center">
  <h1>BetterSweeper</h1>
  <h3>A Modern Minesweeper — Built with React & TypeScript</h3>
  <p>
    <img src="https://img.shields.io/badge/react-19-blue" alt="React">
    <img src="https://img.shields.io/badge/typescript-5.9-blue" alt="TypeScript">
    <img src="https://img.shields.io/badge/vite-7-purple" alt="Vite">
    <img src="https://img.shields.io/badge/tailwind-3-cyan" alt="Tailwind">
    <img src="https://img.shields.io/badge/license-MIT-green" alt="License">
  </p>
</div>

**BetterSweeper** is a polished, browser-based Minesweeper built from scratch. Classic gameplay with modern mechanics: chord clicking, guaranteed safe first click, custom board sizes, and a dark-mode-first UI.

## Key Features

- **Safe First Click** — Mines are placed *after* the first click. Your opening move can never lose.
- **Chord Clicking** — Click a revealed number when enough flags surround it to mass-reveal safe neighbors. Wrong flags? Instant game over.
- **Custom Boards** — Width up to 50, height up to 30, mines up to 80% of the board. Or pick a classic preset.
- **Spreadsheet Coordinates** — Columns labeled A–AX, rows numbered 1–30. Easy to reference specific cells.
- **Dark Mode First** — Deep navy theme with smooth press animations and scalable vector icons.
- **Locked Mid-Game Settings** — Can't accidentally reset by changing difficulty while playing.

## Difficulty Presets

| Preset | Grid | Mines |
|---|---|---|
| Beginner | 9 x 9 | 10 |
| Intermediate | 16 x 16 | 40 |
| Expert | 30 x 16 | 99 |
| Custom | 5–50 x 5–30 | 1–80% |

## Quick Start

> **Prerequisites**: Node 18+

```bash
git clone https://github.com/RomanRnlt/BetterSweeper.git
cd BetterSweeper
npm install
npm run dev
```

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Tech Stack

| Component | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Build | Vite 7 |
| Styling | Tailwind CSS 3 |
| Components | Radix UI (Dialog) + shadcn-style primitives |
| Icons | Lucide React |

## Project Structure

```
src/
├── components/
│   ├── Cell.tsx             # Single cell — color-coded numbers, flag/skull icons
│   ├── GameBoard.tsx        # CSS grid with coordinate labels
│   ├── GameHeader.tsx       # Mine counter, timer, reset button
│   ├── GameSettings.tsx     # Preset buttons + custom inputs
│   ├── GameOverDialog.tsx   # Win/loss modal via Radix Dialog
│   └── ui/                  # Reusable shadcn-style primitives
├── hooks/
│   └── useGame.ts           # Central game state hook
├── lib/
│   ├── gameLogic.ts         # Pure logic: flood-fill, chord click, mine placement
│   └── utils.ts             # Helpers (cn, column label generator)
└── types/
    ├── game.ts              # Cell, GameState, GameStatus
    └── settings.ts          # Presets + custom config
```

## How It Works

1. **Board Creation** — Empty grid is created. No mines yet.
2. **First Click** — Mines are randomly placed, excluding the clicked cell. Timer starts.
3. **Flood Fill** — Clicking an empty cell (0 adjacent mines) cascades to reveal all connected empty cells and their numbered borders.
4. **Chord Click** — Clicking a revealed number with the correct flag count around it reveals all non-flagged neighbors at once.
5. **Win** — All non-mine cells revealed. Flags are optional.
6. **Loss** — Hit a mine. All mines are exposed.

## License

MIT
