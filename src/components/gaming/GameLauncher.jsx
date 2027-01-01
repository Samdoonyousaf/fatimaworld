import { lazy, Suspense } from 'react';
import { useGameStore } from '../../stores/gameStore';
import LoadingScene from './LoadingScene';
import WebGLErrorBoundary from './WebGLErrorBoundary';

const CommandoGame = lazy(() => import('../games/commando/CommandoGame'));
const DrivingGame = lazy(() => import('../games/driving/DrivingGame'));
const ObbyGame = lazy(() => import('../games/obby/ObbyGame'));
const RacingGame = lazy(() => import('../games/racing/RacingGame'));
const BuilderGame = lazy(() => import('../games/builder/BuilderGame'));

const TITLES = {
  commando: 'FATIMA COMMANDO: OPERATION BIRTHDAY',
  driving: 'FATIMA CITY DRIVER',
  obby: 'FATIMA OBBY WORLD',
  racing: 'FATIMA KART RACING',
  builder: 'FATIMA BLOCK BUILDER',
};

export default function GameLauncher() {
  const activeGame = useGameStore((s) => s.activeGame);
  const exitGame = useGameStore((s) => s.exitGame);

  if (!activeGame) return null;

  return (
    <div className="fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#090B1A] select-none">
      <WebGLErrorBoundary onExit={exitGame}>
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
