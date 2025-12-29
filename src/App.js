import logo from './logo.svg';
import './App.css';
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';
import { useNavigate } from 'react-router-dom';

const App = () => {
  /* declaration of states */
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userLogged, setUserLogged] = useState(false);
  const navigate = useNavigate();

  /* handle submit */
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setUserLogged(true);
    navigate('/user-list');
    // Your login logic here
  };

  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      {!userLogged && 
        <>
          <Container className="d-flex justify-content-center align-items-center vh-100">
            <Row className="w-100">
              <Col md={{ span: 6, offset: 3 }}>
                <Card className="shadow-lg">
                  <Card.Body>   
                    <h3 className="text-center mb-4">Login</h3>
                    <Form onSubmit={handleLoginSubmit}>
                      <Form.Group controlId="formEmail" className="mb-3">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="Enter email"
                          required
                          onChange={(e) => setEmail(e.target?.value)}
                        />
                      </Form.Group>

                      <Form.Group controlId="formPassword" className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="Enter password"
                          required
                          onChange={(e) => setPassword(e.target?.value)}
                        />
                      </Form.Group>

                      {/* <Form.Group controlId="formBasicCheckbox" className="mb-3">
                        <Form.Check type="checkbox" label="Remember me" />
                      </Form.Group> */}

                      <div className="d-grid">
                        <Button variant="primary" type="submit" disabled={!email || !password}>
                          Login
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </>
      }
      <Routes>
        <Route path='/user-list' element={<UserList />} />
        <Route path='/user-form' element={<UserForm />} />
      </Routes>
    </div>
  );
}

export default App;
