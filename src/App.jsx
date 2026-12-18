import { BackgroundMandala } from "./components/BackgroundMandala";
import { CelebrationsSection } from "./components/CelebrationsSection";
import { CountdownVenueSection } from "./components/CountdownVenueSection";
import { DoorwayHero } from "./components/DoorwayHero";
import { FamilySection } from "./components/FamilySection";
import { FooterSection } from "./components/FooterSection";
import { MusicToggle } from "./components/MusicToggle";
import { BandhaniDivider } from "./components/RajasthaniMotifs";
import { RsvpSection } from "./components/RsvpSection";
import { ThemeToggle } from "./components/ThemeToggle";

export default function App() {
  return (
    <div className="relative">
      <BackgroundMandala />
      <MusicToggle />
      <ThemeToggle />
      <main className="relative z-10">
        <DoorwayHero />
        <BandhaniDivider />
        <FamilySection />
        <BandhaniDivider />
        <CelebrationsSection />
        <BandhaniDivider />
        <CountdownVenueSection />
        <BandhaniDivider />
        <RsvpSection />
      </main>
      <FooterSection />
    </div>
  );
}
