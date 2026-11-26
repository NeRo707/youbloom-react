import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import * as userService from '../../services/userService.js';
import DetailPage from './DetailPage.jsx';

jest.mock('../../services/userService.js');

const mockUser = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'Sincere@april.biz',
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
  address: {
    street: 'Kulas Light',
    suite: 'Apt. 556',
    city: 'Gwenborough',
    zipcode: '92998-3874',
    geo: {
      lat: '-37.3159',
      lng: '81.1496',
    },
  },
  company: {
    name: 'Romaguera-Crona',
    catchPhrase: 'Multi-layered client-server neural-net',
    bs: 'harness real-time e-markets',
  },
};

function renderDetailPage(userId = '1') {
  return render(
    <MemoryRouter initialEntries={[`/users/${userId}`]}>
      <Routes>
        <Route path="/users/:id" element={<DetailPage />} />
        <Route path="/users" element={<div>Main Users Page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('DetailPage', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('displays loading state and back link while fetching', () => {
    userService.fetchUserById.mockReturnValue(new Promise(() => {}));
    renderDetailPage();

    expect(screen.getByRole('status')).toHaveTextContent(/loading user details/i);
    expect(screen.getByRole('link', { name: /back to users/i })).toBeInTheDocument();
  });

  test('displays error state when user id does not exist (404)', async () => {
    userService.fetchUserById.mockRejectedValue(new Error('User not found: HTTP 404'));
    renderDetailPage('999');

    await waitFor(() => {
      const error = screen.getByRole('alert');
      expect(error).toBeInTheDocument();
      expect(error).toHaveTextContent('User not found: HTTP 404');
    });

    expect(screen.getByRole('link', { name: /back to users/i })).toBeInTheDocument();
  });

  test('displays detailed user info (name, username, email, phone, website, address, company)', async () => {
    userService.fetchUserById.mockResolvedValue(mockUser);
    renderDetailPage('1');

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    expect(screen.getByText('@Bret')).toBeInTheDocument();
    expect(screen.getByText('Sincere@april.biz')).toBeInTheDocument();
    expect(screen.getByText('1-770-736-8031 x56442')).toBeInTheDocument();
    expect(screen.getByText('hildegard.org')).toBeInTheDocument();
    expect(
      screen.getByText('Kulas Light, Apt. 556, Gwenborough, 92998-3874')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Latitude: -37.3159, Longitude: 81.1496')
    ).toBeInTheDocument();
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
    expect(
      screen.getByText('“Multi-layered client-server neural-net”')
    ).toBeInTheDocument();
    expect(screen.getByText('harness real-time e-markets')).toBeInTheDocument();

    const backLink = screen.getByRole('link', { name: /back to users/i });
    expect(backLink).toBeInTheDocument();
    expect(backLink).toHaveAttribute('href', '/users');
  });
});
