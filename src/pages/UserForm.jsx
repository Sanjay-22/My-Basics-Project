import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";

const UserForm = () => {
  /* declaration of const variables */
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    password: ''
  });  // set form data
  const aGenders = [
    {code: 'M', text: 'Male'},
    {code: 'F', text: 'Female'},
    {code: 'B', text: 'Bi-Gender'}
  ];  // genders

  const handleChange = (e) => {
    console.log('name change', e.target.value)
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleDisableForm = !(formData.name && formData.email);

  const handleSubmit = async (e) => {
    try{
       e.preventDefault();
    // Handle form submission logic here
    const response = await axios.post('http://localhost:3000/user/save-user', formData);
      console.log(response, 'response after submit')
    }catch(err){
      console.error('Error submitting form', err);
    }
   
  };

  console.log('formData', formData);

  return (
    <>
      <Container className="mt-4">
        <h2 className="mb-3">User Registration</h2>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col xs={12} md={6}>
              <Form.Group controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder="Enter name" name="name" value={formData.name}
                onChange={handleChange}  required />
              </Form.Group>
            </Col>
            <Col xs={12} md={6}>
              <Form.Group controlId="formEmail">
                <Form.Label>Name</Form.Label>
                <Form.Control type="email"
                placeholder="Enter email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-3">
          <Col xs={12} md={4}>
            <Form.Group controlId="formAge">
              <Form.Label>Age</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter your age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min={1}
              />
            </Form.Group>
          </Col>

          <Col xs={12} md={8}>
            <Form.Group controlId="formGender">
              <Form.Label>Gender</Form.Label>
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

        {/* Row 3: Terms checkbox full width */}
        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group controlId="formTerms">
              <Form.Check
                type="checkbox"
                label="I agree to the terms and conditions"
                required
              />
            </Form.Group>
          </Col>
        </Row>
        <div className="d-grid">
          <Button variant="primary" type="submit" disabled={handleDisableForm}>
            Submit
          </Button>
        </div>
        </Form>
      </Container>
    </>
  )
};

export default UserForm;