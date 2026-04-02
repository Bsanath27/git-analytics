# Git Analytics Dashboard

A modern, dark-themed dashboard for visualizing and analyzing Git repository data.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui
- **Theme**: Dark mode (default) with system preference support

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/                  # Next.js App Router pages
│   ├── layout.tsx       # Root layout with theme provider
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles with Tailwind
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   └── theme-provider.tsx
├── lib/                # Utility functions
│   └── utils.ts        # CN utility for class merging
└── public/             # Static assets
```

## Features

- ✨ Modern, responsive design with dark mode
- 🎨 Tailwind CSS 4 for styling
- 🎭 Framer Motion for smooth animations
- 🧩 shadcn/ui component library
- 📱 Mobile-first responsive design
- ⚡ Next.js 15 with Turbopack for fast development

## Development

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC
