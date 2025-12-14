/**
 * API Client for CAN 2025 Hub Backend
 * Handles all API requests to the Laravel backend
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || '';

export interface Item {
  id?: number;
  title: string;
  content?: string | null;
  image?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

/**
 * Get authorization headers for API requests
 */
function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (API_TOKEN) {
    headers['Authorization'] = `Bearer ${API_TOKEN}`;
  }

  return headers;
}

/**
 * Fetch wrapper with error handling
 */
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        errors: data.errors || { message: [data.message || 'An error occurred'] },
      };
    }

    return {
      success: true,
      data: data.data || data,
      message: data.message,
    };
  } catch (error) {
    return {
      success: false,
      errors: {
        network: ['Network error. Please check your connection.'],
      },
    };
  }
}

/**
 * Get all items
 */
export async function getItems(): Promise<ApiResponse<Item[]>> {
  return fetchApi<Item[]>('/items');
}

/**
 * Get a single item by ID
 */
export async function getItem(id: number): Promise<ApiResponse<Item>> {
  return fetchApi<Item>(`/items/${id}`);
}

/**
 * Create a new item
 */
export async function createItem(item: Omit<Item, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Item>> {
  return fetchApi<Item>('/items', {
    method: 'POST',
    body: JSON.stringify(item),
  });
}

/**
 * Update an existing item
 */
export async function updateItem(
  id: number,
  item: Partial<Omit<Item, 'id' | 'created_at' | 'updated_at'>>
): Promise<ApiResponse<Item>> {
  return fetchApi<Item>(`/items/${id}`, {
    method: 'PUT',
    body: JSON.stringify(item),
  });
}

/**
 * Delete an item
 */
export async function deleteItem(id: number): Promise<ApiResponse<void>> {
  return fetchApi<void>(`/items/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Generate a new API token (requires authentication)
 */
export async function generateToken(): Promise<ApiResponse<{ token: string }>> {
  return fetchApi<{ token: string }>('/token/generate', {
    method: 'POST',
  });
}

