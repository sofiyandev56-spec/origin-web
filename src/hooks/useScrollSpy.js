import { useEffect, useRef, useState } from 'react';

// Which of the listed sections is being read, and how far down the page we are.
// Returns [activeId, progressRef]. The ref's element gets `--progress` (0 to 1)
// set directly, so scrolling does not re-render.
export default function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(null);
  const progressRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // The section under a line 40% down the screen; none between listed sections
      const line = window.innerHeight * 0.4;
      const found = ids.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top <= line && r.bottom > line;
      });
      setActiveId(found || null);
      const travel = document.documentElement.scrollHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
      progressRef.current?.style.setProperty('--progress', progress.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);

  return [activeId, progressRef];
}
