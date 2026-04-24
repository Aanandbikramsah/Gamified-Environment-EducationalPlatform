import { useState } from 'react';
import { FaUpload, FaVideo, FaFileAlt, FaQuestionCircle } from 'react-icons/fa';
import './UploadContent.css';

const UploadContent = () => {
  const [contentType, setContentType] = useState('video');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Content uploaded successfully!');
  };

  return (
    <div className="upload-content">
      <h1>Upload Content</h1>

      <div className="content-tabs">
        <button 
          className={`tab ${contentType === 'video' ? 'active' : ''}`}
          onClick={() => setContentType('video')}
        >
          <FaVideo /> Video Lessons
        </button>
        <button 
          className={`tab ${contentType === 'quiz' ? 'active' : ''}`}
          onClick={() => setContentType('quiz')}
        >
          <FaQuestionCircle /> Quizzes
        </button>
        <button 
          className={`tab ${contentType === 'mission' ? 'active' : ''}`}
          onClick={() => setContentType('mission')}
        >
          <FaFileAlt /> Mission Tasks
        </button>
      </div>

      <div className="upload-form-container">
        <form onSubmit={handleSubmit} className="upload-form">
          {contentType === 'video' && (
            <>
              <div className="form-group">
                <label>Lesson Title</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-input" rows="4" required></textarea>
              </div>
              <div className="form-group">
                <label>Unit</label>
                <select className="form-input" required>
                  <option>Select Unit</option>
                  <option>Introduction to Environmental Science</option>
                  <option>Pollution and Its Effects</option>
                  <option>Ecosystems and Biodiversity</option>
                </select>
              </div>
              <div className="form-group">
                <label>Upload Video</label>
                <div className="upload-area">
                  <FaUpload className="upload-icon" />
                  <p>Click to upload or drag and drop</p>
                  <input type="file" accept="video/*" className="file-input" required />
                </div>
              </div>
            </>
          )}

          {contentType === 'quiz' && (
            <>
              <div className="form-group">
                <label>Quiz Title</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label>Unit</label>
                <select className="form-input" required>
                  <option>Select Unit</option>
                  <option>Introduction to Environmental Science</option>
                  <option>Pollution and Its Effects</option>
                </select>
              </div>
              <div className="form-group">
                <label>Questions (JSON format)</label>
                <textarea className="form-input" rows="8" placeholder='[{"question": "...", "options": [...], "correct": 0}]' required></textarea>
              </div>
            </>
          )}

          {contentType === 'mission' && (
            <>
              <div className="form-group">
                <label>Mission Title</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-input" rows="4" required></textarea>
              </div>
              <div className="form-group">
                <label>XP Reward</label>
                <input type="number" className="form-input" required />
              </div>
              <div className="form-group">
                <label>Mission Type</label>
                <select className="form-input" required>
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Special</option>
                </select>
              </div>
            </>
          )}

          <button type="submit" className="submit-btn">
            <FaUpload /> Upload Content
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadContent;

