const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  async getAll(module: string) {
    const response = await fetch(`${API_BASE_URL}/${module}`);
    if (!response.ok) throw new Error('Failed to fetch data');
    return response.json();
  },

  async getById(module: string, id: number) {
    const response = await fetch(`${API_BASE_URL}/${module}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch record');
    return response.json();
  },

  async create(module: string, data: any) {
    const response = await fetch(`${API_BASE_URL}/${module}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create record');
    return response.json();
  },

  async update(module: string, id: number, data: any) {
    const response = await fetch(`${API_BASE_URL}/${module}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update record');
    return response.json();
  },

  async delete(module: string, id: number) {
    const response = await fetch(`${API_BASE_URL}/${module}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete record');
    return response.json();
  },
};
