const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export async function fetchUsers(signal) {
  const response = await fetch(BASE_URL, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch users: HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Failed to fetch users: Malformed response');
  }
  return data;
}

export async function fetchUserById(id, signal) {
  if (!id) {
    throw new Error('User ID is required');
  }
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, { signal });
  if (!response.ok) {
    throw new Error(`User not found: HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!data || typeof data !== 'object' || !data.id) {
    throw new Error('User not found');
  }
  return data;
}
