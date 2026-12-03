# Poultry Farm Management System - Frontend

A React + Vite frontend for the Poultry Farm Management System.

## Tech Stack

- **React 18** — UI library
- **Vite** — Build tool & dev server
- **Tailwind CSS** — Utility-first CSS framework
- **PostCSS** — CSS processing
- **Autoprefixer** — CSS vendor prefixing
- **ESLint** — Linting

## Project Structure

```
poultry-farm-frontend/
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint flat config
├── package.json            # Dependencies & scripts
├── .gitignore              # Git ignore rules
├── README.md               # This file
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Root component
    ├── App.css             # App styles
    └── index.css           # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Navigate to the frontend directory
cd poultry-farm-frontend

# Install dependencies
npm install
```

### Development

Start the Vite dev server with hot module replacement (HMR):

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Output is generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check for code issues:

```bash
npm run lint
```

## Tailwind CSS Configuration

Tailwind CSS is configured with PostCSS and Autoprefixer. Configuration files:

| File | Purpose |
|------|---------|
| `tailwind.config.js` | Tailwind CSS configuration (content paths, theme, plugins) |
| `postcss.config.js` | PostCSS plugins (Tailwind CSS + Autoprefixer) |
| `src/index.css` | Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`) |

### Content Paths

The `tailwind.config.js` content array scans these files for class names:

```js
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],
```

### Usage

Use Tailwind utility classes directly in your JSX:

```jsx
<div className="flex items-center justify-center p-4 bg-blue-500 text-white rounded">
  Hello, Tailwind!
</div>
```

### Extending the Theme

Edit `tailwind.config.js` to add custom colors, fonts, spacing, etc.:

```js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#4f46e5",
      },
    },
  },
  plugins: [],
}
```

## Vite Configuration (`vite.config.js`)

Key settings:

| Option | Value | Description |
|--------|-------|-------------|
| `plugins` | `@vitejs/plugin-react` | React plugin for Vite |
| `server.port` | `5173` | Dev server port |
| `server.proxy['/api']` | `http://localhost:8080` | Proxy API requests to backend |
| `build.outDir` | `dist` | Build output directory |
| `build.sourcemap` | `true` | Generate source maps |
| `build.minify` | `esbuild` | Minification tool |

To change the API proxy target, edit the `server.proxy` section in `vite.config.js`.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

## License

MIT