import { FaTrophy, FaMedal, FaAward } from 'react-icons/fa';
import './Leaderboard.css';

const Leaderboard = () => {
  const classLeaderboard = [
    { rank: 1, name: 'Priya', xp: 3200, badge: '🥇' },
    { rank: 2, name: 'Rahul', xp: 2950, badge: '🥈' },
    { rank: 3, name: 'Anjali', xp: 2800, badge: '🥉' },
    { rank: 4, name: 'Vikas', xp: 2450, badge: '', isYou: true },
    { rank: 5, name: 'Sneha', xp: 2200, badge: '' },
    { rank: 6, name: 'Arjun', xp: 2100, badge: '' },
    { rank: 7, name: 'Meera', xp: 1950, badge: '' },
    { rank: 8, name: 'Karan', xp: 1800, badge: '' },
  ];

  const schoolLeaderboard = [
    { rank: 1, name: 'Green Valley School', xp: 45000, students: 120 },
    { rank: 2, name: 'Eco Warriors Academy', xp: 42000, students: 110 },
    { rank: 3, name: 'Your School', xp: 38000, students: 100, isYou: true },
  ];

  return (
    <div className="leaderboard-page">
      <h1>Leaderboards</h1>
      
      <div className="leaderboard-tabs">
        <button className="tab active">Class</button>
        <button className="tab">School</button>
        <button className="tab">National</button>
      </div>

      <div className="leaderboard-section">
        <h2>Class Leaderboard</h2>
        <div className="leaderboard-card">
          <div className="leaderboard-header-row">
            <span>Rank</span>
            <span>Name</span>
            <span>XP</span>
            <span>Achievement</span>
          </div>
          <div className="leaderboard-list">
            {classLeaderboard.map((entry) => (
              <div key={entry.rank} className={`leaderboard-row ${entry.isYou ? 'you' : ''}`}>
                <span className="rank">
                  {entry.badge || `#${entry.rank}`}
                </span>
                <span className="name">
                  {entry.name}
                  {entry.isYou && <span className="you-badge">You</span>}
                </span>
                <span className="xp">{entry.xp.toLocaleString()} XP</span>
                <span className="achievement">
                  {entry.rank <= 3 ? (
                    <FaTrophy style={{ color: entry.rank === 1 ? '#fbbf24' : entry.rank === 2 ? '#94a3b8' : '#cd7f32' }} />
                  ) : (
                    '-'
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="leaderboard-section">
        <h2>School Leaderboard</h2>
        <div className="leaderboard-card">
          <div className="leaderboard-header-row">
            <span>Rank</span>
            <span>School</span>
            <span>Total XP</span>
            <span>Students</span>
          </div>
          <div className="leaderboard-list">
            {schoolLeaderboard.map((entry) => (
              <div key={entry.rank} className={`leaderboard-row ${entry.isYou ? 'you' : ''}`}>
                <span className="rank">#{entry.rank}</span>
                <span className="name">
                  {entry.name}
                  {entry.isYou && <span className="you-badge">Your School</span>}
                </span>
                <span className="xp">{entry.xp.toLocaleString()} XP</span>
                <span className="achievement">{entry.students} students</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rewards-section">
        <h2>Rewards</h2>
        <div className="rewards-grid">
          <div className="reward-card">
            <FaMedal className="reward-icon" style={{ color: '#fbbf24' }} />
            <h3>Top Performer</h3>
            <p>Reach top 3 in class leaderboard</p>
          </div>
          <div className="reward-card">
            <FaAward className="reward-icon" style={{ color: '#8b5cf6' }} />
            <h3>Consistency Champion</h3>
            <p>Maintain 30-day streak</p>
          </div>
          <div className="reward-card">
            <FaTrophy className="reward-icon" style={{ color: '#10b981' }} />
            <h3>XP Master</h3>
            <p>Earn 10,000 XP</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;

