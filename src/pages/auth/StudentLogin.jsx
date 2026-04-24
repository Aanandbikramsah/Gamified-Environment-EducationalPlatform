import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authenticateStudent } from '../../utils/auth';
import { validateEmail, checkEmailFormat } from '../../utils/validation';
import { FaLeaf, FaUserGraduate, FaGoogle, FaFacebook, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './Auth.css';

const StudentLogin = () => {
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
      const result = authenticateStudent(formData.email, formData.password);
      
      if (result.success) {
        login(result.user, 'student');
        navigate('/student/dashboard');
      } else {
        setError(result.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // In production, this would integrate with Google OAuth
    alert('Google login integration coming soon!');
  };

  const handleFacebookLogin = () => {
    // In production, this would integrate with Facebook OAuth
    alert('Facebook login integration coming soon!');
  };

  return (
    <div className="auth-page">
      <div className="auth-container student-auth">
        <div className="auth-header">
          <FaLeaf className="auth-logo" />
          <FaUserGraduate className="role-icon" />
          <h1>Student Login</h1>
          <p>Sign in to continue your eco-learning journey</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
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
                placeholder="Enter your student email"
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
              minLength={6}
            />
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={loading || !formData.email || !formData.password || emailStatus.status === 'invalid'}
          >
            {loading ? 'Signing In...' : 'Sign In as Student'}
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
          <Link to="/forgot-password" state={{ userType: 'student' }} className="forgot-password-link">
            Forgot Password?
          </Link>
          <p>
            Don't have an account? <Link to="/register/student">Register as Student</Link>
          </p>
          <div className="auth-divider">
            <span>Other Login Options</span>
          </div>
          <div className="other-logins">
            <Link to="/login/teacher">Teacher Login</Link>
            <span>•</span>
            <Link to="/login/admin">Admin Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;

