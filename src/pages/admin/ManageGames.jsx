import { useState, useEffect } from 'react';
import { FaGamepad, FaEdit, FaTrash, FaPlus, FaTimes, FaSave } from 'react-icons/fa';
import './ManageGames.css';

const GAMES_STORAGE_KEY = 'greenquest_games';

const ManageGames = () => {
  const [games, setGames] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    difficulty: 'Medium',
  });

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = () => {
    const savedGames = localStorage.getItem(GAMES_STORAGE_KEY);
    if (savedGames) {
      try {
        setGames(JSON.parse(savedGames));
      } catch (e) {
        console.error('Error loading games:', e);
        setGames([]);
      }
    } else {
      // Initialize with default games
      const defaultGames = [
        { id: Date.now().toString(), name: 'Resource Tycoon', description: 'Manage resources sustainably', difficulty: 'Medium', plays: 0 },
        { id: (Date.now() + 1).toString(), name: 'Pollution Lab', description: 'Identify and solve pollution problems', difficulty: 'Easy', plays: 0 },
        { id: (Date.now() + 2).toString(), name: 'Ecosystem Builder', description: 'Create balanced ecosystems', difficulty: 'Hard', plays: 0 },
      ];
      setGames(defaultGames);
      localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(defaultGames));
    }
  };

  const saveGames = (gamesList) => {
    localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(gamesList));
    setGames(gamesList);
  };

  const handleAdd = () => {
    setFormData({ name: '', description: '', difficulty: 'Medium' });
    setShowAddModal(true);
  };

  const handleEdit = (game) => {
    setFormData({
      name: game.name,
      description: game.description,
      difficulty: game.difficulty,
    });
    setEditingId(game.id);
  };

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      // Update existing game
      const updatedGames = games.map((game) =>
        game.id === editingId
          ? { ...game, ...formData }
          : game
      );
      saveGames(updatedGames);
      setEditingId(null);
      alert('Game updated successfully!');
    } else {
      // Add new game
      const newGame = {
        id: Date.now().toString(),
        ...formData,
        plays: 0,
      };
      saveGames([...games, newGame]);
      setShowAddModal(false);
      alert('Game added successfully!');
    }
    setFormData({ name: '', description: '', difficulty: 'Medium' });
  };

  const handleCancel = () => {
    setShowAddModal(false);
    setEditingId(null);
    setFormData({ name: '', description: '', difficulty: 'Medium' });
  };

  const handleDelete = (game) => {
    setDeleteConfirm(game);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      const updatedGames = games.filter((game) => game.id !== deleteConfirm.id);
      saveGames(updatedGames);
      setDeleteConfirm(null);
      alert('Game deleted successfully!');
    }
  };

  const getTotalPlays = (gameName) => {
    // Calculate total plays from all student progress data
    const allUsers = JSON.parse(localStorage.getItem('greenquest_users') || '[]');
    let totalPlays = 0;
    
    allUsers.forEach((user) => {
      if (user.role === 'student') {
        const userProgressKey = `userProgress_${user.id}`;
        const savedProgress = localStorage.getItem(userProgressKey);
        if (savedProgress) {
          try {
            const progressData = JSON.parse(savedProgress);
            const gameProgress = progressData.gameProgress || {};
            const gameKey = gameName.toLowerCase().replace(/\s+/g, '-');
            if (gameProgress[gameKey]) {
              totalPlays += gameProgress[gameKey].plays || 0;
            }
          } catch (e) {
            console.error('Error parsing progress:', e);
          }
        }
      }
    });
    
    return totalPlays;
  };

  return (
    <div className="manage-games">
      <div className="page-header">
        <h1>Manage Game Content</h1>
        <button className="add-btn" onClick={handleAdd}>
          <FaPlus /> Add Game
        </button>
      </div>

      <div className="games-grid">
        {games.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
            No games found. Click "Add Game" to create one.
          </div>
        ) : (
          games.map((game) => (
            <div key={game.id} className="game-card">
              <div className="game-header">
                <FaGamepad className="game-icon" />
                <div>
                  <h3>{game.name}</h3>
                  <span className="difficulty-badge">{game.difficulty}</span>
                </div>
              </div>
              <p className="game-description">{game.description}</p>
              <div className="game-stats">
                <span>Total Plays: {getTotalPlays(game.name).toLocaleString()}</span>
              </div>
              <div className="game-actions">
                <button className="edit-btn" onClick={() => handleEdit(game)}>
                  <FaEdit /> Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(game)}>
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingId) && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content game-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Game' : 'Add New Game'}</h3>
              <button className="close-btn" onClick={handleCancel}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Game Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                  placeholder="Enter game name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="form-input"
                  placeholder="Enter game description"
                  rows="3"
                  required
                />
              </div>
              <div className="form-group">
                <label>Difficulty *</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="form-input"
                  required
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleSave}>
                <FaSave /> {editingId ? 'Update' : 'Add'} Game
              </button>
              <button className="btn btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete the game <strong>{deleteConfirm.name}</strong>?</p>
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
    </div>
  );
};

export default ManageGames;

