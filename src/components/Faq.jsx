import { useState, useEffect } from 'react';
import { FAQ_LIST } from '../data/faq';
import { getFaqs } from '../Services/faqsService';

export default function Faq() {
  const [faqs, setFaqs] = useState(FAQ_LIST);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    let active = true;

    getFaqs()
      .then((data) => {
        if (active && data.length > 0) {
          setFaqs(
            data.map((item) => ({
              id: item.id,
              q: item.question,
              a: item.answer,
            }))
          );
        }
      })
      .catch((err) => {
        console.error('Gagal memuat FAQ dari database:', err);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="faq" className="py-16 bg-krem">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gelap text-center">
          Pertanyaan yang sering ditanyakan
        </h2>
        <div className="mt-8">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.id || item.q}
                className={`faq-item border-b border-green-200 transition ${isOpen ? 'terbuka' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="faq-tanya w-full flex justify-between items-center py-4 text-left font-semibold text-gelap"
                >
                  <span>{item.q}</span>
                  <span className="faq-ikon text-2xl text-hijau">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="faq-jawab pb-4 text-gray-600">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}