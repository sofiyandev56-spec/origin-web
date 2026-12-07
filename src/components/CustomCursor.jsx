import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorMode, setCursorMode] = useState('default'); // default | open | drag | lens | explore | pointer
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.45 });

  useEffect(() => {
    // Only enable custom cursor on fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const custom = target.getAttribute('data-cursor');
        if (custom) {
          setCursorMode(custom);
        } else {
          setCursorMode('pointer');
        }
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  const isSquare = cursorMode === 'open' || cursorMode === 'drag';
  const isLens = cursorMode === 'lens';
  const isExplore = cursorMode === 'explore';
  const isPointer = cursorMode === 'pointer';

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:flex items-center justify-center"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {isSquare ? (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-[74px] h-[74px] bg-white text-black font-mono text-[10px] font-semibold tracking-[0.2em] uppercase flex items-center justify-center shadow-2xl"
        >
          {cursorMode === 'drag' ? 'DRAG ↔' : 'OPEN'}
        </motion.div>
      ) : isExplore ? (
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-3.5 py-1.5 bg-white text-black font-mono text-[10px] font-semibold tracking-[0.16em] uppercase shadow-xl whitespace-nowrap"
        >
          Click to read →
        </motion.div>
      ) : isLens ? (
        <motion.div
          animate={{ width: 54, height: 54 }}
          className="rounded-full bg-white/85 backdrop-blur-sm text-black flex items-center justify-center font-mono text-[9px] font-semibold uppercase tracking-[0.14em] shadow-2xl"
        >
          VIEW
        </motion.div>
      ) : (
        <motion.div
          animate={{
            width: isPointer ? 22 : 9,
            height: isPointer ? 22 : 9,
            opacity: isPointer ? 0.55 : 0.95,
          }}
          transition={{ duration: 0.18 }}
          className="rounded-full bg-white mix-blend-difference"
        />
      )}
    </motion.div>
  );
}
