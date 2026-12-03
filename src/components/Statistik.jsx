import { useState, useEffect, useRef } from 'react';
import { STATISTIK_ITEMS } from '../data/galeri';

export default function Statistik() {
  const [counts, setCounts] = useState(STATISTIK_ITEMS.map(() => 0));
  const [mulai, setMulai] = useState(false);
  const statsRef = useRef(null);

  // 1. Deteksi saat section #statistik masuk ke layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMulai(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // 2. Jalankan animasi naik dari 0 ke target dalam 50 langkah x 30ms
  useEffect(() => {
    if (!mulai) return;

    let step = 0;
    const langkah = 50;
    const interval = setInterval(() => {
      step++;
      setCounts(
        STATISTIK_ITEMS.map((item) =>
          step >= langkah ? item.target : Math.round((item.target * step) / langkah)
        )
      );
      if (step >= langkah) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, [mulai]);

  return (
    <section id="statistik" ref={statsRef} className="py-16 bg-gelap text-white text-center">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold">Setiap tindakan punya arti</h2>
        <p className="mt-2 text-green-100">Capaian GreenLife berkat dukungan para relawan.</p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATISTIK_ITEMS.map((stat, idx) => (
            <div key={stat.label} className="p-5 rounded-lg border border-white/10 bg-white/5">
              <p className="text-4xl md:text-5xl font-bold text-daun">
                <span className="counter">{counts[idx].toLocaleString('id-ID')}</span>
                {stat.suffix}
              </p>
              <p className="mt-2 text-green-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}