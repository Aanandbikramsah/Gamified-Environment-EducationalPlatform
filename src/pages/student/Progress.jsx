import { FaChartLine, FaTrophy, FaGamepad, FaBook } from 'react-icons/fa';
import './Progress.css';

const Progress = () => {
  const scoreHistory = [
    { date: '2024-01-15', game: 'Resource Tycoon', score: 2450 },
    { date: '2024-01-14', game: 'Pollution Lab', score: 1800 },
    { date: '2024-01-13', game: 'Ecosystem Builder', score: 3200 },
    { date: '2024-01-12', game: 'Resource Tycoon', score: 2100 },
    { date: '2024-01-11', game: 'Biodiversity Defender', score: 1950 },
  ];

  const gamePerformance = [
    { game: 'Resource Tycoon', avgScore: 2250, bestScore: 2800, plays: 12, level: 'Medium' },
    { game: 'Pollution Lab', avgScore: 1800, bestScore: 2100, plays: 8, level: 'Easy' },
    { game: 'Ecosystem Builder', avgScore: 3000, bestScore: 3500, plays: 15, level: 'Hard' },
    { game: 'Biodiversity Defender', avgScore: 1950, bestScore: 2400, plays: 10, level: 'Medium' },
  ];

  const recommendations = [
    { type: 'game', title: 'Try Pollution Lab', reason: 'Based on your progress, you should focus on pollution control' },
    { type: 'difficulty', title: 'Increase Difficulty', reason: 'You\'re ready for harder challenges in Resource Tycoon' },
    { type: 'unit', title: 'Review Climate Change Unit', reason: 'Your quiz scores suggest you need more practice' },
  ];

  return (
    <div className="progress-page">
      <h1>Progress & Analytics</h1>

      <div className="progress-stats">
        <div className="stat-box">
          <FaChartLine className="stat-icon" />
          <div>
            <h3>Overall Progress</h3>
            <p className="stat-value">68%</p>
          </div>
        </div>
        <div className="stat-box">
          <FaTrophy className="stat-icon" />
          <div>
            <h3>Total XP</h3>
            <p className="stat-value">12,450</p>
          </div>
        </div>
        <div className="stat-box">
          <FaGamepad className="stat-icon" />
          <div>
            <h3>Games Completed</h3>
            <p className="stat-value">24</p>
          </div>
        </div>
        <div className="stat-box">
          <FaBook className="stat-icon" />
          <div>
            <h3>Units Completed</h3>
            <p className="stat-value">8/12</p>
          </div>
        </div>
      </div>

      <div className="score-history-section">
        <h2>Score History</h2>
        <div className="score-history-card">
          <table className="score-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Game</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {scoreHistory.map((entry, idx) => (
                <tr key={idx}>
                  <td>{new Date(entry.date).toLocaleDateString()}</td>
                  <td>{entry.game}</td>
                  <td className="score-value">{entry.score.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="game-performance-section">
        <h2>Game Performance</h2>
        <div className="performance-grid">
          {gamePerformance.map((game, idx) => (
            <div key={idx} className="performance-card">
              <h3>{game.game}</h3>
              <div className="performance-stats">
                <div className="perf-stat">
                  <span className="perf-label">Average Score</span>
                  <span className="perf-value">{game.avgScore.toLocaleString()}</span>
                </div>
                <div className="perf-stat">
                  <span className="perf-label">Best Score</span>
                  <span className="perf-value">{game.bestScore.toLocaleString()}</span>
                </div>
                <div className="perf-stat">
                  <span className="perf-label">Plays</span>
                  <span className="perf-value">{game.plays}</span>
                </div>
                <div className="perf-stat">
                  <span className="perf-label">Difficulty</span>
                  <span className="perf-value">{game.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="difficulty-section">
        <h2>Adaptive Difficulty Level</h2>
        <div className="difficulty-card">
          <div className="difficulty-info">
            <h3>Current Recommended Difficulty</h3>
            <p className="difficulty-level">Medium → Hard</p>
            <p className="difficulty-desc">
              Based on your performance, you're ready to take on more challenging levels.
              Your average scores and completion rates suggest you can handle harder content.
            </p>
          </div>
          <div className="difficulty-chart">
            <div className="difficulty-bar">
              <div className="difficulty-fill" style={{ width: '70%' }}></div>
            </div>
            <div className="difficulty-labels">
              <span>Easy</span>
              <span>Medium</span>
              <span>Hard</span>
            </div>
          </div>
        </div>
      </div>

      <div className="recommendations-section">
        <h2>AI-Based Recommendations</h2>
        <div className="recommendations-grid">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="recommendation-card">
              <div className="rec-icon">
                {rec.type === 'game' && <FaGamepad />}
                {rec.type === 'difficulty' && <FaChartLine />}
                {rec.type === 'unit' && <FaBook />}
              </div>
              <h3>{rec.title}</h3>
              <p>{rec.reason}</p>
              <button className="rec-btn">Take Action →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;

