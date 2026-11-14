"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = null;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    function handleResize() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        updateSize();
      });
    }

    updateSize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [done]);

  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
