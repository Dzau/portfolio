import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { SelectedWork } from "@/components/SelectedWork";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <BentoGrid />
        <SelectedWork />
        <About />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
