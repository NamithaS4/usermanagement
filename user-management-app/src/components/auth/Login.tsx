import React from 'react';
import { useForm } from '@mantine/form';
import {TextInput,PasswordInput,Button,Paper,Title,Text,Anchor,Checkbox,Group,} from '@mantine/core';
import { useAuth } from '../../hooks/useAuth';

interface LoginProps {
  onToggleForm: () => void;
}

const Login: React.FC<LoginProps> = ({ onToggleForm }) => {
  const { login, loading, error, clearError } = useAuth();
  const form = useForm({
    initialValues: {
      email: '',
      password: '',
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      password: (value) => (value.length >= 6 ? null : 'Password must be at least 6 characters'),
    },
  });

  React.useEffect(() => {clearError();}, []);
  const handleSubmit = async (values: { email: string; password: string }) => {
    try {await login(values.email, values.password);} catch (err) {}};

  return (
    <Paper withBorder shadow="md" p={30} radius="md">
      <Title order={2} ta="center" mb={30}>Welcome!</Title>      
      {error && (<Text c="red" size="sm" mb={20} ta="center">{error}</Text>)}
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput label="Email Address" placeholder="your@email.com" required {...form.getInputProps('email')} mb="md"/>  
        <PasswordInput label="Password" placeholder="Your password" required {...form.getInputProps('password')} mb="lg"/>
        <Group justify="space-between" mb="lg">
          <Checkbox label="Remember me"/>
          <Anchor component="button" size="sm">Forgot Password?</Anchor>
        </Group>
        <Button type="submit" fullWidth loading={loading}>Login</Button>
      </form>
      <Text ta="center" mt="md">Don't have an account?{' '}
        <Anchor component="button" type="button" onClick={onToggleForm}>Register</Anchor>
      </Text>
    </Paper>
  );
};

export default Login;