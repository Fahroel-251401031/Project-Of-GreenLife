import Relawan from '../components/Relawan';
import Faq from '../components/Faq';

export default function Gabung() {
  return (
    <main>
      <section className="bg-gelap text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Gabung Bersama GreenLife</h1>
          <p className="mt-2 text-green-100 max-w-2xl">Daftar sebagai relawan dan temukan jawaban seputar kegiatan kami.</p>
        </div>
      </section>

      <Relawan />
      <Faq />
    </main>
  );
}