import { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState({
    totalXP: 0,
    badges: [],
    unitsCompleted: 0,
    gamesPlayed: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    chapterProgress: {},
    gameProgress: {},
    lessonProgress: {},
    quizScores: {},
  });

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('userProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('userProgress', JSON.stringify(progress));
  }, [progress]);

  const addXP = (amount) => {
    setProgress(prev => {
      const newTotalXP = prev.totalXP + amount;
      checkBadges(newTotalXP);
      return {
        ...prev,
        totalXP: newTotalXP,
      };
    });
  };

  const completeLesson = (chapterId, lessonId) => {
    setProgress(prev => ({
      ...prev,
      lessonProgress: {
        ...prev.lessonProgress,
        [`${chapterId}-${lessonId}`]: true,
      },
    }));
  };

  const completeChapter = (chapterId, xpReward) => {
    setProgress(prev => {
      const isNewCompletion = !prev.chapterProgress[chapterId];
      return {
        ...prev,
        chapterProgress: {
          ...prev.chapterProgress,
          [chapterId]: true,
        },
        unitsCompleted: isNewCompletion ? prev.unitsCompleted + 1 : prev.unitsCompleted,
        totalXP: isNewCompletion ? prev.totalXP + xpReward : prev.totalXP,
      };
    });
  };

  const playGame = (gameId, score, level) => {
    setProgress(prev => {
      const isNewGame = !prev.gameProgress[gameId];
      return {
        ...prev,
        gameProgress: {
          ...prev.gameProgress,
          [gameId]: {
            bestScore: Math.max(prev.gameProgress[gameId]?.bestScore || 0, score),
            currentLevel: level,
            plays: (prev.gameProgress[gameId]?.plays || 0) + 1,
          },
        },
        gamesPlayed: isNewGame ? prev.gamesPlayed + 1 : prev.gamesPlayed,
      };
    });
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastActive = progress.lastActiveDate;
    
    setProgress(prev => {
      if (!lastActive) {
        return {
          ...prev,
          currentStreak: 1,
          longestStreak: 1,
          lastActiveDate: today,
        };
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      if (lastActive === today) {
        return prev; // Already updated today
      } else if (lastActive === yesterdayStr) {
        const newStreak = prev.currentStreak + 1;
        return {
          ...prev,
          currentStreak: newStreak,
          longestStreak: Math.max(prev.longestStreak, newStreak),
          lastActiveDate: today,
        };
      } else {
        return {
          ...prev,
          currentStreak: 1,
          lastActiveDate: today,
        };
      }
    });
  };

  const saveQuizScore = (quizId, score, totalQuestions) => {
    setProgress(prev => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: {
          score,
          totalQuestions,
          percentage: Math.round((score / totalQuestions) * 100),
          date: new Date().toISOString(),
        },
      },
    }));
  };

  const checkBadges = (newTotalXP) => {
    setProgress(prev => {
      const badges = [...prev.badges];
      let newBadges = [];
      
      if (newTotalXP >= 1000 && !badges.includes('first-milestone')) {
        newBadges.push('first-milestone');
      }
      if (newTotalXP >= 5000 && !badges.includes('xp-master')) {
        newBadges.push('xp-master');
      }
      if (newTotalXP >= 10000 && !badges.includes('xp-legend')) {
        newBadges.push('xp-legend');
      }

      if (newBadges.length > 0) {
        return {
          ...prev,
          badges: [...badges, ...newBadges],
        };
      }
      return prev;
    });
  };

  const getChapterProgress = (chapterId) => {
    const chapter = progress.chapterProgress[chapterId];
    return chapter ? 100 : 0;
  };

  const getGameProgress = (gameId) => {
    const game = progress.gameProgress[gameId];
    if (!game) return 0;
    // Calculate progress based on level (assuming max 10 levels)
    return Math.min((game.currentLevel / 10) * 100, 100);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        addXP,
        completeLesson,
        completeChapter,
        playGame,
        updateStreak,
        saveQuizScore,
        getChapterProgress,
        getGameProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

