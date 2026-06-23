import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import KoleksiMobil from "./components/KoleksiMobil";
import Keunggulan from "./components/Keunggulan";
import TentangKami from "./components/TentangKami";
import CTABanner from "./components/CTABanner";
import Testimoni from "./components/Testimoni";
import FAQ from "./components/FAQ";
import Lokasi from "./components/Lokasi";
import Kontak from "./components/Kontak";
import FloatingWA from "./components/FloatingWA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <KoleksiMobil />
        <Keunggulan />
        <TentangKami />
        <CTABanner />
        <Testimoni />
        <FAQ />
        <Lokasi />
        <Kontak />
      </main>
      <FloatingWA />
    </>
  );
}
