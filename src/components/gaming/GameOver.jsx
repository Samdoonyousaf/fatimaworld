import { Trophy, RotateCcw, LogOut, Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

export default function GameOver({
  title = 'MISSION COMPLETED!',
  subtitle = 'DOOM APPROVES!',
  xpReward = 0,
  badgeName,
  score,
  onRestart,
  onExit,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B13]/85 p-4 backdrop-blur-md">
      <div className="metallic-panel comic-panel w-full max-w-md rounded-2xl p-7 text-center">
        <div className="comic-panel mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-[#F6C84A] text-[#080B0A]">
          <Trophy className="h-9 w-9" />
        </div>

        <h2 className="font-comic text-3xl tracking-wide text-[#F3F0E8] sm:text-4xl">{title}</h2>
        <p className="mt-1 font-hud text-sm tracking-[0.22em] text-[#48FF91]">{subtitle}</p>

        <div className="comic-panel mt-6 space-y-2.5 bg-[#061B13] p-4">
          {typeof score !== 'undefined' && (
            <p className="font-hud text-xl text-[#F3F0E8]">SCORE: {score}</p>
          )}
          {xpReward > 0 && (
            <p className="font-hud text-base text-[#48FF91]">+{xpReward} XP EARNED</p>
          )}
          {badgeName && (
            <div className="comic-panel inline-flex items-center gap-1.5 bg-[#F6C84A] px-3.5 py-1 font-hud text-xs text-[#080B0A]">
              <Sparkles className="h-3.5 w-3.5" />
              UNLOCKED: {badgeName}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              soundEngine.playGameStart();
              onRestart();
            }}
            className="comic-panel btn-3d flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#48FF91] px-4 py-3 font-comic text-lg tracking-wider text-[#080B0A]"
          >
            <RotateCcw className="h-4 w-4" />
            PLAY AGAIN
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExit();
            }}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#BFC8CC]/40 bg-[#080B0A] px-4 py-3 font-hud text-base tracking-widest text-[#E8ECEE] hover:border-[#F6C84A]"
          >
            <LogOut className="h-4 w-4" />
            GAME HUB
          </button>
        </div>
      </div>
    </div>
  );
}
