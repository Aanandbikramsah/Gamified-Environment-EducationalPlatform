import { useState } from 'react';
import { FaProjectDiagram, FaUsers, FaCalendarAlt } from 'react-icons/fa';
import './CreateProjects.css';

const CreateProjects = () => {
  const [projects, setProjects] = useState([
    { id: 1, name: 'School Cleaning Drive', participants: 45, status: 'Active', startDate: '2024-01-10' },
    { id: 2, name: 'Tree Plantation', participants: 60, status: 'Active', startDate: '2024-01-15' },
    { id: 3, name: 'Plastic Collection', participants: 38, status: 'Completed', startDate: '2023-12-20' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    type: 'cleaning',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = {
      id: Date.now(),
      ...formData,
      participants: 0,
      status: 'Active',
    };
    setProjects([...projects, newProject]);
    setShowForm(false);
    setFormData({ name: '', description: '', startDate: '', endDate: '', type: 'cleaning' });
  };

  return (
    <div className="create-projects">
      <div className="page-header">
        <h1>Create Environmental Projects</h1>
        <button onClick={() => setShowForm(!showForm)} className="create-btn">
          <FaProjectDiagram /> Create New Project
        </button>
      </div>

      {showForm && (
        <div className="project-form-container">
          <form onSubmit={handleSubmit} className="project-form">
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-input"
                rows="4"
                required
              ></textarea>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Project Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="form-input"
                required
              >
                <option value="cleaning">School Cleaning Drive</option>
                <option value="tree">Tree Plantation</option>
                <option value="plastic">Plastic Collection</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="submit-btn">Create Project</button>
              <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h3>{project.name}</h3>
              <span className={`status-badge ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>
            <div className="project-info">
              <div className="info-item">
                <FaUsers />
                <span>{project.participants} participants</span>
              </div>
              <div className="info-item">
                <FaCalendarAlt />
                <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="project-actions">
              <button className="view-btn">View Details</button>
              <button className="track-btn">Track Progress</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateProjects;

