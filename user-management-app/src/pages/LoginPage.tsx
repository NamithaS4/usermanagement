import React, { useState, useEffect } from 'react';
import { Container, Paper } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import Login from '../components/auth/Login';
import Signup from '../components/auth/Signup';
import { useAuth } from '../hooks/useAuth';

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="login-background">
      <Container size={420} my={40}>
        <Paper withBorder shadow="md" p={30} radius="md">
          {isLogin ? (
            <Login onToggleForm={() => setIsLogin(false)} />
          ) : (
            <Signup onToggleForm={() => setIsLogin(true)} />
          )}
        </Paper>
      </Container>
    </div>
  );
};

export default LoginPage;