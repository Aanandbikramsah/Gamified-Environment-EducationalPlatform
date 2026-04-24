import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authenticateTeacher } from '../../utils/auth';
import { validateEmail, checkEmailFormat } from '../../utils/validation';
import { FaLeaf, FaChalkboardTeacher, FaGoogle, FaFacebook, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './Auth.css';

const TeacherLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate email
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      setError(emailValidation.message);
      return;
    }

    setLoading(true);

    try {
      const result = authenticateTeacher(formData.email, formData.password);
      
      if (result.success) {
        login(result.user, 'teacher');
        navigate('/teacher/dashboard');
      } else {
        setError(result.message || 'Invalid teacher credentials. Please contact administrator.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert('Google login integration coming soon!');
  };

  const handleFacebookLogin = () => {
    alert('Facebook login integration coming soon!');
  };

  return (
    <div className="auth-page">
      <div className="auth-container teacher-auth">
        <div className="auth-header">
          <FaLeaf className="auth-logo" />
          <FaChalkboardTeacher className="role-icon" />
          <h1>Teacher Login</h1>
          <p>Access your teacher dashboard and manage students</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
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
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <div className="info-box">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: teacher@greenquest.edu</p>
            <p>Password: Teacher@2024</p>
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={loading || !formData.email || !formData.password || emailStatus.status === 'invalid'}
          >
            {loading ? 'Signing In...' : 'Sign In as Teacher'}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <div className="social-login">
          <button 
            type="button"
            onClick={handleGoogleLogin}
            className="social-btn google-btn"
            disabled={loading}
          >
            <FaGoogle /> Continue with Google
          </button>
          <button 
            type="button"
            onClick={handleFacebookLogin}
            className="social-btn facebook-btn"
            disabled={loading}
          >
            <FaFacebook /> Continue with Facebook
          </button>
        </div>

        <div className="auth-footer">
          <Link to="/forgot-password" state={{ userType: 'teacher' }} className="forgot-password-link">
            Forgot Password?
          </Link>
          <p>
            Don't have an account? <Link to="/register/teacher">Register as Teacher</Link>
          </p>
          <div className="auth-divider">
            <span>Other Login Options</span>
          </div>
          <div className="other-logins">
            <Link to="/login/student">Student Login</Link>
            <span>•</span>
            <Link to="/login/admin">Admin Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherLogin;

