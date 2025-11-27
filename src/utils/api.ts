/**
 * Mock API utilities for demonstrating React 19 async features
 */

import type { User, Todo, Comment, ApiResponse } from '../types';

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Simulates an API call with artificial delay
 */
export const simulateApiCall = async <T>(
  data: T,
  delayMs: number = 1000,
  shouldFail: boolean = false
): Promise<ApiResponse<T>> => {
  await delay(delayMs);

  if (shouldFail) {
    throw new Error('API request failed. Please try again.');
  }

  return {
    data,
    message: 'Request successful',
    status: 'success',
  };
};

/**
 * Mock user data
 */
const mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', avatar: 'https://i.pravatar.cc/150?img=3' },
];

/**
 * Fetch users with simulated delay
 */
export const fetchUsers = async (): Promise<User[]> => {
  await delay(1500);
  return mockUsers;
};

/**
 * Fetch single user by ID
 */
export const fetchUser = async (id: string): Promise<User | null> => {
  await delay(800);
  return mockUsers.find((user) => user.id === id) || null;
};

/**
 * Mock todos data
 */
let mockTodos: Todo[] = [
  { id: '1', title: 'Learn React 19 Actions', completed: false, createdAt: new Date() },
  { id: '2', title: 'Explore useActionState hook', completed: false, createdAt: new Date() },
  { id: '3', title: 'Implement useOptimistic', completed: true, createdAt: new Date() },
];

/**
 * Fetch all todos
 */
export const fetchTodos = async (): Promise<Todo[]> => {
  await delay(1000);
  return [...mockTodos];
};

/**
 * Add a new todo
 */
export const addTodo = async (title: string): Promise<Todo> => {
  await delay(500);

  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date(),
  };

  mockTodos = [newTodo, ...mockTodos];
  return newTodo;
};

/**
 * Toggle todo completion status
 */
export const toggleTodo = async (id: string): Promise<Todo | null> => {
  await delay(300);

  const todoIndex = mockTodos.findIndex((todo) => todo.id === id);
  if (todoIndex === -1) return null;

  mockTodos[todoIndex] = {
    ...mockTodos[todoIndex],
    completed: !mockTodos[todoIndex].completed,
  };

  return mockTodos[todoIndex];
};

/**
 * Delete a todo
 */
export const deleteTodo = async (id: string): Promise<boolean> => {
  await delay(400);
  const initialLength = mockTodos.length;
  mockTodos = mockTodos.filter((todo) => todo.id !== id);
  return mockTodos.length < initialLength;
};

/**
 * Mock comments data
 */
const mockComments: Comment[] = [
  { id: '1', postId: '1', author: 'Alice', content: 'Great article!', timestamp: new Date() },
  { id: '2', postId: '1', author: 'Bob', content: 'Very informative.', timestamp: new Date() },
  { id: '3', postId: '1', author: 'Charlie', content: 'Thanks for sharing!', timestamp: new Date() },
];

/**
 * Fetch comments - returns a Promise for use with the `use` hook
 */
export const fetchComments = (postId: string): Promise<Comment[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockComments.filter((comment) => comment.postId === postId));
    }, 1500);
  });
};

/**
 * Submit form data simulation
 */
export const submitFormData = async (
  formData: FormData
): Promise<{ success: boolean; message: string }> => {
  await delay(1500);

  const name = formData.get('name');
  const email = formData.get('email');

  if (!name || !email) {
    return { success: false, message: 'Name and email are required' };
  }

  // Simulate random failure for demo purposes
  if (Math.random() < 0.2) {
    return { success: false, message: 'Server error. Please try again.' };
  }

  return { success: true, message: `Successfully submitted for ${name}!` };
};

/**
 * Update user profile
 */
export const updateUserProfile = async (
  userId: string,
  updates: Partial<User>
): Promise<User> => {
  await delay(1000);

  const userIndex = mockUsers.findIndex((user) => user.id === userId);
  if (userIndex === -1) {
    throw new Error('User not found');
  }

  mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
  return mockUsers[userIndex];
};
