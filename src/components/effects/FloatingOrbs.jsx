import { useEffect, useState } from "react";
import { orbitalConfig } from "../../utils/constants";

const FloatingOrbs = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-orbs" aria-hidden="true">
      {orbitalConfig.map((orb) => (
        <span
          key={orb.id}
          className="orb"
          style={{
            ...orb.style,
            transform: `translateY(${scrollY * orb.speed}px)`,
            animation: `orbDrift ${orb.duration}s ease-in-out infinite`
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;
