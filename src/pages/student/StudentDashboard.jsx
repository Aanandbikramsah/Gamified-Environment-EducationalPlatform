import { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useProgress } from '../../contexts/ProgressContext';
import StatCard from '../../components/UI/StatCard';
import GameCard from '../../components/UI/GameCard';
import { games } from '../../data/games';
import { 
  FaTrophy, FaMedal, FaBook, FaGamepad, 
  FaFire, FaChartLine, FaAward, FaBell
} from 'react-icons/fa';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { progress, updateStreak, getGameProgress } = useProgress();
  
  // Update streak on mount
  useEffect(() => {
    updateStreak();
  }, []);

  const stats = [
    { icon: FaTrophy, title: 'Total XP Earned', value: progress.totalXP.toLocaleString(), color: '#f59e0b' },
    { icon: FaMedal, title: 'Badges Unlocked', value: progress.badges.length.toString(), color: '#8b5cf6' },
    { icon: FaBook, title: 'Units Completed', value: progress.unitsCompleted.toString(), color: '#3b82f6' },
    { icon: FaGamepad, title: 'Games Played', value: progress.gamesPlayed.toString(), color: '#10b981' },
  ];

  const gamesWithProgress = games.map(game => ({
    ...game,
    progress: getGameProgress(game.id),
  }));

  const missions = [
    { title: "Identify 3 pollution sources", reward: "20 XP", completed: false },
    { title: "Complete Resource Tycoon Level 3", reward: "50 XP", completed: false },
    { title: "Plant 1 tree 🌱", reward: "100 XP", completed: false },
  ];

  const leaderboard = [
    { rank: 1, name: 'Priya', xp: 3200 },
    { rank: 2, name: 'Rahul', xp: 2950 },
    { rank: 3, name: 'Anjali', xp: 2800 },
    { rank: 4, name: user?.name || 'You', xp: progress.totalXP, isYou: true },
    { rank: 5, name: 'Sneha', xp: 2200 },
  ];

  const analytics = {
    strong: ['Resource Management', 'Ecosystem Basics'],
    improve: ['Pollution Control', 'Environmental Laws'],
    suggested: ['Pollution Lab', 'Law Courtroom'],
  };

  return (
    <div className="student-dashboard">
      {/* Welcome Header */}
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome, {user?.name || 'Student'}! 🌿</h1>
          <p>Ready to level up your eco-skills today?</p>
        </div>
        <div className="header-stats">
          <div className="level-badge">
            <span>Level {Math.floor(progress.totalXP / 500) + 1}</span>
          </div>
          <div className="streak-badge">
            <FaFire /> Day {progress.currentStreak} streak
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Continue Learning */}
      <div className="continue-learning">
        <h2>Continue Learning</h2>
        <div className="continue-cards">
          <div className="continue-card">
            <FaGamepad className="continue-icon" />
            <div>
              <h3>Last Played: Resource Tycoon</h3>
              <p>Continue from Level 3</p>
            </div>
            <button className="continue-btn">Resume →</button>
          </div>
          <div className="continue-card">
            <FaBook className="continue-icon" />
            <div>
              <h3>Recommended: Pollution Control Unit</h3>
              <p>AI suggests this based on your progress</p>
            </div>
            <button className="continue-btn">Start →</button>
          </div>
        </div>
      </div>

      {/* Game Modules */}
      <div className="games-section">
        <h2>Game Modules</h2>
        <div className="games-grid">
          {gamesWithProgress.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>

      {/* Missions & Challenges */}
      <div className="missions-section">
        <h2>Missions & Challenges</h2>
        <div className="missions-grid">
          <div className="mission-card">
            <h3>Today's Mission</h3>
            <p>{missions[0].title}</p>
            <span className="mission-reward">Reward: {missions[0].reward}</span>
            <button className="mission-btn">Start Mission</button>
          </div>
          <div className="mission-card">
            <h3>Weekly Challenge</h3>
            <p>{missions[2].title}</p>
            <span className="mission-reward">Reward: {missions[2].reward}</span>
            <button className="mission-btn">Join Challenge</button>
          </div>
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="leaderboard-section">
        <h2>Leaderboard Preview</h2>
        <div className="leaderboard-card">
          <div className="leaderboard-header">
            <span>Class Leaderboard</span>
            <a href="/student/leaderboard" className="view-all">View Full →</a>
          </div>
          <div className="leaderboard-list">
            {leaderboard.map((entry) => (
              <div key={entry.rank} className={`leaderboard-item ${entry.isYou ? 'you' : ''}`}>
                <span className="rank">#{entry.rank}</span>
                <span className="name">{entry.name}</span>
                <span className="xp">{entry.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learning Analytics */}
      <div className="analytics-section">
        <h2>AI-Based Learning Insights</h2>
        <div className="analytics-grid">
          <div className="analytics-card">
            <FaChartLine className="analytics-icon" />
            <h3>Strong Areas</h3>
            <ul>
              {analytics.strong.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </div>
          <div className="analytics-card">
            <FaChartLine className="analytics-icon" />
            <h3>Areas to Improve</h3>
            <ul>
              {analytics.improve.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </div>
          <div className="analytics-card">
            <FaGamepad className="analytics-icon" />
            <h3>Suggested Games</h3>
            <ul>
              {analytics.suggested.map((game, idx) => (
                <li key={idx}>{game}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Certificates */}
      <div className="certificates-section">
        <h2>Certificates & Achievements</h2>
        <div className="certificates-grid">
          <div className="certificate-card">
            <FaAward className="certificate-icon" />
            <h3>Ecosystem Master</h3>
            <p>Completed Ecosystem Builder</p>
            <button className="download-btn">Download</button>
          </div>
          <div className="certificate-card">
            <FaAward className="certificate-icon" />
            <h3>Resource Manager</h3>
            <p>Completed Resource Tycoon</p>
            <button className="download-btn">Download</button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="notifications-section">
        <h2>Notifications</h2>
        <div className="notifications-list">
          <div className="notification-item">
            <FaBell className="notification-icon" />
            <div>
              <h4>New Contest: Eco Warrior Challenge</h4>
              <p>Join the monthly environmental challenge starting next week!</p>
            </div>
          </div>
          <div className="notification-item">
            <FaBell className="notification-icon" />
            <div>
              <h4>New Unit Unlocked: Climate Change</h4>
              <p>You've unlocked a new learning unit. Check it out!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

