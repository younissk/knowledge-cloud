import { Group, Button, Text, Title } from '@mantine/core';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Group justify="space-between" h="100%" px="md">
      <Title order={1} size="h3" c="red">
        KnowledgeFlix
      </Title>
      
      {isAuthenticated && (
        <Group>
          <Button component={Link} to="/home" variant="subtle">
            Home
          </Button>
          <Button component={Link} to="/subscription" variant="subtle">
            Subscription
          </Button>
          <Text size="sm" c="dimmed">
            Welcome, {user?.name}
          </Text>
          <Button onClick={handleLogout} variant="outline" color="red">
            Logout
          </Button>
        </Group>
      )}
    </Group>
  );
};
