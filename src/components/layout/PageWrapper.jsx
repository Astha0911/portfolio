import { useEffect, useRef } from "react";
import FloatingOrbs from "../effects/FloatingOrbs";
import GrainOverlay from "../effects/GrainOverlay";

const PageWrapper = ({ children }) => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const position = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (event) => {
      position.current.x = event.clientX;
      position.current.y = event.clientY;
    };

    const animate = () => {
      const current = position.current;
      current.rx += (current.x - current.rx) * 0.16;
      current.ry += (current.y - current.ry) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.left = `${current.x}px`;
        dotRef.current.style.top = `${current.y}px`;
      }

      if (ringRef.current) {
        ringRef.current.style.left = `${current.rx}px`;
        ringRef.current.style.top = `${current.ry}px`;
      }

      requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    const frame = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="app">
      <FloatingOrbs />
      <GrainOverlay />
      <span className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <span className="cursor-ring" ref={ringRef} aria-hidden="true" />
      {children}
    </div>
  );
};

export default PageWrapper;
