import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cta() {
  const [ripple, setRipple] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const btnRef = useRef(null);
  const navigate = useNavigate();

  const handleJoinClick = (e) => {
    e.preventDefault();
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
    const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;

    setRipple({ x, y, key: Date.now() });
    setIsClicked(true);

    setTimeout(() => {
      setIsClicked(false);
      navigate('/gabung#relawan');
    }, 600);
  };

  return (
    <a
      ref={btnRef}
      href="/gabung#relawan"
      onClick={handleJoinClick}
      className={`btn-join bg-daun text-gelap font-bold px-6 py-3 rounded shadow-lg hover:scale-105 hover:bg-white transition ${
        isClicked ? 'tombol-klik' : ''
      }`}
    >
      Join Our Movement
      {ripple && (
        <span
          key={ripple.key}
          className="ripple"
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
        />
      )}
    </a>
  );
}