import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { damping: 20, stiffness: 200, mass: 0.5 });
  const sy = useSpring(my, { damping: 20, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);

    const checkHover = (e) => {
      const target = e.target;
      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      setHovering(!!interactive);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    window.addEventListener('mouseover', checkHover);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('mouseover', checkHover);
    };
  }, [mx, my, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed z-[99999] rounded-full mix-blend-difference"
        style={{
          x: mx,
          y: my,
          translateX: '-50%',
          translateY: '-50%',
          width: clicking ? '8px' : '10px',
          height: clicking ? '8px' : '10px',
          backgroundColor: '#FF3030',
          transition: 'width 0.1s, height 0.1s',
        }}
      />
      {/* Ring */}
      <motion.div
        className="pointer-events-none fixed z-[99998] rounded-full border border-[#FF3030]/40"
        style={{
          x: sx,
          y: sy,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? '50px' : clicking ? '28px' : '36px',
          height: hovering ? '50px' : clicking ? '28px' : '36px',
          transition: 'width 0.3s, height 0.3s',
        }}
      />
    </>
  );
}
