import React from 'react';
import { useForm } from '@mantine/form';
import {TextInput,PasswordInput,Button,Paper,Title,Text,Anchor,} from '@mantine/core';
import { useAuth } from '../../hooks/useAuth';

interface SignupProps {
  onToggleForm: () => void;
}
const Signup: React.FC<SignupProps> = ({ onToggleForm }) => {
  const { signup, loading, error, clearError } = useAuth();

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      name: (value) => (value.trim().length >= 2 ? null : 'Name must be at least 2 characters'),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      password: (value) => (value.length >= 6 ? null : 'Password must be at least 6 characters'),
      confirmPassword: (value, values) =>
        value !== values.password ? 'Passwords do not match' : null,
    },
  });

  React.useEffect(() => {clearError();}, []);

  const handleSubmit = async (values: { 
    name: string; 
    email: string; 
    password: string; 
    confirmPassword: string;
  }) => {
    try {await signup(values.name, values.email, values.password);} catch (err) {  }};

  return (
    <Paper withBorder shadow="md" p={30} radius="md">
      <Title order={2} ta="center" mb={30}>Create an account</Title>
      {error && (<Text c="red" size="sm" mb={20} ta="center">{error}</Text>)}
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput label="Full Name" placeholder="Your name" required {...form.getInputProps('name')} mb="md"/>
        <TextInput label="Email Address" placeholder="your@email.com" required {...form.getInputProps('email')} mb="md"/>
        <PasswordInput label="Password" placeholder="Your password" required {...form.getInputProps('password')} mb="md"/>
        <PasswordInput label="Confirm Password" placeholder="Confirm your password" required {...form.getInputProps('confirmPassword')} mb="lg"/>
        <Button type="submit" fullWidth loading={loading}>Sign up</Button>
      </form>
      <Text ta="center" mt="md">Already have an account?{' '}
        <Anchor component="button" type="button" onClick={onToggleForm}>Sign in</Anchor>
      </Text>
    </Paper>
  );
};

export default Signup;