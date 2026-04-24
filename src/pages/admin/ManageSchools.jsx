import { useState, useEffect } from 'react';
import { FaSchool, FaEdit, FaTrash, FaPlus, FaSearch } from 'react-icons/fa';
import { getAllUsers } from '../../utils/userStorage';
import './ManageSchools.css';

const ManageSchools = () => {
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadSchools();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = schools.filter((school) =>
        school.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSchools(filtered);
    } else {
      setFilteredSchools(schools);
    }
  }, [searchTerm, schools]);

  const loadSchools = () => {
    const allUsers = getAllUsers();
    const schoolMap = {};

    // Group users by school
    allUsers.forEach((user) => {
      const schoolName = user.school || 'No School Assigned';
      if (!schoolMap[schoolName]) {
        schoolMap[schoolName] = {
          name: schoolName,
          students: 0,
          teachers: 0,
          status: 'Active',
        };
      }

      if (user.role === 'student') {
        schoolMap[schoolName].students++;
      } else if (user.role === 'teacher') {
        schoolMap[schoolName].teachers++;
      }
    });

    // Convert to array and sort by name
    const schoolsArray = Object.values(schoolMap).sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setSchools(schoolsArray);
    setFilteredSchools(schoolsArray);
  };

  return (
    <div className="manage-schools">
      <div className="page-header">
        <h1>Manage Schools</h1>
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search schools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="schools-grid">
        {filteredSchools.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
            {searchTerm ? 'No schools found matching your search' : 'No schools found. Users will appear here once they register with a school name.'}
          </div>
        ) : (
          filteredSchools.map((school, idx) => (
          <div key={idx} className="school-card">
            <div className="school-header">
              <FaSchool className="school-icon" />
              <div>
                <h3>{school.name}</h3>
                <span className={`status-badge ${school.status.toLowerCase()}`}>
                  {school.status}
                </span>
              </div>
            </div>
            <div className="school-stats">
              <div className="stat">
                <span className="stat-label">Students</span>
                <span className="stat-value">{school.students}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Teachers</span>
                <span className="stat-value">{school.teachers}</span>
              </div>
            </div>
            <div className="school-actions">
              <button className="view-btn" onClick={() => alert(`View details for ${school.name}`)}>
                View Details
              </button>
            </div>
          </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageSchools;

