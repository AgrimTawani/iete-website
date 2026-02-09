import { Hero3D } from "@/components/sections/Hero3D";
import { EventsSection } from "@/components/sections/EventsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero3D />
      <EventsSection />
      <TeamSection />
      <ContactSection />
    </main>
  );
}
