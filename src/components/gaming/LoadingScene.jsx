import { Sparkles } from 'lucide-react';

export default function LoadingScene({ gameTitle = '3D WORLD' }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#090B1A] p-6 text-center">
      <div className="mb-4 flex h-16 w-16 animate-spin items-center justify-center rounded-2xl border-2 border-[#22D3EE] bg-[#8B5CF6]/20 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
        <Sparkles className="h-7 w-7 text-[#FFE66D]" />
      </div>
      <h3 className="font-orbitron text-xl font-black tracking-wider text-white">
        LOADING {gameTitle}...
      </h3>
      <p className="mt-2 text-xs font-semibold tracking-widest text-[#22D3EE]">
        INITIALIZING 3D ENGINE & PHYSICS
      </p>
    </div>
  );
}
