import { useState } from 'react';
import { Play, RotateCcw, Settings, LogOut } from 'lucide-react';
import GameSettings from './GameSettings';
import { soundEngine } from '../../utils/sound';

export default function PauseMenu({ onResume, onRestart, onExit }) {
  const [showSettings, setShowSettings] = useState(false);

  if (showSettings) {
    return <GameSettings onBack={() => setShowSettings(false)} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B13]/85 p-4 backdrop-blur-md">
      <div className="metallic-panel comic-panel w-full max-w-sm rounded-2xl p-6 text-center">
        <h2 className="font-comic text-3xl tracking-wider text-[#F3F0E8]">GAME PAUSED</h2>
        <p className="mt-1 font-hud text-sm tracking-[0.22em] text-[#48FF91]">DOOMVERSE COMMAND</p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onResume();
            }}
            className="comic-panel btn-3d flex cursor-pointer items-center justify-center gap-2 bg-[#48FF91] px-5 py-3 font-comic text-xl tracking-wider text-[#080B0A]"
          >
            <Play className="h-4 w-4 fill-current" />
            RESUME GAME
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onRestart();
            }}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#BFC8CC]/30 bg-[#061B13] px-5 py-2.5 font-hud text-base tracking-widest text-[#E8ECEE] hover:border-[#F6C84A]"
          >
            <RotateCcw className="h-4 w-4" />
            RESTART
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowSettings(true);
            }}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#BFC8CC]/30 bg-[#061B13] px-5 py-2.5 font-hud text-base tracking-widest text-[#E8ECEE] hover:border-[#48FF91]"
          >
            <Settings className="h-4 w-4" />
            SETTINGS
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExit();
            }}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F6C84A]/50 bg-[#080B0A] px-5 py-2.5 font-hud text-base tracking-widest text-[#F6C84A] hover:bg-[#F6C84A] hover:text-[#080B0A]"
          >
            <LogOut className="h-4 w-4" />
            EXIT TO GAME HUB
          </button>
        </div>
      </div>
    </div>
  );
}
