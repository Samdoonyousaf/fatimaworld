import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const INITIAL_COMPLETED = {
  commando: false,
  driving: false,
  obby: false,
  racing: false,
  builder: false,
};

const INITIAL_SCORES = {
  commando: 0,
  driving: 0,
  obby: 0,
  racing: 0,
  builder: 0,
};

const ACHIEVEMENT_MAP = {
  commando: 'COMMANDO HERO',
  driving: 'CITY DRIVER',
  obby: 'SKY JUMPER',
  racing: 'KART CHAMPION',
  builder: 'MASTER BUILDER',
};

const DEFAULT_GRAPHICS =
  typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4))
    ? 'low'
    : 'medium';

export const useGameStore = create(
  persist(
    (set, get) => ({
      xp: 0,
      highScores: { ...INITIAL_SCORES },
      completedGames: { ...INITIAL_COMPLETED },
      unlockedAchievements: [],
      selectedVehicle: 'sports',
      selectedKart: 'purple',
      obbyDifficulty: 'easy',
      activeGame: null,
      isPaused: false,
      settings: {
        graphics: DEFAULT_GRAPHICS, // 'low' | 'medium' | 'high'
        soundVolume: 0.75,
        musicVolume: 0.45,
        sensitivity: 1.0,
        muted: false,
      },
      savedBlocks: null,

      launchGame: (gameId) => set({ activeGame: gameId, isPaused: false }),
      exitGame: () => set({ activeGame: null, isPaused: false }),
      setPaused: (paused) => set({ isPaused: paused }),
      togglePaused: () => set((s) => ({ isPaused: !s.isPaused })),

      setSelectedVehicle: (v) => set({ selectedVehicle: v }),
      setSelectedKart: (k) => set({ selectedKart: k }),
      setObbyDifficulty: (d) => set({ obbyDifficulty: d }),
      setSavedBlocks: (blocks) => set({ savedBlocks: blocks }),

      updateSettings: (partial) =>
        set((s) => ({
          settings: { ...s.settings, ...partial },
        })),

      completeGame: (gameId, score, xpReward) => {
        const state = get();
        const prevScore = state.highScores[gameId] || 0;
        const wasCompleted = state.completedGames[gameId];
        const nextCompleted = { ...state.completedGames, [gameId]: true };
        const nextAchievements = new Set(state.unlockedAchievements);

        if (ACHIEVEMENT_MAP[gameId]) {
          nextAchievements.add(ACHIEVEMENT_MAP[gameId]);
        }

        const allDone = Object.values(nextCompleted).every(Boolean);
        if (allDone) {
          nextAchievements.add('THE ULTIMATE BIRTHDAY LEGEND');
        }

        set({
          highScores: {
            ...state.highScores,
            [gameId]: Math.max(prevScore, score),
          },
          completedGames: nextCompleted,
          unlockedAchievements: Array.from(nextAchievements),
          xp: state.xp + (wasCompleted ? Math.round(xpReward * 0.25) : xpReward),
        });
      },

      updateHighScore: (gameId, score) => {
        const state = get();
        if (score > (state.highScores[gameId] || 0)) {
          set({
            highScores: { ...state.highScores, [gameId]: score },
          });
        }
      },
    }),
    {
      name: 'fatima-world-3d-storage',
      partialize: (state) => ({
        xp: state.xp,
        highScores: state.highScores,
        completedGames: state.completedGames,
        unlockedAchievements: state.unlockedAchievements,
        selectedVehicle: state.selectedVehicle,
        selectedKart: state.selectedKart,
        obbyDifficulty: state.obbyDifficulty,
        settings: state.settings,
        savedBlocks: state.savedBlocks,
      }),
    }
  )
);
