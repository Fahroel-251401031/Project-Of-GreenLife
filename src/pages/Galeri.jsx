import GaleriSection from '../components/Galeri';
import Statistik from '../components/Statistik';

export default function Galeri() {
  return (
    <main>
      <section className="bg-gelap text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Galeri dan Dampak</h1>
          <p className="mt-2 text-green-100 max-w-2xl">Cuplikan kegiatan GreenLife dan capaian yang lahir dari para relawan.</p>
        </div>
      </section>

      <GaleriSection />
      <Statistik />
    </main>
  );
}