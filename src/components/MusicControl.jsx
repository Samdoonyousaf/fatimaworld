import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function MusicControl({ isPlaying, onTogglePlay, isMuted, onToggleMute }) {
  return (
    <div className="metallic-panel fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-xl px-3 py-2">
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          onTogglePlay();
        }}
        aria-label={isPlaying ? 'Pause celebration synth' : 'Play celebration synth'}
        className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#080B0A] bg-[#087A43] px-3 py-1.5 font-hud text-xs tracking-wider text-[#F3F0E8] transition hover:bg-[#48FF91] hover:text-[#080B0A]"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        <Music className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{isPlaying ? 'SYNTH ON' : 'LATVERIA SYNTH'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#BFC8CC]/30 bg-[#061B13] text-[#E8ECEE] transition hover:border-[#48FF91] hover:text-[#48FF91]"
      >
        {isMuted ? <VolumeX className="h-4 w-4 text-[#F6C84A]" /> : <Volume2 className="h-4 w-4 text-[#48FF91]" />}
      </button>
    </div>
  );
}
