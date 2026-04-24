import { FaUsers, FaUpload, FaProjectDiagram, FaChartBar } from 'react-icons/fa';
import StatCard from '../../components/UI/StatCard';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
  const stats = [
    { icon: FaUsers, title: 'Total Students', value: '145', color: '#3b82f6' },
    { icon: FaUpload, title: 'Content Uploaded', value: '28', color: '#10b981' },
    { icon: FaProjectDiagram, title: 'Active Projects', value: '5', color: '#f59e0b' },
    { icon: FaChartBar, title: 'Avg. Performance', value: '78%', color: '#8b5cf6' },
  ];

  const recentStudents = [
    { name: 'Priya', lastActive: '2 hours ago', progress: 85 },
    { name: 'Rahul', lastActive: '5 hours ago', progress: 72 },
    { name: 'Anjali', lastActive: '1 day ago', progress: 90 },
  ];

  const recentProjects = [
    { name: 'School Cleaning Drive', participants: 45, status: 'Active' },
    { name: 'Tree Plantation', participants: 60, status: 'Active' },
    { name: 'Plastic Collection', participants: 38, status: 'Completed' },
  ];

  return (
    <div className="teacher-dashboard">
      <h1>Teacher Dashboard</h1>
      
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      <div className="dashboard-content">
        <div className="content-section">
          <h2>Recent Student Activity</h2>
          <div className="students-list">
            {recentStudents.map((student, idx) => (
              <div key={idx} className="student-item">
                <div>
                  <h3>{student.name}</h3>
                  <p>Last active: {student.lastActive}</p>
                </div>
                <div className="student-progress">
                  <span>{student.progress}%</span>
                  <div className="progress-bar-small">
                    <div className="progress-fill-small" style={{ width: `${student.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-section">
          <h2>Active Projects</h2>
          <div className="projects-list">
            {recentProjects.map((project, idx) => (
              <div key={idx} className="project-item">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.participants} participants</p>
                </div>
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;

