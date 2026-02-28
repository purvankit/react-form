import React, { useState } from 'react';
import './App.css';

// --- STEP UP: The Custom Hook ---
const useFormLogic = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({}); // Tracks if user clicked a field
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    // Real-time validation as they leave a field
    const validationErrors = validate(values);
    setErrors(validationErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    
    // Mark all fields as touched to show highlights on empty blocks
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate an API call
      setTimeout(() => {
        console.log("Form Data:", values);
        setIsSubmitting(false);
        setShowSuccess(true);
        setValues(initialValues); // Reset
        setTouched({});
      }, 1500);
    }
  };

  return { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, showSuccess };
};

// --- The Main Component ---
function App() {
  const initialState = { fullName: '', email: '', bio: '' };

  // Advanced Validation Schema
  const validate = (vals) => {
    let errs = {};
    if (!vals.fullName.trim()) errs.fullName = "Full name is required";
    if (!vals.bio.trim()) errs.bio = "Bio cannot be empty";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!vals.email) {
      errs.email = "Email is required";
    } else if (!emailRegex.test(vals.email)) {
      errs.email = "Invalid email format (e.g., user@example.com)";
    }
    return errs;
  };

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting, showSuccess } = useFormLogic(initialState, validate);

  return (
    <div className="app-container">
      <div className="glass-card">
        <h1>User Profile</h1>
        
        {showSuccess && <div className="success-popup">✨ Profile Created Successfully!</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.fullName && errors.fullName ? 'input-invalid' : ''}
              placeholder="Jane Doe"
            />
            {touched.fullName && errors.fullName && <span className="err-msg">{errors.fullName}</span>}
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email ID</label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email && errors.email ? 'input-invalid' : ''}
              placeholder="jane@example.com"
            />
            {touched.email && errors.email && <span className="err-msg">{errors.email}</span>}
          </div>

          {/* Bio */}
          <div className="input-group">
            <label>Short Bio</label>
            <textarea
              name="bio"
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.bio && errors.bio ? 'input-invalid' : ''}
              rows="3"
            />
            {touched.bio && errors.bio && <span className="err-msg">{errors.bio}</span>}
          </div>

          <button type="submit" className="submit-button" disabled={isSubmitting}>
            {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;