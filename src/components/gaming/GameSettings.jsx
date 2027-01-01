import { ArrowLeft } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';
import { soundEngine } from '../../utils/sound';

const QUALITY_OPTIONS = ['low', 'medium', 'high'];

export default function GameSettings({ onBack }) {
  const { settings, updateSettings } = useGameStore();

  const handleSoundChange = (val) => {
    const num = parseFloat(val);
    updateSettings({ soundVolume: num });
    soundEngine.setVolumes(num, settings.musicVolume);
  };

  const handleMusicChange = (val) => {
    const num = parseFloat(val);
    updateSettings({ musicVolume: num });
    soundEngine.setVolumes(settings.soundVolume, num);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B1A]/85 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-3xl border-2 border-[#22D3EE]/50 bg-[#121633] p-6 shadow-[0_0_50px_rgba(34,211,238,0.25)]">
        <div className="flex items-center justify-between">
          <h2 className="font-orbitron text-xl font-black text-white">GAME SETTINGS</h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white hover:border-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK
          </button>
        </div>

        <div className="mt-6 space-y-5">
          {/* Graphics Quality */}
          <div>
            <label className="mb-2 block font-orbitron text-xs font-bold tracking-wider text-[#22D3EE]">
              GRAPHICS QUALITY
            </label>
            <div className="grid grid-cols-3 gap-2">
              {QUALITY_OPTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    updateSettings({ graphics: q });
                  }}
                  className={`cursor-pointer rounded-xl border py-2 font-orbitron text-xs font-bold uppercase transition ${
                    settings.graphics === q
                      ? 'border-[#22D3EE] bg-[#22D3EE]/20 text-[#22D3EE]'
                      : 'border-white/15 bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Sound Volume */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="font-orbitron text-white/80">SOUND VOLUME</span>
              <span className="text-[#FFE66D]">{Math.round(settings.soundVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.soundVolume}
              onChange={(e) => handleSoundChange(e.target.value)}
              className="w-full accent-[#22D3EE]"
            />
          </div>

          {/* Music Volume */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="font-orbitron text-white/80">MUSIC VOLUME</span>
              <span className="text-[#FF4FA3]">{Math.round(settings.musicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.musicVolume}
              onChange={(e) => handleMusicChange(e.target.value)}
              className="w-full accent-[#FF4FA3]"
            />
          </div>

          {/* Sensitivity */}
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="font-orbitron text-white/80">CAMERA SENSITIVITY</span>
              <span className="text-[#A3FF5F]">{settings.sensitivity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="2.0"
              step="0.1"
              value={settings.sensitivity}
              onChange={(e) => updateSettings({ sensitivity: parseFloat(e.target.value) })}
              className="w-full accent-[#A3FF5F]"
            />
          </div>

          {/* Control Instructions */}
          <div className="rounded-2xl border border-white/10 bg-[#090B1A]/75 p-4 text-xs text-white/80">
            <p className="mb-1.5 font-orbitron font-bold text-[#FFE66D]">CONTROLS</p>
            <p>Desktop: WASD / Arrows to move, Space to Jump/Brake, Shift to Sprint, Esc to Pause.</p>
            <p className="mt-1">Mobile: Use the on-screen touch joystick, steering, and action buttons.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
