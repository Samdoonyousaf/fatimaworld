import { useEffect, useState } from 'react';
import { Pause, RotateCcw, Volume2, VolumeX, LogOut } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';
import { soundEngine } from '../../utils/sound';

export default function GameHUD({
  title,
  score,
  timer,
  objectiveText,
  rightBadge,
  onRestart,
  onExit,
  extraControlsHint,
}) {
  const { settings, updateSettings, togglePaused } = useGameStore();
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let rafId;
    const tick = (now) => {
      frames += 1;
      if (now - last >= 1000) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMute = () => {
    const next = !settings.muted;
    updateSettings({ muted: next });
    soundEngine.setMuted(next);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col justify-between p-3 sm:p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        {/* Top Left: Metallic Doomverse Mission Banner */}
        <div className="metallic-panel pointer-events-auto flex flex-col gap-1 rounded-xl px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#48FF91] shadow-[0_0_8px_#48FF91]" />
            <span className="font-hud text-sm tracking-widest text-[#F3F0E8] sm:text-base">
              {title}
            </span>
            <span className="hidden rounded bg-[#087A43] px-2 py-0.5 font-hud text-xs text-[#F6C84A] sm:inline">
              FATIMA
            </span>
          </div>
          {objectiveText && (
            <p className="text-xs font-semibold text-[#48FF91]">{objectiveText}</p>
          )}
        </div>

        {/* Top Right: FPS, Score, Timer, Actions */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="hidden rounded-xl border border-[#BFC8CC]/25 bg-[#080B0A]/80 px-2.5 py-1.5 font-hud text-xs tracking-wider text-[#BFC8CC] sm:block">
            {fps} FPS
          </div>
          {typeof score !== 'undefined' && (
            <div className="metallic-panel rounded-xl px-3 py-1.5 font-hud text-sm tracking-wider text-[#F6C84A]">
              SCORE: {score}
            </div>
          )}
          {typeof timer !== 'undefined' && (
            <div className="metallic-panel rounded-xl px-3 py-1.5 font-hud text-sm tracking-wider text-[#48FF91]">
              {timer}
            </div>
          )}
          {rightBadge && (
            <div className="metallic-panel rounded-xl px-3 py-1.5 font-hud text-sm tracking-wider text-[#E8ECEE]">
              {rightBadge}
            </div>
          )}

          <button
            type="button"
            onClick={handleMute}
            aria-label={settings.muted ? 'Unmute audio' : 'Mute audio'}
            className="metallic-panel flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#E8ECEE] hover:border-[#48FF91]"
          >
            {settings.muted ? <VolumeX className="h-4 w-4 text-[#F6C84A]" /> : <Volume2 className="h-4 w-4 text-[#48FF91]" />}
          </button>

          {onRestart && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRestart();
              }}
              aria-label="Restart game"
              className="metallic-panel flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#E8ECEE] hover:border-[#F6C84A]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              togglePaused();
            }}
            aria-label="Pause game"
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#080B0A] bg-[#087A43] px-3 font-hud text-sm tracking-wider text-[#F3F0E8] hover:bg-[#48FF91] hover:text-[#080B0A]"
          >
            <Pause className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">PAUSE</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExit();
            }}
            aria-label="Exit to Game Hub"
            className="flex h-9 cursor-pointer items-center gap-1 rounded-xl border-2 border-[#080B0A] bg-[#151A1D] px-3 font-hud text-sm tracking-wider text-[#F6C84A] hover:border-[#F6C84A]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">EXIT</span>
          </button>
        </div>
      </div>

      {extraControlsHint && (
        <div className="mt-2 hidden self-start rounded-lg border border-[#BFC8CC]/25 bg-[#080B0A]/80 px-3 py-1 text-[11px] font-medium text-[#BFC8CC] backdrop-blur-sm md:block">
          {extraControlsHint}
        </div>
      )}
    </div>
  );
}
