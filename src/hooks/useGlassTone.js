import { useEffect, useState } from 'react';

// Which tone the floating glass bar should take: 'light' while a section marked
// data-tone="light" (white or mist background) sits under it, otherwise 'dark'.
// Like iOS glass, the bar adapts to what is behind it so its text stays legible.
export default function useGlassTone(probeY = 36) {
  const [tone, setTone] = useState('dark');

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const light = [...document.querySelectorAll('[data-tone="light"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probeY && r.bottom > probeY;
      });
      setTone(light ? 'light' : 'dark');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [probeY]);

  return tone;
}
