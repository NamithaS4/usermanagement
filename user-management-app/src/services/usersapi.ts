import axios from "axios";

const API_URL = "http://localhost:4000/api/users";

export interface UserPayload {
  name: string;
  email: string;
  contactNumber?: string;
  company?: string;
  address?: string;
}

export interface UserResponse extends UserPayload {
  id: number;
  createdAt: string;
}

// GET all users
export const getUsers = async () => {
  const res = await axios.get<UserResponse[]>(API_URL);
  return res.data;
};

// GET user by ID
export const getUserById = async (id: number) => {
  const res = await axios.get<UserResponse>(`${API_URL}/${id}`);
  return res.data;
};

// CREATE user
export const createUser = async (data: UserPayload) => {
  const res = await axios.post<UserResponse>(API_URL, data);
  return res.data;
};

// UPDATE user
export const updateUser = async (id: number, data: Partial<UserPayload>) => {
  const res = await axios.put<UserResponse>(`${API_URL}/${id}`, data);
  return res.data;
};

// DELETE user
export const deleteUser = async (id: number) => {
  const res = await axios.delete<{ deletedId: string }>(`${API_URL}/${id}`);
  return res.data;
};
