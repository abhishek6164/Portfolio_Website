import { useEffect, useState } from "react";

const CursorTrail = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveHandler = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", moveHandler);
    return () => window.removeEventListener("mousemove", moveHandler);
  }, []);

  return (
    <div
      className={`fixed w-20 h-20 pointer-events-none z-[9999] rotate-40 blur-[15px] opacity-80
        bg-[radial-gradient(ellipse,theme(colors.p2),transparent_70%)]
        mix-blend-screen transition-all duration-75`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: "translate(-50%, -50%)",
        borderRadius: "2% 40% 20% 80% / 20% 10% 70% 30%", // funky organic blob shape
      }}
    />
  );
};

export default CursorTrail;
