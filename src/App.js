import logo from './logo.svg';
import './App.css';
import './LoginForm.css';
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginList from './pages/Login/LoginList';
import UserList from './pages/User/UserList';
import UserForm from './pages/User/UserForm';
import LoginForm from './pages/Login/LoginForm';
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

  /* handle register submit */
  const handleLoginRegisterSubmit = (e) => {
    e.preventDefault();
    setUserLogged(true);
    navigate('/login-form');
    // Your register logic here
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
        <div className="login-container">
          <Container>
            <Row className="justify-content-center w-100">
              <Col xs={12} md={8} lg={5}>
                <div className="login-card">
                  <div className="login-header">
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">Sign in to your account</p>
                  </div>
                  
                  <Form className="login-form" onSubmit={handleLoginSubmit}>
                    <div className="login-form-group">
                      <label htmlFor="formEmail">
                        <span className="login-icon">📧</span>Email address
                      </label>
                      <Form.Control
                        id="formEmail"
                        className="login-input"
                        type="email"
                        placeholder="Enter your email"
                        required
                        onChange={(e) => setEmail(e.target?.value)}
                      />
                    </div>

                    <div className="login-form-group">
                      <label htmlFor="formPassword">
                        <span className="login-icon">🔒</span>Password
                      </label>
                      <Form.Control
                        id="formPassword"
                        className="login-input"
                        type="password"
                        placeholder="Enter your password"
                        required
                        onChange={(e) => setPassword(e.target?.value)}
                      />
                    </div>

                    <Button 
                      className="login-btn" 
                      type="submit" 
                      disabled={!email || !password}
                    >
                      {!email || !password ? '✓ Enter Credentials' : '🚀 Sign In'}
                    </Button>
                  </Form>

                  <div className="login-footer">
                    <p>Don't have an account? <Button variant="link" onClick={handleLoginRegisterSubmit}>Create one</Button></p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      }
      <Routes>
        <Route path='/login-list' element={<LoginList />} />
        <Route path='/login-form' element={<LoginForm />} />
        <Route path='/user-list' element={<UserList />} />
        <Route path='/user-form' element={<UserForm />} />
      </Routes>
    </div>
  );
}

export default App;
