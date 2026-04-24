import { useNavigate } from 'react-router-dom';
import { FaPlay, FaFileAlt, FaQuestionCircle, FaGamepad } from 'react-icons/fa';
import { chapters } from '../../data/chapters';
import { useProgress } from '../../contexts/ProgressContext';
import './MyCourses.css';

const MyCourses = () => {
  const navigate = useNavigate();
  const { progress, getChapterProgress } = useProgress();

  const handleLessonClick = (chapterId, lessonId, lessonType) => {
    navigate(`/student/lessons/${chapterId}/${lessonId}`, {
      state: { lessonType }
    });
  };

  const handleGameClick = (gameId) => {
    navigate(`/student/games/${gameId}`);
  };

  return (
    <div className="my-courses">
      <h1>My Courses / Units</h1>
      <div className="units-grid">
        {chapters.map((chapter) => {
          const chapterProgress = getChapterProgress(chapter.id);
          const completedLessons = chapter.lessons.filter(lesson => 
            progress.lessonProgress[`${chapter.id}-${lesson.id}`]
          ).length;
          const totalLessons = chapter.lessons.length;
          const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

          return (
            <div key={chapter.id} className="unit-card">
              <div className="unit-header">
                <h2>Chapter {chapter.order}: {chapter.title}</h2>
                <span className="progress-badge">{progressPercent}% Complete</span>
              </div>
              <p className="unit-description">{chapter.description}</p>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <div className="lessons-list">
                <h3>Lessons ({completedLessons}/{totalLessons}):</h3>
                {chapter.lessons.map((lesson) => {
                  const isCompleted = progress.lessonProgress[`${chapter.id}-${lesson.id}`];
                  return (
                    <div key={lesson.id} className={`lesson-item ${isCompleted ? 'completed' : ''}`}>
                      {lesson.type === 'video' && <FaPlay className="lesson-icon" />}
                      {lesson.type === 'notes' && <FaFileAlt className="lesson-icon" />}
                      {lesson.type === 'quiz' && <FaQuestionCircle className="lesson-icon" />}
                      <div className="lesson-info">
                        <span className="lesson-title">{lesson.title}</span>
                        <span className="lesson-duration">{lesson.duration}</span>
                        {isCompleted && <span className="completed-badge">✓ Completed</span>}
                      </div>
                      <button 
                        className="lesson-btn"
                        onClick={() => handleLessonClick(chapter.id, lesson.id, lesson.type)}
                      >
                        {isCompleted ? 'Review' : 'Start'}
                      </button>
                    </div>
                  );
                })}
                <div className="game-link">
                  <FaGamepad className="game-icon" />
                  <span>Practice Game: {chapter.game}</span>
                  <button 
                    className="game-btn"
                    onClick={() => handleGameClick(chapter.game)}
                  >
                    Play Game
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyCourses;

