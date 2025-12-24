const BASE_URL = 'https://694bfbc8da5ddabf0035ca06.mockapi.io/fenixteam';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'Freelancer' | 'Client';
  phonenumber: string;
  address: string;
  avatar?: string;
  createdAt?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: string;
  category: string;
  status: string;
  authorId: string;
  phonenumber: string;
  createdAt?: string;
}

// User API
export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}/fenixteam`);
    if (!response.ok) throw new Error('Foydalanuvchilarni yuklashda xatolik');
    return response.json();
  },

  getById: async (id: string): Promise<User> => {
    const response = await fetch(`${BASE_URL}/fenixteam/${id}`);
    if (!response.ok) throw new Error('Foydalanuvchini yuklashda xatolik');
    return response.json();
  },

  create: async (user: Omit<User, 'id'>): Promise<User> => {
    const response = await fetch(`${BASE_URL}/fenixteam`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    if (!response.ok) throw new Error('Foydalanuvchi yaratishda xatolik');
    return response.json();
  },

  update: async (id: string, user: Partial<User>): Promise<User> => {
    const response = await fetch(`${BASE_URL}/fenixteam/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    if (!response.ok) throw new Error('Foydalanuvchini yangilashda xatolik');
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}/fenixteam/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Foydalanuvchini o\'chirishda xatolik');
  },

  login: async (email: string, password: string): Promise<User | null> => {
    const users = await userApi.getAll();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password) || null;
  },
};

// Projects API
export const projectApi = {
  getAll: async (): Promise<Project[]> => {
    const response = await fetch(`${BASE_URL}/projects`);
    if (!response.ok) throw new Error('Loyihalarni yuklashda xatolik');
    return response.json();
  },

  getById: async (id: string): Promise<Project> => {
    const response = await fetch(`${BASE_URL}/projects/${id}`);
    if (!response.ok) throw new Error('Loyihani yuklashda xatolik');
    return response.json();
  },

  create: async (project: Omit<Project, 'id'>): Promise<Project> => {
    const response = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    });
    if (!response.ok) throw new Error('Loyiha yaratishda xatolik');
    return response.json();
  },

  update: async (id: string, project: Partial<Project>): Promise<Project> => {
    const response = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    });
    if (!response.ok) throw new Error('Loyihani yangilashda xatolik');
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Loyihani o\'chirishda xatolik');
  },
};
