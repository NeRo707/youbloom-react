import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import * as userService from '../../services/userService.js';
import MainPage from './MainPage.jsx';

jest.mock('../../services/userService.js');

const mockUsers = [
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
  },
  {
    id: 3,
    name: 'Clementine Bauch',
    username: 'Samantha',
    email: 'Nathan@yesenia.net',
  },
];

function renderMainPage() {
  return render(
    <MemoryRouter initialEntries={['/users']}>
      <Routes>
        <Route path="/users" element={<MainPage />} />
        <Route path="/users/:id" element={<div>User Detail View</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('MainPage', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('displays loading state initially and then renders user list', async () => {
    userService.fetchUsers.mockReturnValue(new Promise(() => {}));
    renderMainPage();

    expect(screen.getByRole('status')).toHaveTextContent(/loading users/i);
  });

  test('displays error state when fetching users fails', async () => {
    userService.fetchUsers.mockRejectedValue(
      new Error('Failed to fetch users: HTTP 500')
    );
    renderMainPage();

    await waitFor(() => {
      const error = screen.getByRole('alert');
      expect(error).toBeInTheDocument();
      expect(error).toHaveTextContent('Failed to fetch users: HTTP 500');
    });
  });

  test('filters list dynamically as user types (case-insensitive substring match, ignores leading/trailing whitespace)', async () => {
    userService.fetchUsers.mockResolvedValue(mockUsers);
    const user = userEvent.setup();
    renderMainPage();

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
      expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
      expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
    });

    const searchInput = screen.getByLabelText(/search by name/i);

    // Search case-insensitive with leading/trailing whitespace
    await user.type(searchInput, '   grah   ');

    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.queryByText('Ervin Howell')).not.toBeInTheDocument();
    expect(screen.queryByText('Clementine Bauch')).not.toBeInTheDocument();
  });

  test('shows explicit "no results" message when nothing matches', async () => {
    userService.fetchUsers.mockResolvedValue(mockUsers);
    const user = userEvent.setup();
    renderMainPage();

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const searchInput = screen.getByLabelText(/search by name/i);
    await user.type(searchInput, 'xyz123nonexistent');

    const noResults = screen.getByRole('status');
    expect(noResults).toBeInTheDocument();
    expect(noResults).toHaveTextContent('No users found matching "xyz123nonexistent"');
  });

  test('clicking an item navigates to the Detail page route /users/:id', async () => {
    userService.fetchUsers.mockResolvedValue(mockUsers);
    const user = userEvent.setup();
    renderMainPage();

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const userLink = screen.getByRole('link', { name: /leanne graham/i });
    expect(userLink).toHaveAttribute('href', '/users/1');

    await user.click(userLink);

    await waitFor(() => {
      expect(screen.getByText('User Detail View')).toBeInTheDocument();
    });
  });
});
