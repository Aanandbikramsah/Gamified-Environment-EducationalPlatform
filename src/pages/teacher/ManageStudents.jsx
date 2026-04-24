import { useState, useEffect } from 'react';
import { 
  FaSearch, FaEye, FaEdit, FaTrash, FaTimes, FaSave,
  FaTrophy, FaMedal, FaBook, FaGamepad, FaFire, FaChartLine,
  FaCalendar, FaUser, FaEnvelope, FaGraduationCap, FaAward
} from 'react-icons/fa';
import { getAllUsers, updateUser, deleteUser } from '../../utils/userStorage';
import { useAuth } from '../../contexts/AuthContext';
import './ManageStudents.css';

const ManageStudents = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', class: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);

  useEffect(() => {
    loadStudents();
  }, [user]);

  useEffect(() => {
    if (searchTerm) {
      const filtered = students.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.class?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [searchTerm, students]);

  const loadStudents = () => {
    const allUsers = getAllUsers();
    // Filter students by the logged-in teacher's school
    const teacherSchool = user?.school || '';
    const studentUsers = allUsers.filter(
      (u) => u.role === 'student' && (teacherSchool ? u.school === teacherSchool : true)
    );
    setStudents(studentUsers);
    setFilteredStudents(studentUsers);
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditForm({
      name: student.name || '',
      email: student.email || '',
      class: student.class || '',
    });
  };

  const handleSave = () => {
    if (!editForm.name || !editForm.email) {
      alert('Please fill in all required fields');
      return;
    }

    const result = updateUser(editingId, {
      name: editForm.name,
      email: editForm.email,
      class: editForm.class,
    });

    if (result.success) {
      loadStudents();
      setEditingId(null);
      setEditForm({ name: '', email: '', class: '' });
      alert('Student updated successfully!');
    } else {
      alert(result.message || 'Failed to update student');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ name: '', email: '', class: '' });
  };

  const handleDelete = (student) => {
    setDeleteConfirm(student);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      const result = deleteUser(deleteConfirm.id);
      if (result.success) {
        loadStudents();
        setDeleteConfirm(null);
        alert('Student deleted successfully!');
      } else {
        alert(result.message || 'Failed to delete student');
      }
    }
  };

  const handleView = (student) => {
    // Get student's progress data from localStorage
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
    
    // Also check for global progress (if stored by user email)
    if (!progressData) {
      const globalProgress = localStorage.getItem('userProgress');
      if (globalProgress) {
        try {
          const parsed = JSON.parse(globalProgress);
          // If current user matches, use this progress
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          if (currentUser.email === student.email) {
            progressData = parsed;
          }
        } catch (e) {
          console.error('Error parsing global progress:', e);
        }
      }
    }
    
    setViewStudent({
      ...student,
      progressData: progressData || {
        totalXP: student.xp || 0,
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
      },
    });
  };

  return (
    <div className="manage-students">
      <div className="page-header">
        <h1>Manage Students</h1>
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="students-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Class</th>
              <th>XP</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                  No students found
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  {editingId === student.id ? (
                    <>
                      <td>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="edit-input"
                        />
                      </td>
                      <td>
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="edit-input"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editForm.class}
                          onChange={(e) => setEditForm({ ...editForm, class: e.target.value })}
                          className="edit-input"
                          placeholder="Class"
                        />
                      </td>
                      <td>{student.xp?.toLocaleString() || 0}</td>
                      <td>
                        <div className="progress-cell">
                          <span>{student.progress || 0}%</span>
                          <div className="progress-bar-cell">
                            <div
                              className="progress-fill-cell"
                              style={{ width: `${student.progress || 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn save" onClick={handleSave}>
                            <FaSave /> Save
                          </button>
                          <button className="action-btn cancel" onClick={handleCancel}>
                            <FaTimes /> Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.class || 'N/A'}</td>
                      <td>{student.xp?.toLocaleString() || 0}</td>
                      <td>
                        <div className="progress-cell">
                          <span>{student.progress || 0}%</span>
                          <div className="progress-bar-cell">
                            <div
                              className="progress-fill-cell"
                              style={{ width: `${student.progress || 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn view" onClick={() => handleView(student)}>
                            <FaEye /> View
                          </button>
                          <button className="action-btn edit" onClick={() => handleEdit(student)}>
                            <FaEdit /> Edit
                          </button>
                          <button
                            className="action-btn delete"
                            onClick={() => handleDelete(student)}
                          >
                            <FaTrash /> Delete
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete student <strong>{deleteConfirm.name}</strong>?</p>
            <p className="warning-text">This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="btn btn-danger" onClick={confirmDelete}>
                Delete
              </button>
              <button className="btn btn-cancel" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {viewStudent && (
        <div className="modal-overlay" onClick={() => setViewStudent(null)}>
          <div className="modal-content view-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Student Complete Details</h3>
              <button className="close-btn" onClick={() => setViewStudent(null)}>
                <FaTimes />
              </button>
            </div>
            
            <div className="student-view-content">
              {/* Basic Information Section */}
              <div className="detail-section">
                <h4 className="section-title">
                  <FaUser /> Basic Information
                </h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <FaUser className="detail-icon" />
                    <div>
                      <strong>Name</strong>
                      <span>{viewStudent.name}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaEnvelope className="detail-icon" />
                    <div>
                      <strong>Email</strong>
                      <span>{viewStudent.email}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaGraduationCap className="detail-icon" />
                    <div>
                      <strong>Class</strong>
                      <span>{viewStudent.class || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaCalendar className="detail-icon" />
                    <div>
                      <strong>Registered</strong>
                      <span>
                        {viewStudent.registeredAt
                          ? new Date(viewStudent.registeredAt).toLocaleDateString()
                          : 'N/A'}
                      </span>
                    </div>
                  </div>
                  {viewStudent.updatedAt && (
                    <div className="detail-item">
                      <FaCalendar className="detail-icon" />
                      <div>
                        <strong>Last Updated</strong>
                        <span>{new Date(viewStudent.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress & Statistics Section */}
              <div className="detail-section">
                <h4 className="section-title">
                  <FaChartLine /> Progress & Statistics
                </h4>
                <div className="stats-grid">
                  <div className="stat-card">
                    <FaTrophy className="stat-icon" style={{ color: '#f59e0b' }} />
                    <div>
                      <strong>Total XP</strong>
                      <span>{(viewStudent.progressData?.totalXP || viewStudent.xp || 0).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaMedal className="stat-icon" style={{ color: '#8b5cf6' }} />
                    <div>
                      <strong>Badges</strong>
                      <span>{(viewStudent.progressData?.badges?.length || 0).toString()}</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaBook className="stat-icon" style={{ color: '#3b82f6' }} />
                    <div>
                      <strong>Units Completed</strong>
                      <span>{(viewStudent.progressData?.unitsCompleted || 0).toString()}</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaGamepad className="stat-icon" style={{ color: '#10b981' }} />
                    <div>
                      <strong>Games Played</strong>
                      <span>{(viewStudent.progressData?.gamesPlayed || 0).toString()}</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaFire className="stat-icon" style={{ color: '#ef4444' }} />
                    <div>
                      <strong>Current Streak</strong>
                      <span>{(viewStudent.progressData?.currentStreak || 0).toString()} days</span>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaAward className="stat-icon" style={{ color: '#f59e0b' }} />
                    <div>
                      <strong>Longest Streak</strong>
                      <span>{(viewStudent.progressData?.longestStreak || 0).toString()} days</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges Section */}
              {viewStudent.progressData?.badges && viewStudent.progressData.badges.length > 0 && (
                <div className="detail-section">
                  <h4 className="section-title">
                    <FaMedal /> Badges Earned
                  </h4>
                  <div className="badges-list">
                    {viewStudent.progressData.badges.map((badge, idx) => (
                      <div key={idx} className="badge-item">
                        <FaMedal className="badge-icon" />
                        <span>{badge.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Game Progress Section */}
              {viewStudent.progressData?.gameProgress && 
               Object.keys(viewStudent.progressData.gameProgress).length > 0 && (
                <div className="detail-section">
                  <h4 className="section-title">
                    <FaGamepad /> Game Progress
                  </h4>
                  <div className="game-progress-list">
                    {Object.entries(viewStudent.progressData.gameProgress).map(([gameId, gameData]) => (
                      <div key={gameId} className="game-progress-item">
                        <div className="game-progress-header">
                          <strong>{gameId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</strong>
                          <span>Level {gameData.currentLevel || 1}</span>
                        </div>
                        <div className="game-progress-stats">
                          <span>Best Score: {gameData.bestScore?.toLocaleString() || 0}</span>
                          <span>Plays: {gameData.plays || 0}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quiz Scores Section */}
              {viewStudent.progressData?.quizScores && 
               Object.keys(viewStudent.progressData.quizScores).length > 0 && (
                <div className="detail-section">
                  <h4 className="section-title">
                    <FaBook /> Quiz Scores
                  </h4>
                  <div className="quiz-scores-list">
                    {Object.entries(viewStudent.progressData.quizScores).map(([quizId, quizData]) => (
                      <div key={quizId} className="quiz-score-item">
                        <div className="quiz-score-header">
                          <strong>{quizId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</strong>
                          <span className="score-badge">{quizData.percentage || 0}%</span>
                        </div>
                        <div className="quiz-score-details">
                          <span>Score: {quizData.score}/{quizData.totalQuestions}</span>
                          {quizData.date && (
                            <span>{new Date(quizData.date).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Chapter Progress Section */}
              {viewStudent.progressData?.chapterProgress && 
               Object.keys(viewStudent.progressData.chapterProgress).length > 0 && (
                <div className="detail-section">
                  <h4 className="section-title">
                    <FaBook /> Chapter Progress
                  </h4>
                  <div className="chapter-progress-list">
                    {Object.entries(viewStudent.progressData.chapterProgress).map(([chapterId, completed]) => (
                      <div key={chapterId} className="chapter-progress-item">
                        <span>{chapterId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className={completed ? 'completed' : 'incomplete'}>
                          {completed ? '✓ Completed' : '○ In Progress'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Last Active */}
              {viewStudent.progressData?.lastActiveDate && (
                <div className="detail-section">
                  <div className="last-active">
                    <FaCalendar className="detail-icon" />
                    <div>
                      <strong>Last Active</strong>
                      <span>{new Date(viewStudent.progressData.lastActiveDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => setViewStudent(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;

