import { useEffect, useRef, useState } from 'react';

// Code se bana cartoon male face. 3D pictures aane tak yahi dikhega.
export default function MaleFace() {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.45);
      const k = 1 / Math.max(Math.hypot(dx, dy), 200);
      setLook({ x: dx * k, y: dy * k });
      setHappy(!!(e.target as Element).closest?.('.contact-btn'));
    };
    let t = 0;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        t = window.setTimeout(() => { setBlink(false); loop(); }, 140);
      }, 2200 + Math.random() * 3400);
    };
    loop();
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); clearTimeout(t); };
  }, []);

  return (
    <div className="hero-portrait-wrap pointer-events-none">
      <svg ref={ref} viewBox="0 0 400 440" className="w-full" role="img" aria-label="Cartoon face"
        style={{ transform: `rotate(${look.x * 3}deg) translateY(${look.y * 6}px)`, transition: 'transform .3s ease-out' }}>
        <defs>
          <radialGradient id="skin" cx="45%" cy="40%" r="70%">
            <stop offset="0" stopColor="#E9B48C" /><stop offset="1" stopColor="#C4855C" />
          </radialGradient>
        </defs>
        <ellipse cx="83" cy="232" rx="24" ry="34" fill="#C98B62" />
        <ellipse cx="317" cy="232" rx="24" ry="34" fill="#C98B62" />
        <path d="M90 170C90 80 140 60 200 60s110 20 110 110v70c0 80-60 150-110 150S90 320 90 240z" fill="url(#skin)" />
        {/* beard */}
        <path d="M92 245c8 20 28 35 50 32 20-12 38-14 58-6 20-8 38-6 58 6 22 3 42-12 50-32-2 80-60 148-108 148S94 325 92 245z" fill="#2A1B14" opacity=".92" />
        {/* hair */}
        <path d="M88 200C66 100 120 38 190 42c30-26 100-14 116 24 24 22 22 80 6 134-4-40-12-62-28-80-50 18-122 14-160-6-18 20-24 50-26 86z" fill="#1F1410" />
        <g stroke="#1F1410" strokeWidth="11" strokeLinecap="round" fill="none">
          <path d="M125 178q25-14 52-3" /><path d="M223 175q27-11 52 3" />
        </g>
        {[150, 250].map((cx) => (blink || happy ? (
          <path key={cx} d={`M${cx - 22} 210q22 ${happy ? -18 : 12} 44 0`} stroke="#1F1410" strokeWidth="6" strokeLinecap="round" fill="none" />
        ) : (
          <g key={cx}>
            <ellipse cx={cx} cy="208" rx="23" ry="15" fill="#fff" />
            <circle cx={cx + look.x * 11} cy={208 + look.y * 6} r="10" fill="#3A2214" />
            <circle cx={cx + look.x * 11 + 3} cy={205 + look.y * 6} r="3" fill="#fff" />
          </g>
        )))}
        <path d="M200 215c-4 28-14 40-12 48 6 8 18 8 24 0" stroke="#A96C47" strokeWidth="5" strokeLinecap="round" fill="none" />
        {happy
          ? <path d="M165 298q35 42 70 0z" fill="#fff" stroke="#8A4438" strokeWidth="5" strokeLinejoin="round" />
          : <path d="M170 304q30 20 60 0" stroke="#C9776A" strokeWidth="8" strokeLinecap="round" fill="none" />}
      </svg>
    </div>
  );
}
