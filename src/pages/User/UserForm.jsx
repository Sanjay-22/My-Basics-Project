import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import "./user.css";

const UserForm = () => {
  /* declaration of const variables */
  const navigate = useNavigate();  // use navigate
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    terms: false
  });  // set form data
  const aGenders = [
    {code: '', text: ''},
    {code: 'M', text: 'Male'},
    {code: 'F', text: 'Female'},
    {code: 'B', text: 'Bi-Gender'}
  ];  // genders

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDisableForm = !(formData.name && formData.email && formData.gender);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
    // Handle form submission logic here
    // const response = await axios.post('/user/save-user', formData);
    const response = await axios.post('http://localhost:3000/user/save-user', formData);
      navigate('/user-list')
      console.log(response, 'response after submit')
    }catch(err){
      console.error('Error submitting form', err);
    }
   
  };

  console.log('formData', formData);

  return (
    <div className="user-form-container">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <div className="form-card">
              <h1 className="form-title">Register Now</h1>
              <p className="form-subtitle">Join our community and create your account</p>
              
              <Form onSubmit={handleSubmit}>
                <Row className="mb-3">
                  <Col xs={12}>
                    <Form.Group className="form-group-custom" controlId="formName">
                      <Form.Label>👤 Full Name</Form.Label>
                      <Form.Control 
                        type='text' 
                        placeholder="Enter your full name" 
                        name="name" 
                        value={formData.name}
                        onChange={handleChange}  
                        required 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col xs={12}>
                    <Form.Group className="form-group-custom" controlId="formEmail">
                      <Form.Label>📧 Email Address</Form.Label>
                      <Form.Control 
                        type="email"
                        placeholder="Enter your email address"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col xs={12} md={6}>
                    <Form.Group className="form-group-custom" controlId="formAge">
                      <Form.Label>🎂 Age</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="Enter your age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min={1}
                        max={120}
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} md={6}>
                    <Form.Group className="form-group-custom" controlId="formGender">
                      <Form.Label>👥 Gender</Form.Label>
                      <Form.Select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        {
                          aGenders.map((eachGender, index) => (
                            <option value={eachGender.code} key={index}>{eachGender.text}</option>
                          ))
                        }
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="form-group-custom" controlId="formTerms">
                  <Form.Check
                    type="checkbox"
                    label="I agree to the terms and conditions"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button 
                  className="submit-btn" 
                  type="submit" 
                  disabled={handleDisableForm}
                >
                  {handleDisableForm ? '✓ Complete All Fields' : '🚀 Submit'}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
};

export default UserForm;