import { lazy, Suspense, useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import LoadingScene from './LoadingScene';
import WebGLErrorBoundary from './WebGLErrorBoundary';

function lazyWithRetry(importer) {
  return lazy(async () => {
    let lastError;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        return await importer();
      } catch (err) {
        lastError = err;
        await new Promise((r) => setTimeout(r, 350));
      }
    }
    throw lastError;
  });
}

const CommandoGame = lazyWithRetry(() => import('../games/commando/CommandoGame'));
const DrivingGame = lazyWithRetry(() => import('../games/driving/DrivingGame'));
const ObbyGame = lazyWithRetry(() => import('../games/obby/ObbyGame'));
const RacingGame = lazyWithRetry(() => import('../games/racing/RacingGame'));
const BuilderGame = lazyWithRetry(() => import('../games/builder/BuilderGame'));

const TITLES = {
  commando: 'FATIMA COMMANDO: OPERATION LATVERIA',
  driving: 'FATIMA CITY DRIVER',
  obby: 'FATIMA OBBY WORLD',
  racing: 'FATIMA KART RACING',
  builder: 'FATIMA BLOCK BUILDER',
};

export default function GameLauncher() {
  const activeGame = useGameStore((s) => s.activeGame);
  const exitGame = useGameStore((s) => s.exitGame);
  const [retryKey, setRetryKey] = useState(0);

  if (!activeGame) return null;

  return (
    <div className="fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#061B13] select-none">
      <WebGLErrorBoundary
        key={`${activeGame}-${retryKey}`}
        onExit={exitGame}
        onRetry={() => setRetryKey((k) => k + 1)}
      >
        <Suspense fallback={<LoadingScene gameTitle={TITLES[activeGame] || '3D WORLD'} />}>
          {activeGame === 'commando' && <CommandoGame onExit={exitGame} />}
          {activeGame === 'driving' && <DrivingGame onExit={exitGame} />}
          {activeGame === 'obby' && <ObbyGame onExit={exitGame} />}
          {activeGame === 'racing' && <RacingGame onExit={exitGame} />}
          {activeGame === 'builder' && <BuilderGame onExit={exitGame} />}
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
