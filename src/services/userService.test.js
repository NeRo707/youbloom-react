import { fetchUserById, fetchUsers } from './userService.js';

describe('userService', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  describe('fetchUsers', () => {
    test('returns parsed user array on successful response', async () => {
      const mockData = [{ id: 1, name: 'Alice' }];
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => mockData,
      });

      const users = await fetchUsers();
      expect(users).toEqual(mockData);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/users',
        { signal: undefined }
      );
    });

    test('throws error on non-2xx response (e.g., 500)', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 500,
      });

      await expect(fetchUsers()).rejects.toThrow('Failed to fetch users: HTTP 500');
    });

    test('throws error when response data is not an array', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ error: 'Invalid format' }),
      });

      await expect(fetchUsers()).rejects.toThrow(
        'Failed to fetch users: Malformed response'
      );
    });
  });

  describe('fetchUserById', () => {
    test('throws error if id is not provided', async () => {
      await expect(fetchUserById('')).rejects.toThrow('User ID is required');
    });

    test('returns parsed user object on successful response', async () => {
      const mockUser = { id: 1, name: 'Alice' };
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => mockUser,
      });

      const user = await fetchUserById(1);
      expect(user).toEqual(mockUser);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/users/1',
        { signal: undefined }
      );
    });

    test('throws error on non-2xx response (e.g., 404)', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 404,
      });

      await expect(fetchUserById(999)).rejects.toThrow(
        'User not found: HTTP 404'
      );
    });

    test('throws error if response is empty object or missing id', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({}),
      });

      await expect(fetchUserById(999)).rejects.toThrow('User not found');
    });
  });
});
