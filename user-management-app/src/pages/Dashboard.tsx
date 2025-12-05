// src/pages/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import { Grid, Paper, Title, Text, Group, SimpleGrid } from '@mantine/core';
import { IconUsers, IconBuilding, IconMapPin, IconMail } from '@tabler/icons-react';
import UserList from '../components/users/UserList';
import { useAuth } from '../hooks/useAuth';

const Dashboard: React.FC = () => {
  const { user: authUser } = useAuth();
  const [userCount, setUserCount] = useState(0);
  const [companyCount, setCompanyCount] = useState(0);
  const [cityCount, setCityCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        
        setUserCount(users.length);
        setCompanyCount(new Set(users.map((u: any) => u.company.name)).size);
        setCityCount(new Set(users.map((u: any) => u.address.city)).size);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    
    fetchData();
  }, []);

  const stats = [
    { title: 'Total Users', value: userCount, icon: IconUsers, color: 'blue' },
    { title: 'Companies', value: companyCount, icon: IconBuilding, color: 'green' },
    { title: 'Cities', value: cityCount, icon: IconMapPin, color: 'violet' },
    { title: 'Active Emails', value: userCount, icon: IconMail, color: 'orange' },
  ];

  return (
      <div>   
      <Title order={2} mb="sm">Welcome back, {authUser?.name || 'User'}!</Title>

      <SimpleGrid
        cols={{ base: 1, sm: 2, lg: 4 }}
        spacing="md"
        mb="xl"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Paper withBorder p="md" radius="md" key={stat.title}>
              <Group justify="space-between">
                <div>
                  <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
                    {stat.title}
                  </Text>
                  <Text size="xl" fw={700}>
                    {stat.value}
                  </Text>
                </div>
                <Icon size={24} />
              </Group>
            </Paper>
          );
        })}
      </SimpleGrid>

      {/* User List */}
      <Grid>
        <Grid.Col span={12}>
          <UserList />
        </Grid.Col>
      </Grid>
    </div>
  );
};

export default Dashboard;