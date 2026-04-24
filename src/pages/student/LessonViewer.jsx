import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { chapters, getLessonById } from '../../data/chapters';
import { useProgress } from '../../contexts/ProgressContext';
import { FaPlay, FaCheck, FaArrowLeft } from 'react-icons/fa';
import { useState } from 'react';
import './LessonViewer.css';

const LessonViewer = () => {
  const { chapterId, lessonId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { completeLesson, addXP, saveQuizScore } = useProgress();
  const lessonType = location.state?.lessonType || 'video';
  
  const chapter = chapters.find(c => c.id === parseInt(chapterId));
  const lesson = chapter?.lessons.find(l => l.id === parseInt(lessonId));

  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  if (!chapter || !lesson) {
    return (
      <div className="lesson-viewer">
        <div className="error-message">Lesson not found</div>
      </div>
    );
  }

  const handleComplete = () => {
    completeLesson(parseInt(chapterId), parseInt(lessonId));
    addXP(10);
    navigate(`/student/courses`);
  };

  const handleQuizSubmit = () => {
    if (!lesson.questions) return;
    
    let correct = 0;
    lesson.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        correct++;
      }
    });

    const score = correct;
    const total = lesson.questions.length;
    setQuizScore(score);
    setQuizSubmitted(true);
    saveQuizScore(lesson.id, score, total);
    
    if (score === total) {
      completeLesson(parseInt(chapterId), parseInt(lessonId));
      addXP(20);
    } else {
      addXP(10);
    }
  };

  return (
    <div className="lesson-viewer">
      <button onClick={() => navigate('/student/courses')} className="back-btn">
        <FaArrowLeft /> Back to Courses
      </button>

      <div className="lesson-header">
        <h1>{lesson.title}</h1>
        <p className="lesson-meta">
          Chapter {chapter.order}: {chapter.title} • {lesson.duration}
        </p>
      </div>

      <div className="lesson-content">
        {lessonType === 'video' && (
          <div className="video-player">
            <div className="video-placeholder">
              <FaPlay className="play-icon" />
              <p>Video: {lesson.title}</p>
              <p className="video-description">{lesson.description}</p>
              <button onClick={handleComplete} className="complete-btn">
                Mark as Complete
              </button>
            </div>
          </div>
        )}

        {lessonType === 'notes' && (
          <div className="notes-content">
            <div className="markdown-content">
              {lesson.content.split('\n').map((line, idx) => {
                if (line.startsWith('# ')) {
                  return <h1 key={idx}>{line.substring(2)}</h1>;
                } else if (line.startsWith('## ')) {
                  return <h2 key={idx}>{line.substring(3)}</h2>;
                } else if (line.startsWith('### ')) {
                  return <h3 key={idx}>{line.substring(4)}</h3>;
                } else if (line.startsWith('- **')) {
                  const parts = line.substring(4).split('**: ');
                  return (
                    <li key={idx}>
                      <strong>{parts[0]}</strong>: {parts[1]}
                    </li>
                  );
                } else if (line.startsWith('- ')) {
                  return <li key={idx}>{line.substring(2)}</li>;
                } else if (line.trim() === '') {
                  return <br key={idx} />;
                } else {
                  return <p key={idx}>{line}</p>;
                }
              })}
            </div>
            <button onClick={handleComplete} className="complete-btn">
              <FaCheck /> Mark as Complete
            </button>
          </div>
        )}

        {lessonType === 'quiz' && lesson.questions && (
          <div className="quiz-content">
            {lesson.questions.map((question, qIdx) => (
              <div key={question.id} className="question-card">
                <h3>Question {qIdx + 1}: {question.question}</h3>
                <div className="options-list">
                  {question.options.map((option, oIdx) => {
                    const isSelected = quizAnswers[question.id] === oIdx;
                    const isCorrect = oIdx === question.correct;
                    const showAnswer = quizSubmitted;

                    return (
                      <button
                        key={oIdx}
                        onClick={() => !quizSubmitted && setQuizAnswers({...quizAnswers, [question.id]: oIdx})}
                        disabled={quizSubmitted}
                        className={`option-btn ${
                          showAnswer && isCorrect ? 'correct' : ''
                        } ${
                          showAnswer && isSelected && !isCorrect ? 'incorrect' : ''
                        } ${isSelected ? 'selected' : ''}`}
                      >
                        {option}
                        {showAnswer && isCorrect && <FaCheck className="check-icon" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {!quizSubmitted ? (
              <button onClick={handleQuizSubmit} className="submit-quiz-btn">
                Submit Quiz
              </button>
            ) : (
              <div className="quiz-result">
                <h2>Quiz Result: {quizScore}/{lesson.questions.length}</h2>
                <p>
                  {quizScore === lesson.questions.length
                    ? 'Perfect! You got all questions correct! 🎉'
                    : `You got ${quizScore} out of ${lesson.questions.length} questions correct.`}
                </p>
                <button onClick={() => navigate('/student/courses')} className="complete-btn">
                  Continue Learning
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonViewer;

