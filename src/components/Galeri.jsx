import { useState, useEffect } from 'react';
import { GALERI_ITEMS } from '../data/galeri';

export default function GaleriSection() {
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImg(null);
    };
    if (selectedImg) {
      document.body.classList.add('modal-open');
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImg]);

  return (
    <>
      <section id="galeri" className="py-16 bg-krem">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gelap">Galeri Kegiatan</h2>
          <p className="mt-2 text-gray-600">Klik foto untuk memperbesar.</p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALERI_ITEMS.map((item) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setSelectedImg(item)}
                className="galeri-item group relative overflow-hidden rounded-lg"
                aria-label={`Perbesar gambar ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-40 md:h-52 object-cover group-hover:scale-110 transition duration-300"
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/images/fallback.svg'; }}
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-xs p-2 text-left">
                  {item.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedImg && (
        <div
          id="modalGambar"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedImg(null); }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto"
        >
          <div className="relative max-w-3xl w-full">
            <button
              id="tutupModal"
              type="button"
              onClick={() => setSelectedImg(null)}
              className="absolute -top-3 -right-3 bg-white text-gelap w-9 h-9 rounded-full font-bold shadow hover:bg-daun"
              aria-label="Tutup foto"
            >
              ✕
            </button>
            <img
              id="gambarBesar"
              src={selectedImg.src}
              alt={selectedImg.caption}
              className="w-full max-h-[80vh] object-contain rounded-lg bg-black"
            />
            <p id="keteranganGambar" className="text-white text-center mt-3">
              {selectedImg.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}