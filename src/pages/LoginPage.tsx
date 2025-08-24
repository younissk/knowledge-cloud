import { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  Container, 
  Paper, 
  TextInput, 
  PasswordInput, 
  Button, 
  Title, 
  Text, 
  Stack,
  Alert 
} from '@mantine/core';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/home');
      } else {
        setError('Invalid credentials. Use demo@example.com / password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="xs" mt="xl">
      <Paper shadow="md" p="xl" radius="md">
        <Title order={1} ta="center" mb="lg">
          Welcome to KnowledgeFlix
        </Title>
        
        <form onSubmit={handleSubmit}>
          <Stack gap="md">
            <TextInput
              label="Email"
              placeholder="demo@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
            />
            
            <PasswordInput
              label="Password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <Alert color="red" title="Login Error">
                {error}
              </Alert>
            )}

            <Button 
              type="submit" 
              loading={loading}
              fullWidth
              size="md"
            >
              Sign In
            </Button>
          </Stack>
        </form>

        <Text ta="center" mt="md" size="sm" c="dimmed">
          Demo credentials: demo@example.com / password
        </Text>
      </Paper>
    </Container>
  );
};
