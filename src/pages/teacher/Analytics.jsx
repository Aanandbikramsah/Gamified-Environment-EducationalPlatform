import { useState, useEffect } from 'react';
import { FaChartBar, FaUsers, FaGamepad, FaTrophy } from 'react-icons/fa';
import { getAllUsers } from '../../utils/userStorage';
import { useAuth } from '../../contexts/AuthContext';
import './Analytics.css';

const Analytics = () => {
  const { user } = useAuth();
  const [studentPerformance, setStudentPerformance] = useState([]);
  const [classStats, setClassStats] = useState({
    avgPerformance: 0,
    totalStudents: 0,
    activeStudents: 0,
    completionRate: 0,
  });
  const [gameAnalytics, setGameAnalytics] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, [user]);

  const loadAnalytics = () => {
    // Get all students
    const allUsers = getAllUsers();
    const teacherSchool = user?.school || '';
    // Filter students by the logged-in teacher's school
    const students = allUsers.filter(
      (u) => u.role === 'student' && (teacherSchool ? u.school === teacherSchool : true)
    );

    // Process each student's performance
    const performanceData = [];
    let totalScoreSum = 0;
    let studentsWithScores = 0;
    let activeCount = 0;
    let totalCompletedUnits = 0;
    let totalUnits = 0;

    // Game analytics aggregation
    const gameDataMap = {};

    students.forEach((student) => {
      // Get student's progress data
      const userProgressKey = `userProgress_${student.id}`;
      const savedProgress = localStorage.getItem(userProgressKey);
      let progressData = null;

      if (savedProgress) {
        try {
          progressData = JSON.parse(savedProgress);
        } catch (e) {
          console.error('Error parsing progress data:', e);
        }
      }

      // Also check for global progress
      if (!progressData) {
        const globalProgress = localStorage.getItem('userProgress');
        if (globalProgress) {
          try {
            const parsed = JSON.parse(globalProgress);
            const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
            if (currentUser.email === student.email) {
              progressData = parsed;
            }
          } catch (e) {
            console.error('Error parsing global progress:', e);
          }
        }
      }

      const xp = progressData?.totalXP || student.xp || 0;
      const gamesPlayed = progressData?.gamesPlayed || 0;
      const gameProgress = progressData?.gameProgress || {};
      const quizScores = progressData?.quizScores || {};
      const chapterProgress = progressData?.chapterProgress || {};

      // Calculate average score from quiz scores
      let avgScore = 0;
      if (Object.keys(quizScores).length > 0) {
        const scores = Object.values(quizScores);
        const totalPercentage = scores.reduce((sum, q) => sum + (q.percentage || 0), 0);
        avgScore = Math.round(totalPercentage / scores.length);
      }

      // Count completed units
      const completedUnits = Object.values(chapterProgress).filter((completed) => completed).length;
      const totalChapters = Object.keys(chapterProgress).length || 1;
      totalCompletedUnits += completedUnits;
      totalUnits += totalChapters;

      // Add to performance data
      if (xp > 0 || gamesPlayed > 0 || avgScore > 0) {
        activeCount++;
      }

      if (avgScore > 0) {
        totalScoreSum += avgScore;
        studentsWithScores++;
      }

      performanceData.push({
        id: student.id,
        name: student.name,
        avgScore: avgScore,
        gamesPlayed: gamesPlayed,
        xp: xp,
      });

      // Aggregate game data
      Object.entries(gameProgress).forEach(([gameId, gameData]) => {
        const gameName = gameId.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
        if (!gameDataMap[gameName]) {
          gameDataMap[gameName] = {
            game: gameName,
            plays: 0,
            totalScore: 0,
            scoreCount: 0,
            completedCount: 0,
            totalStudents: 0,
          };
        }
        gameDataMap[gameName].plays += gameData.plays || 0;
        if (gameData.bestScore) {
          gameDataMap[gameName].totalScore += gameData.bestScore;
          gameDataMap[gameName].scoreCount++;
        }
        if (gameData.currentLevel && gameData.currentLevel > 1) {
          gameDataMap[gameName].completedCount++;
        }
        gameDataMap[gameName].totalStudents++;
      });
    });

    // Calculate class-level statistics
    const avgPerformance = studentsWithScores > 0 ? Math.round(totalScoreSum / studentsWithScores) : 0;
    const completionRate = totalUnits > 0 ? Math.round((totalCompletedUnits / totalUnits) * 100) : 0;

    setClassStats({
      avgPerformance: avgPerformance,
      totalStudents: students.length,
      activeStudents: activeCount,
      completionRate: completionRate,
    });

    // Sort students by XP (descending)
    performanceData.sort((a, b) => b.xp - a.xp);
    setStudentPerformance(performanceData);

    // Process game analytics
    const gameAnalyticsData = Object.values(gameDataMap).map((game) => {
      const avgScore = game.scoreCount > 0 ? Math.round(game.totalScore / game.scoreCount) : 0;
      const completion = game.totalStudents > 0 ? Math.round((game.completedCount / game.totalStudents) * 100) : 0;
      return {
        game: game.game,
        plays: game.plays,
        avgScore: avgScore,
        completion: completion,
      };
    });

    // Sort games by plays (descending)
    gameAnalyticsData.sort((a, b) => b.plays - a.plays);
    setGameAnalytics(gameAnalyticsData);
  };

  return (
    <div className="analytics-page">
      <h1>Analytics</h1>

      <div className="analytics-sections">
        <div className="analytics-section">
          <h2>
            <FaUsers /> Student Performance
          </h2>
          <div className="performance-table">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Avg. Score</th>
                  <th>Games Played</th>
                  <th>Total XP</th>
                </tr>
              </thead>
              <tbody>
                {studentPerformance.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                      No student performance data available yet
                    </td>
                  </tr>
                ) : (
                  studentPerformance.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.avgScore > 0 ? `${student.avgScore}%` : 'N/A'}</td>
                      <td>{student.gamesPlayed}</td>
                      <td>{student.xp.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="analytics-section">
          <h2>
            <FaChartBar /> Class-Level Reports
          </h2>
          <div className="class-stats">
            <div className="stat-card">
              <h3>Average Performance</h3>
              <p className="stat-value">{classStats.avgPerformance}%</p>
            </div>
            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-value">{classStats.totalStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Active Students</h3>
              <p className="stat-value">{classStats.activeStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Completion Rate</h3>
              <p className="stat-value">{classStats.completionRate}%</p>
            </div>
          </div>
        </div>

        <div className="analytics-section">
          <h2>
            <FaGamepad /> Game Analytics
          </h2>
          <div className="game-analytics-list">
            {gameAnalytics.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                No game analytics data available yet
              </div>
            ) : (
              gameAnalytics.map((game, idx) => (
                <div key={idx} className="game-analytics-card">
                  <h3>{game.game}</h3>
                  <div className="analytics-metrics">
                    <div className="metric">
                      <span className="metric-label">Total Plays</span>
                      <span className="metric-value">{game.plays}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Avg. Score</span>
                      <span className="metric-value">{game.avgScore > 0 ? game.avgScore.toLocaleString() : 'N/A'}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Completion</span>
                      <span className="metric-value">{game.completion}%</span>
                    </div>
                  </div>
                  <div className="completion-bar">
                    <div 
                      className="completion-fill" 
                      style={{ width: `${game.completion}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

