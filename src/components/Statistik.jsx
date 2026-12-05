import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

const DEFAULT_ITEMS = [
  { target: 0, suffix: '+', label: 'Pohon ditanam', isDecimal: false },
  { target: 0, suffix: '', label: 'Relawan terlibat', isDecimal: false },
  { target: 0, suffix: '', label: 'Kegiatan lingkungan', isDecimal: false },
  { target: 0, suffix: ' kg', label: 'Sampah terkumpul', isDecimal: true },
];

export default function Statistik() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [counts, setCounts] = useState(DEFAULT_ITEMS.map(() => 0));
  const [mulai, setMulai] = useState(false);
  const [dataSiap, setDataSiap] = useState(false);
  const statsRef = useRef(null);

  // 1. Ambil seluruh metrik statistik dari Supabase
  useEffect(() => {
    let active = true;

    async function fetchStats() {
      try {
        const [
          { data: hadirList, error: partError },
          { count: approvedVolunteers, error: volError },
          { count: totalActivities, error: actError },
        ] = await Promise.all([
          supabase
            .from('participations')
            .select('trees_planted, waste_kg')
            .eq('status', 'hadir'),
          supabase
            .from('volunteer_registrations')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'approved'),
          supabase
            .from('activities')
            .select('*', { count: 'exact', head: true }),
        ]);

        if (partError) throw partError;
        if (volError) throw volError;
        if (actError) throw actError;

        const totalTrees = (hadirList || []).reduce(
          (sum, row) => sum + (Number(row.trees_planted) || 0),
          0
        );
        const totalWaste = (hadirList || []).reduce(
          (sum, row) => sum + (Number(row.waste_kg) || 0),
          0
        );

        if (active) {
          setItems([
            {
              target: totalTrees,
              suffix: '+',
              label: 'Pohon ditanam',
              isDecimal: false,
            },
            {
              target: approvedVolunteers ?? 0,
              suffix: '',
              label: 'Relawan terlibat',
              isDecimal: false,
            },
            {
              target: totalActivities ?? 0,
              suffix: '',
              label: 'Kegiatan lingkungan',
              isDecimal: false,
            },
            {
              target: Math.round(totalWaste * 10) / 10,
              suffix: ' kg',
              label: 'Sampah terkumpul',
              isDecimal: true,
            },
          ]);
        }
      } catch (err) {
        console.error('Gagal memuat statistik dinamis:', err);
      } finally {
        if (active) setDataSiap(true);
      }
    }

    fetchStats();
    return () => {
      active = false;
    };
  }, []);

  // 2. Deteksi saat section #statistik masuk ke layar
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

  // 3. Jalankan animasi naik setelah section terlihat DAN data dari database siap
  useEffect(() => {
    if (!mulai || !dataSiap) return;

    let step = 0;
    const langkah = 50;
    const interval = setInterval(() => {
      step++;
      setCounts(
        items.map((item) => {
          if (step >= langkah) return item.target;
          const raw = (item.target * step) / langkah;
          return item.isDecimal ? Math.round(raw * 10) / 10 : Math.round(raw);
        })
      );
      if (step >= langkah) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, [mulai, dataSiap, items]);

  return (
    <section id="statistik" ref={statsRef} className="py-16 bg-gelap text-white text-center">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold">Setiap tindakan punya arti</h2>
        <p className="mt-2 text-green-100">Capaian GreenLife berkat dukungan para relawan.</p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((stat, idx) => (
            <div key={stat.label} className="p-5 rounded-lg border border-white/10 bg-white/5">
              <p className="text-4xl md:text-5xl font-bold text-daun">
                <span className="counter">
                  {counts[idx].toLocaleString('id-ID', {
                    maximumFractionDigits: stat.isDecimal ? 1 : 0,
                  })}
                </span>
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