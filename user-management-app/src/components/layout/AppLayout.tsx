import React from 'react';
import { AppShell, Text, ScrollArea, Box } from '@mantine/core';
import { IconUsers, IconDashboard, IconSettings } from '@tabler/icons-react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavbarComponent from './Navbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: IconDashboard, path: '/' },
    { label: 'Users', icon: IconUsers, path: '/users' },
    { label: 'Settings', icon: IconSettings, path: '/settings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <AppShell
      padding="md"
      navbar={{
        width: 250,
        breakpoint: 'sm',
        collapsed: { mobile: true },
      }}
      header={{ height: 60 }}
    >
      <AppShell.Header>
        <NavbarComponent />
      </AppShell.Header>

      <AppShell.Navbar p="xs">
        <AppShell.Section grow component={ScrollArea} mx="-xs" px="xs">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Box
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 15px',
                  margin: '5px 0',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  backgroundColor: isActive(item.path) ? '#e7f5ff' : 'transparent',
                  color: isActive(item.path) ? '#296019ff' : 'inherit',
                }}
              >
                <Icon size={20} style={{ marginRight: 10 }} />
                <Text>{item.label}</Text>
              </Box>
            );
          })}
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
};

export default AppLayout;