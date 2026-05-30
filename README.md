# N7 Banking — Frontend Assignment

This is a modern, highly-interactive frontend application built for the **N7 / CB7 Banking** platform. It serves as a showcase landing page demonstrating "The New Foundation of Modern Banking," featuring a premium design, smooth animations, and a responsive layout.

## Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Features

- **Pixel-Perfect UI**: High-fidelity implementation of a premium fintech design, including glassmorphism, gradient text, dynamic glows, and intricate SVG watermarks.
- **Rich Animations**: Smooth scroll-triggered reveal animations across all sections using Framer Motion. Includes an interactive Case Studies carousel and an infinite Marquee ticker.
- **Fully Responsive**: Carefully tuned layouts ensuring perfect rendering on Desktop (1440px), Tablet, and Mobile breakpoints.
- **Component Architecture**: Modular, maintainable codebase structured into discrete feature components (Hero, Solutions, CoreBanking, CaseStudies, etc.) with centralized, reusable shared UI components (e.g., `LaptopMockup`, `LearnMoreLink`, `FeatureChecklist`).
- **Strict Typing**: 100% typed data models and component props.

## Project Structure

```text
src/
├── app/                  # Next.js App Router (page.tsx, layout.tsx, globals.css)
├── components/           # Shared, reusable UI components
├── constants/            # Centralized typed data constants (mock.constants.ts)
├── layout/               # Global layout components (Navbar, Footer)
├── modules/              # Feature-specific modules
│   └── home/             # Landing page sections (Hero, Solutions, CTA, etc.)
└── types/                # TypeScript interfaces
```

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

To create an optimized production build:

```bash
npm run build
```

You can then test the production build locally:

```bash
npm run start
```
