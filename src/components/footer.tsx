'use client';
import Link from "next/link";
import { Logo } from "./ui/logo";

export function Footer() {
  return (
    <footer className="bg-card/80 backdrop-blur-sm border-t mt-auto pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm space-y-6">
        <Logo className="h-20 w-20 mx-auto opacity-70" />
        <p>
            Tafseel-al-Quran is an educational tool. For official religious rulings, please consult a qualified scholar.
        </p>
        <p>
          <Link href="/about" className="underline hover:text-primary">
            About & Disclaimer
          </Link>
        </p>
      </div>
    </footer>
  );
}
