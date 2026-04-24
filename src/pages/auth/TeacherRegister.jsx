import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { validateEmail, validatePassword, checkEmailFormat } from '../../utils/validation';
import { registerUser, userExists } from '../../utils/userStorage';
import { FaLeaf, FaChalkboardTeacher, FaGoogle, FaFacebook, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './Auth.css';

const TeacherRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailStatus, setEmailStatus] = useState({ status: 'empty', message: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setFormData({ ...formData, email });
    const status = checkEmailFormat(email);
    setEmailStatus(status);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate email
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      setError(emailValidation.message);
      return;
    }

    // Check if user already exists
    if (userExists(formData.email, 'teacher')) {
      setError('An account with this email already exists as a teacher. Please login instead.');
      return;
    }

    // Validate password
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.valid) {
      setError(passwordValidation.message);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    
    // Register user
    const result = registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: 'teacher',
    });
    
    if (result.success) {
      // Login the newly registered user
      const { password: _, ...userWithoutPassword } = result.user;
      login(userWithoutPassword, 'teacher');
      navigate('/teacher/dashboard');
    } else {
      setError(result.message);
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    alert('Google signup integration coming soon!');
  };

  const handleFacebookSignup = () => {
    alert('Facebook signup integration coming soon!');
  };

  return (
    <div className="auth-page">
      <div className="auth-container teacher-auth">
        <div className="auth-header">
          <FaLeaf className="auth-logo" />
          <FaChalkboardTeacher className="role-icon" />
          <h1>Teacher Registration</h1>
          <p>Create your account to manage students and content</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="form-input"
              placeholder="Enter your full name"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Teacher Email</label>
            <div className="input-wrapper">
              <input
                type="email"
                value={formData.email}
                onChange={handleEmailChange}
                onBlur={() => {
                  if (formData.email) {
                    const status = checkEmailFormat(formData.email);
                    setEmailStatus(status);
                  }
                }}
                className={`form-input ${emailStatus.status === 'valid' ? 'valid' : emailStatus.status === 'invalid' ? 'invalid' : ''}`}
                placeholder="Enter your teacher email"
                required
                disabled={loading}
              />
              {emailStatus.status === 'valid' && (
                <FaCheckCircle className="input-icon valid-icon" />
              )}
              {emailStatus.status === 'invalid' && (
                <FaExclamationCircle className="input-icon invalid-icon" />
              )}
            </div>
            {emailStatus.message && (
              <span className={`email-status ${emailStatus.status}`}>
                {emailStatus.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="form-input"
              placeholder="Create a password (min 6 characters)"
              required
              disabled={loading}
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="form-input"
              placeholder="Confirm your password"
              required
              disabled={loading}
              minLength={6}
            />
          </div>

          <button 
            type="submit" 
            className="auth-button" 
            disabled={loading || !formData.name || !formData.email || !formData.password || emailStatus.status === 'invalid'}
          >
            {loading ? 'Creating Account...' : 'Create Teacher Account'}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <div className="social-login">
          <button 
            type="button"
            onClick={handleGoogleSignup}
            className="social-btn google-btn"
            disabled={loading}
          >
            <FaGoogle /> Sign up with Google
          </button>
          <button 
            type="button"
            onClick={handleFacebookSignup}
            className="social-btn facebook-btn"
            disabled={loading}
          >
            <FaFacebook /> Sign up with Facebook
          </button>
        </div>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login/teacher">Sign in here</Link>
          </p>
          <div className="auth-divider">
            <span>Other Registration Options</span>
          </div>
          <div className="other-logins">
            <Link to="/register/student">Student Registration</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherRegister;

