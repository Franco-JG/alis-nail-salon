import { HeroComponent, AboutUs, Portfolio, BookingStrip } from '@/components';
;


export default function Home() {
  return (
    <main className="flex-1">
      <HeroComponent/>
      <AboutUs />
      <Portfolio />
      <BookingStrip />
    </main>
  );
}
