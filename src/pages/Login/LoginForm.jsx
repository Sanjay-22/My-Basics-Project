import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import "./login.css";

const LoginForm = () => {
  /* declaration of const variables */
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* handle form field changes */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
    /* clear error for this field when user starts typing */
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  /* validate form data */
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.terms) newErrors.terms = 'You must agree to the terms and conditions';

    return newErrors;
  };

  /* check if form is valid */
  const isFormValid = formData.name && formData.email && formData.password && 
                      formData.confirmPassword && formData.terms;

  /* handle form submission */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post('http://localhost:3000/login/save-login', formData);
      console.log('Registration successful:', response.data);
      navigate('/login-list');
    } catch (err) {
      console.error('Error during registration:', err);
      setErrors({ submit: err.response?.data?.message || 'Registration failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-form-container">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <div className="register-form-card">
              <h1 className="register-form-title">Create Account</h1>
              <p className="register-form-subtitle">Join our community today</p>
              
              {errors.submit && (
                <div className="alert alert-danger" role="alert">
                  {errors.submit}
                </div>
              )}
              
              <Form onSubmit={handleSubmit} noValidate>
                {/* Full Name */}
                <Form.Group className="form-group-custom mb-3" controlId="formName">
                  <Form.Label>👤 Full Name</Form.Label>
                  <Form.Control 
                    type='text' 
                    placeholder="Enter your full name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Email */}
                <Form.Group className="form-group-custom mb-3" controlId="formEmail">
                  <Form.Label>📧 Email Address</Form.Label>
                  <Form.Control 
                    type="email"
                    placeholder="Enter your email address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Password */}
                <Form.Group className="form-group-custom mb-3" controlId="formPassword">
                  <Form.Label>🔒 Password</Form.Label>
                  <Form.Control 
                    type="password"
                    placeholder="Enter your password (min. 6 characters)"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Confirm Password */}
                <Form.Group className="form-group-custom mb-3" controlId="formConfirmPassword">
                  <Form.Label>🔒 Confirm Password</Form.Label>
                  <Form.Control 
                    type="password"
                    placeholder="Re-enter your password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    isInvalid={!!errors.confirmPassword}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.confirmPassword}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Terms and Conditions */}
                <Form.Group className="form-group-custom mb-3" controlId="formTerms">
                  <Form.Check
                    type="checkbox"
                    label="I agree to the terms and conditions"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    isInvalid={!!errors.terms}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.terms}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Submit Button */}
                <Button 
                  className="register-btn w-100" 
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                >
                  {isSubmitting ? '⏳ Creating Account...' : '🎉 Register'}
                </Button>
              </Form>

              <div className="register-footer">
                <p>Already have an account? <a href="/">Sign in here</a></p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginForm;
