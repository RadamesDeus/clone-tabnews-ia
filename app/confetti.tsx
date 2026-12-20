"use client";

import dynamic from "next/dynamic";

// Carrega a lib só no cliente e depois da hidratação, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  return <ReactConfetti recycle={false} numberOfPieces={400} />;
}
