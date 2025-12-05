// src/components/users/UserList.tsx
import React, { useEffect, useState } from 'react';
import {
  Table,
  Paper,
  Title,
  Loader,
  Text,
  Group,
  Avatar,
  Badge,
} from '@mantine/core';
import { IconMail, IconPhone } from '@tabler/icons-react';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
  };
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message);
        console.error('Error loading users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <Group justify="center" py="xl">
        <Loader size="lg" />
        <Text>Loading users...</Text>
      </Group>
    );
  }

  if (error) {
    return (
      <Paper p="xl" withBorder>
        <Text color="red">Error loading users: {error}</Text>
      </Paper>
    );
  }

  return (
    <Paper withBorder p="md" radius="md">
      <Title order={3} mb="md">Users List</Title>
      
      <Table.ScrollContainer minWidth={600}>
        <Table verticalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User</Table.Th>
              <Table.Th>Contact</Table.Th>
              <Table.Th>Company</Table.Th>
              <Table.Th>Address</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {users.map((user) => (
              <Table.Tr key={user.id}>
                <Table.Td>
                  <Group gap="sm">
                    <Avatar color="blue" radius="xl">
                      {user.name.charAt(0)}
                    </Avatar>
                    <div>
                      <Text fw={500}>{user.name}</Text>
                      <Text size="sm" c="dimmed">@{user.username}</Text>
                    </div>
                  </Group>
                </Table.Td>
                
                <Table.Td>
                  <div>
                    <Group gap={4} mb={2}>
                      <IconMail size={14} />
                      <Text size="sm">{user.email}</Text>
                    </Group>
                    <Group gap={4}>
                      <IconPhone size={14} />
                      <Text size="sm">{user.phone}</Text>
                    </Group>
                  </div>
                </Table.Td>
                
                <Table.Td>
                  <div>
                    <Text fw={500} size="sm">{user.company.name}</Text>
                    <Text size="xs" c="dimmed">
                      {user.company.catchPhrase}
                    </Text>
                  </div>
                </Table.Td>
                
                <Table.Td>
                  <div>
                    <Text size="sm">{user.address.city}</Text>
                    <Text size="xs" c="dimmed">
                      {user.address.street}
                    </Text>
                  </div>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
      
      <Group justify="center" mt="md">
        <Badge color="blue" variant="light">
          Total Users: {users.length}
        </Badge>
      </Group>
    </Paper>
  );
};

export default UserList;