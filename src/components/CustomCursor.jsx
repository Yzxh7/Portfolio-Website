import { useEffect, useRef } from 'react';

function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;
    let animId;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mx - 4}px`;
        cursorRef.current.style.top = `${my - 4}px`;
      }
    };

    const animateRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx - 16}px`;
        ringRef.current.style.top = `${ry - 16}px`;
      }
      animId = requestAnimationFrame(animateRing);
    };

    const handleMouseDown = () => {
      if (cursorRef.current) cursorRef.current.classList.add('click');
    };

    const handleMouseUp = () => {
      if (cursorRef.current) cursorRef.current.classList.remove('click');
    };

    // Delegate mouseover events to handle dynamic elements hover scale
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, .snake-tab, .project-item, .stat, .t-skills span')) {
        if (ringRef.current) ringRef.current.classList.add('hover');
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, .snake-tab, .project-item, .stat, .t-skills span')) {
        if (ringRef.current) ringRef.current.classList.remove('hover');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    
    animId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

export default CustomCursor;
