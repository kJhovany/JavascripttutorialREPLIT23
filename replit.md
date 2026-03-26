# JavaScript Tutorial Page

A web-based educational platform for learning JavaScript fundamentals, built as a React + Vite SPA.

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4, Radix UI, MUI (Material UI)
- **Animations**: Framer Motion
- **Icons**: Lucide React, MUI Icons
- **Other**: Recharts, React Hook Form, Embla Carousel, Sonner

## Project Structure

```
/
├── src/
│   ├── main.tsx          # App entry point
│   ├── app/
│   │   ├── App.tsx       # Main layout and content
│   │   └── components/   # Reusable UI components
│   │       ├── ui/       # Radix-based primitives
│   │       ├── figma/    # Figma-derived components
│   │       ├── Sidebar.tsx
│   │       └── ContentSection.tsx
│   └── styles/           # Global styles and Tailwind config
├── index.html
├── vite.config.ts
└── package.json
```

## Development

```bash
npm install
npm run dev   # Starts dev server on port 5000
```

## Deployment

Configured as a static site:
- Build: `npm run build`
- Output directory: `dist`

## Configuration Notes

- Vite dev server runs on `0.0.0.0:5000` with `allowedHosts: true` for Replit proxy compatibility
- Path alias `@` maps to `src/`
