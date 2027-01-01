import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Camera, RotateCcw, Hammer, Trash2 } from 'lucide-react';

export default function GameControls({
  mode = 'third-person', // 'third-person' | 'driving' | 'builder'
  inputRef,
  onJump,
  onInteract,
  onCameraToggle,
  onReset,
  onPlaceBlock,
  onRemoveBlock,
}) {
  const joyOrigin = useRef(null);

  const setKey = (key, val) => {
    if (inputRef?.current) {
      inputRef.current[key] = val;
    }
  };

  const handleJoyStart = (e) => {
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    joyOrigin.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    handleJoyMove(e);
  };

  const handleJoyMove = (e) => {
    if (!joyOrigin.current || !e.touches[0]) return;
    const dx = e.touches[0].clientX - joyOrigin.current.x;
    const dy = e.touches[0].clientY - joyOrigin.current.y;
    const dead = 12;
    setKey('left', dx < -dead);
    setKey('right', dx > dead);
    setKey('forward', dy < -dead);
    setKey('backward', dy > dead);
  };

  const handleJoyEnd = () => {
    joyOrigin.current = null;
    setKey('left', false);
    setKey('right', false);
    setKey('forward', false);
    setKey('backward', false);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between p-4 touch-none select-none lg:hidden">
      {/* Left Side: Joystick or Steering */}
      <div className="pointer-events-auto">
        {mode === 'driving' ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onTouchStart={() => setKey('left', true)}
              onTouchEnd={() => setKey('left', false)}
              onMouseDown={() => setKey('left', true)}
              onMouseUp={() => setKey('left', false)}
              aria-label="Steer Left"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#22D3EE]/60 bg-[#090B1A]/75 text-white active:scale-95"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>
            <button
              type="button"
              onTouchStart={() => setKey('right', true)}
              onTouchEnd={() => setKey('right', false)}
              onMouseDown={() => setKey('right', true)}
              onMouseUp={() => setKey('right', false)}
              aria-label="Steer Right"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#22D3EE]/60 bg-[#090B1A]/75 text-white active:scale-95"
            >
              <ArrowRight className="h-7 w-7" />
            </button>
          </div>
        ) : (
          <div
            onTouchStart={handleJoyStart}
            onTouchMove={handleJoyMove}
            onTouchEnd={handleJoyEnd}
            className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#22D3EE]/50 bg-[#090B1A]/65 backdrop-blur-sm"
          >
            <div className="h-12 w-12 rounded-full border-2 border-white/50 bg-[#8B5CF6]/70 shadow-lg" />
          </div>
        )}
      </div>

      {/* Right Side: Action Buttons */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2.5">
        {mode === 'third-person' && (
          <>
            {onInteract && (
              <button
                type="button"
                onTouchStart={onInteract}
                onClick={onInteract}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#FFE66D]/70 bg-[#FFE66D]/20 font-orbitron text-xs font-black text-[#FFE66D] active:scale-95"
              >
                USE
              </button>
            )}
            <button
              type="button"
              onTouchStart={() => setKey('sprint', true)}
              onTouchEnd={() => setKey('sprint', false)}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#FF4FA3]/70 bg-[#FF4FA3]/20 font-orbitron text-[10px] font-black text-white active:scale-95"
            >
              RUN
            </button>
            <button
              type="button"
              onTouchStart={() => {
                setKey('jump', true);
                if (onJump) onJump();
              }}
              onTouchEnd={() => setKey('jump', false)}
              onClick={() => onJump && onJump()}
              className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#A3FF5F] bg-[#A3FF5F]/25 font-orbitron text-xs font-black text-[#A3FF5F] active:scale-95"
            >
              JUMP
            </button>
          </>
        )}

        {mode === 'driving' && (
          <>
            {onCameraToggle && (
              <button
                type="button"
                onClick={onCameraToggle}
                aria-label="Switch Camera"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-[#090B1A]/75 text-white"
              >
                <Camera className="h-5 w-5" />
              </button>
            )}
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                aria-label="Reset Vehicle"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-[#090B1A]/75 text-white"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onTouchStart={() => setKey('backward', true)}
              onTouchEnd={() => setKey('backward', false)}
              onMouseDown={() => setKey('backward', true)}
              onMouseUp={() => setKey('backward', false)}
              aria-label="Brake or Reverse"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#FF4FA3] bg-[#FF4FA3]/25 text-white active:scale-95"
            >
              <ArrowDown className="h-7 w-7" />
            </button>
            <button
              type="button"
              onTouchStart={() => setKey('forward', true)}
              onTouchEnd={() => setKey('forward', false)}
              onMouseDown={() => setKey('forward', true)}
              onMouseUp={() => setKey('forward', false)}
              aria-label="Accelerate"
              className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#A3FF5F] bg-[#A3FF5F]/25 text-white active:scale-95"
            >
              <ArrowUp className="h-7 w-7" />
            </button>
          </>
        )}

        {mode === 'builder' && (
          <>
            <button
              type="button"
              onClick={onRemoveBlock}
              aria-label="Remove Block"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#FF4FA3] bg-[#FF4FA3]/25 text-white active:scale-95"
            >
              <Trash2 className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={onPlaceBlock}
              aria-label="Place Block"
              className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#A3FF5F] bg-[#A3FF5F]/25 text-white active:scale-95"
            >
              <Hammer className="h-7 w-7" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
