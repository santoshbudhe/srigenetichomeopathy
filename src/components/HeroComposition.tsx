import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { Strip } from "./Strip";

export function HeroComposition() {
  return (
    <div className="hero-composition">
      <Header />
      <HeroSection />
      <Strip />
    </div>
  );
}
