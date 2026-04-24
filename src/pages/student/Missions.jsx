import { FaTrophy, FaFire, FaCalendarAlt } from 'react-icons/fa';
import './Missions.css';

const Missions = () => {
  const dailyMissions = [
    { id: 1, title: 'Identify 3 pollution sources', reward: '20 XP', completed: false },
    { id: 2, title: 'Complete Resource Tycoon Level 3', reward: '50 XP', completed: false },
    { id: 3, title: 'Watch 2 video lessons', reward: '30 XP', completed: true },
  ];

  const weeklyChallenges = [
    { id: 1, title: 'Plant 1 tree 🌱', reward: '100 XP', progress: 0, target: 1 },
    { id: 2, title: 'Complete 5 quizzes', reward: '150 XP', progress: 3, target: 5 },
    { id: 3, title: 'Reach top 10 in leaderboard', reward: '200 XP', progress: 0, target: 1 },
  ];

  const streaks = {
    current: 5,
    longest: 12,
  };

  return (
    <div className="missions-page">
      <h1>Missions & Challenges</h1>
      
      <div className="streak-section">
        <div className="streak-card">
          <FaFire className="streak-icon" />
          <div>
            <h2>Current Streak</h2>
            <p className="streak-count">{streaks.current} days 🔥</p>
            <span className="streak-record">Longest: {streaks.longest} days</span>
          </div>
        </div>
      </div>

      <div className="missions-section">
        <h2>
          <FaCalendarAlt /> Daily Missions
        </h2>
        <div className="missions-grid">
          {dailyMissions.map((mission) => (
            <div key={mission.id} className={`mission-card ${mission.completed ? 'completed' : ''}`}>
              <div className="mission-header">
                <h3>{mission.title}</h3>
                {mission.completed && <span className="completed-badge">✓ Completed</span>}
              </div>
              <div className="mission-footer">
                <span className="mission-reward">Reward: {mission.reward}</span>
                <button className="mission-btn" disabled={mission.completed}>
                  {mission.completed ? 'Completed' : 'Start Mission'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="challenges-section">
        <h2>
          <FaTrophy /> Weekly Challenges
        </h2>
        <div className="challenges-grid">
          {weeklyChallenges.map((challenge) => {
            const progressPercent = (challenge.progress / challenge.target) * 100;
            return (
              <div key={challenge.id} className="challenge-card">
                <h3>{challenge.title}</h3>
                <div className="challenge-progress">
                  <div className="progress-info">
                    <span>Progress: {challenge.progress}/{challenge.target}</span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
                <div className="challenge-footer">
                  <span className="challenge-reward">Reward: {challenge.reward}</span>
                  <button className="challenge-btn">Join Challenge</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Missions;

