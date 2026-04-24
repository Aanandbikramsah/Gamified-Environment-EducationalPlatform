import GameCard from '../../components/UI/GameCard';
import { games } from '../../data/games';
import { useProgress } from '../../contexts/ProgressContext';
import './PlayGames.css';

const PlayGames = () => {
  const { getGameProgress } = useProgress();

  const gamesWithProgress = games.map(game => ({
    ...game,
    progress: getGameProgress(game.id),
  }));

  return (
    <div className="play-games">
      <div className="games-header">
        <h1>Play Games</h1>
        <p>Choose a game to start learning about environmental science</p>
      </div>
      <div className="games-grid">
        {gamesWithProgress.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default PlayGames;

