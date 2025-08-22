# File tree
# Copy these files into a new repo and deploy on Vercel

/kodex
├─ package.json
├─ next.config.js
├─ postcss.config.js
├─ tailwind.config.ts
├─ tsconfig.json
├─ .gitignore
├─ public
│  ├─ favicon.svg
│  └─ og-image.png (optional placeholder)
├─ app
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
└─ components
   ├─ Header.tsx
   ├─ ThemeToggle.tsx
   ├─ Card.tsx
   ├─ Epigraph.tsx
   └─ Statement.tsx


// package.json
{
  "name": "kodex",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/react": "18.3.3",
    "@types/react-dom": "18.3.0",
    "autoprefixer": "10.4.20",
    "postcss": "8.4.41",
    "tailwindcss": "3.4.10",
    "typescript": "5.5.4"
  }
}


// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: [
      "react",
      "react-dom"
    ]
  }
};
module.exports = nextConfig;


// postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};


// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0b0b0c",
          soft: "#111113",
        },
        text: {
          DEFAULT: "#e6e7e9",
          muted: "#b5b7bc",
        },
        card: "#0e0e10",
        border: "#222226",
        accent: "#c7ff6b",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
      },
    },
  },
  darkMode: ["class"],
  plugins: [],
} satisfies Config;


// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2021",
    "lib": ["dom", "dom.iterable", "es2021"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}


// .gitignore
node_modules
.next
out
.env*


// public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="12" fill="#0b0b0c"/>
  <path d="M18 42V22h6.5l7 10 7-10H45v20h-5V30l-8.5 12L23 30v12h-5z" fill="#c7ff6b"/>
</svg>


// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0b0b0c;
  --bg-soft: #111113;
  --text: #e6e7e9;
  --muted: #b5b7bc;
  --accent: #c7ff6b;
  --card: #0e0e10;
  --border: #222226;
}

html { scroll-behavior: smooth; }
body {
  background:
    radial-gradient(1200px 400px at 70% -10%, rgba(255,255,255,0.05), transparent 50%),
    radial-gradient(600px 300px at 20% 0%, rgba(199,255,107,0.06), transparent 40%),
    var(--bg);
  color: var(--text);
}

/***** Typography *****/
.h1 { @apply text-[clamp(38px,7vw,74px)] leading-tight tracking-tight font-semibold; }
.h2 { @apply text-[clamp(22px,3.6vw,28px)] font-medium; }
.lead { @apply text-[clamp(16px,2.6vw,22px)] text-text-muted max-w-prose; }
.p { @apply text-[clamp(16px,2.5vw,18px)] leading-relaxed; }
.muted { @apply text-sm text-text-muted; }

/***** Cards *****/
.card { @apply bg-card/95 border border-border rounded-2xl p-7 shadow-soft; }

/***** Utilities *****/
.container { @apply max-w-3xl mx-auto px-6; }
.btn { @apply inline-flex items-center gap-2 rounded-xl border border-border bg-[var(--bg-soft)] px-4 py-2 text-sm hover:-translate-y-[1px] transition; }

/***** Reveal *****/
.reveal { opacity: 0; transform: translateY(8px); transition: opacity .6s ease, transform .6s ease; }
.reveal.in { opacity: 1; transform: none; }


// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KODAX · Kodex",
  description: "Digital détournement of archival manuscripts exploring the endurance of ruin.",
  openGraph: {
    title: "KODAX · Kodex",
    description: "Digital détournement of archival manuscripts exploring the endurance of ruin.",
    type: "website"
  },
  metadataBase: new URL("https://kodex.example"), // replace on deploy
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
      </body>
    </html>
  );
}


// app/page.tsx
import Header from "@/components/Header";
import Epigraph from "@/components/Epigraph";
import Statement from "@/components/Statement";

export default function Page() {
  return (
    <main className="container">
      <Header />

      <section className="mt-16 reveal in">
        <p className="muted">Kodex</p>
        <h1 className="h1 mt-2">Digital détournement of archival manuscripts<br/>exploring the endurance of ruin.</h1>
        <p className="lead mt-3">Fragments recast. Histories revealed. A space where transformation is possible.</p>
      </section>

      <section className="mt-8 card reveal">
        <h2 className="h2">Epigraph</h2>
        <Epigraph />
      </section>

      <section id="statement" className="mt-4 reveal">
        <Statement />
      </section>

      <footer className="mt-12 mb-24 text-center muted">
        © {new Date().getFullYear()} Kodax · Kodex
      </footer>
    </main>
  );
}


// components/Header.tsx
"use client";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header(){
  return (
    <header className="sticky top-0 z-10 border-b border-border/80 backdrop-blur bg-[rgba(11,11,12,0.86)]">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-baseline gap-2" aria-label="Site brand">
          <span className="font-bold tracking-[0.14em] text-sm">KODAX</span>
          <span className="opacity-60">·</span>
          <span className="text-sm opacity-85">Kodex</span>
        </div>
        <nav className="hidden sm:block text-sm">
          <a className="opacity-80 hover:opacity-100" href="#statement">Artist Statement</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}


// components/ThemeToggle.tsx
"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle(){
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if(!mounted) return null;

  return (
    <button
      aria-label="Toggle theme"
      className="btn"
      onClick={() => {
        const html = document.documentElement;
        html.classList.toggle("dark");
      }}
    >
      Toggle theme
    </button>
  );
}


// components/Card.tsx
import { PropsWithChildren } from "react";
export default function Card({ children }: PropsWithChildren){
  return <div className="card reveal">{children}</div>;
}


// components/Epigraph.tsx
export default function Epigraph(){
  return (
    <blockquote className="not-italic">
      <p className="font-serif text-[clamp(18px,2.8vw,26px)] italic">“Love is anterior to Life —”</p>
      <footer className="mt-2 text-sm text-text-muted">— Emily Dickinson <span className="opacity-60">·</span> <span>Anterior Love</span></footer>
    </blockquote>
  );
}


// components/Statement.tsx
"use client";

export default function Statement(){
  const text = `Artist Statement\n\nMy process begins with a digital manuscript sourced from a special collections archive. I select images that speak to me and rework them digitally—altering color, lines, and form to bridge past and present. At the same time, I consider how digital language is fracturing our understanding of both language itself and our connection to one another. Through this paradox, my work reveals fragile histories and creates a space where transformation is possible.\n\nWithin my exploration, the image of Mother Mary emerges, carrying centuries of prayers and unanswered questions. She has been a persistent presence in my work and vision, a figure I carry with quiet adoration and encounter often in dreams. I trace Mary’s image through shifting light and shadow, recasting meaning with a deliberate détournement that holds the balance of presence and absence, belief and doubt, leading me to the threshold she embodies—silence, annunciation, the weight of what exceeds.\n\nAt its heart, this work is about the maternal—the enduring force that holds space for absence and presence, memory and forgetting, loss and care. It moves beyond idealization to embrace the complex, often unresolved nature of nurturing amid uncertainty.\n\nHer love unfolds – existing prior to memory and lasting beyond absence.`;

  const copy = async () => {
    try{ await navigator.clipboard.writeText(text); alert("Statement copied."); }
    catch{ alert("Copy failed."); }
  };

  const download = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'artist-statement.txt';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="h2">Artist Statement</h2>
      <div className="space-y-3">
        <p className="p">My process begins with a digital manuscript sourced from a special collections archive. I select images that speak to me and rework them digitally—altering color, lines, and form to bridge past and present. At the same time, I consider how digital language is fracturing our understanding of both language itself and our connection to one another. Through this paradox, my work reveals fragile histories and creates a space where transformation is possible.</p>
        <p className="p">Within my exploration, the image of Mother Mary emerges, carrying centuries of prayers and unanswered questions. She has been a persistent presence in my work and vision, a figure I carry with quiet adoration and encounter often in dreams. I trace Mary’s image through shifting light and shadow, recasting meaning with a deliberate détournement that holds the balance of presence and absence, belief and doubt, leading me to the threshold she embodies—silence, annunciation, the weight of what exceeds.</p>
        <p className="p">At its heart, this work is about the maternal—the enduring force that holds space for absence and presence, memory and forgetting, loss and care. It moves beyond idealization to embrace the complex, often unresolved nature of nurturing amid uncertainty.</p>
        <p className="p">Her love unfolds – existing prior to memory and lasting beyond absence.</p>
      </div>
      <div className="mt-4 flex gap-2 flex-wrap">
        <button className="btn" onClick={copy}>Copy statement</button>
        <button className="btn" onClick={download}>Download as .txt</button>
      </div>
    </div>
  );
}
