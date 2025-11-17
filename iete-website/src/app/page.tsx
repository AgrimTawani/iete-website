import { Hero3D } from "@/components/sections/Hero3D";
import { EventsSection } from "@/components/sections/EventsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero3D />
      <EventsSection />
    </main>
  );
}
