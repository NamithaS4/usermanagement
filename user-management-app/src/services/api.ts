export const api = {
  login: async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (email && password.length >= 6) {
      return {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 1,
          email: email,
          name: email.split('@')[0] || 'User'
        }
      };
    }
    throw new Error('Please enter a valid email and password (min 6 characters)');
  },

  signup: async (name: string, email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (name && email && password.length >= 6) {
      return {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: Date.now(),
          email: email,
          name: name
        }
      };
    }
    throw new Error('Please fill all fields correctly');
  },

  getUsers: async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    return response.json();
  }
};