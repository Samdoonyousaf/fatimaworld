import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PlayerProfile from './components/PlayerProfile';
import GameHub from './components/gaming/GameHub';
import GameLauncher from './components/gaming/GameLauncher';
import Missions from './components/Missions';
import MysteryGift from './components/MysteryGift';
import FinalCelebration from './components/FinalCelebration';
import MusicControl from './components/MusicControl';
import { soundEngine } from './utils/sound';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (nextMuted) {
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    const playing = soundEngine.toggleMusic();
    if (playing) {
      setIsMuted(false);
    }
    setIsPlaying(playing);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEntered(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#061B13] text-[#F3F0E8]">
        <AnimatePresence mode="wait">
          {!entered ? (
            <LoadingScreen
              key="loading"
              onEnter={() => setEntered(true)}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          ) : (
            <div key="world">
              <Navbar />
              <main>
                <Hero />
                <PlayerProfile />
                <GameHub />
                <Missions />
                <MysteryGift />
              </main>
              <FinalCelebration onReplay={handleReplay} />
              <MusicControl
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
              />
              <GameLauncher />
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
