# Notes App

A modern, feature-rich notes application built with React, TypeScript, and Supabase.

## Features

- 📝 Create, edit, and delete notes
- 🎨 Rich text formatting support
- 🖌️ Built-in drawing canvas
- 🔍 Search functionality
- 📁 Organize notes with tags
- 🔒 User authentication
- ☁️ Cloud sync with Supabase

## Tech Stack

- ⚡ Vite - Fast frontend tooling
- ⚛️ React - Frontend library
- 🔷 TypeScript - Type safety
- 🎨 Tailwind CSS - Styling
- 🛠️ shadcn/ui - UI components
- 🔥 Supabase - Backend & authentication
- 📦 npm - Package management

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm (v8 or later)
- Supabase account (for backend services)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Vasantjv-2005/Notes-App.git
   cd Notes-App
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/          # Page components
├── lib/            # Utility functions and configs
├── types/          # TypeScript type definitions
└── App.tsx         # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


---

Built with ❤️ by [Vasant Jevengekar ]
