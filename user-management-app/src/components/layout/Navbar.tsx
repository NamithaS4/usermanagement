import React from 'react';
import { Group, Button, Title, Container } from '@mantine/core';
import { IconLogout, IconDashboard } from '@tabler/icons-react';
import { useAuth } from '../../hooks/useAuth';

const Navbar: React.FC = () => {
  const { logout } = useAuth();

  return (
    <Container fluid p="md" bg="brown" c="white" style={{
      height: '100%',
      display: 'flex',
      alignItems: 'center',
    }}>
      <Group justify="space-between" style={{ width: '100%' }}>
        <Group>
          <IconDashboard size={24} />
          <Title order={4}>User Management Dashboard</Title>
        </Group>
        
        <Button
          color="green"
          leftSection={<IconLogout size={16} />}
          onClick={logout}
        >
          Logout
        </Button>
      </Group>
    </Container>
  );
};

export default Navbar;