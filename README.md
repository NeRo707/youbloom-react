# youbloom react app

A responsive single-page web application built with React, React Router, custom CSS, and REST API integration with JSONPlaceholder.

---

## 1. Project Overview

1. **Login Page (`/login`)**: Phone number authentication with input validation against country code format (`+254` + 9 digits) and mock authorized credentials (`+254712345678`). Login state persists in `localStorage`.
2. **Main Page (`/users`)**: Displays a directory of users fetched from JSONPlaceholder (`https://jsonplaceholder.typicode.com/users`). Features dynamic, case-insensitive, whitespace-trimmed search filtering by user name with explicit feedback when no results match.
3. **Detail Page (`/users/:id`)**: Fetches and presents detailed user information by URL parameter (name, username, email, phone, website, full address, and company). Handles 404 / non-existent user IDs gracefully with an error state and includes navigation back to the directory.

---

## 2. Prerequisites

- **Node.js**: `v20.0.0` or later (tested on Node `v26.13.1`).
- **pnpm**: `v9.0.0` or later (tested on pnpm `v10.13.1`).

---

## 3. Installation and Commands

All commands use **pnpm**:

### Install dependencies
```bash
pnpm install
```

### Start development server
```bash
pnpm dev
```
Open `http://localhost:5173` in your browser.

### Run unit tests
```bash
pnpm test
```
Executes Jest with React Testing Library across all 4 test suites.

### Build for production
```bash
pnpm build
```
Generates production assets in the `dist/` directory.

### Preview production build
```bash
pnpm preview
```

---

## 4. Mock Credentials

- **Authorized Phone Number**: `+254712345678`
- **Validation Rules**:
  - Required (empty field triggers: *"Phone number is required."*).
  - Format must start with `+254` followed by exactly 9 digits (invalid format triggers: *"Phone number must start with +254 followed by exactly 9 digits."*).
  - Any other formatted number triggers: *"Invalid phone number. Only +254712345678 is authorized."*

---

## 5. Folder Structure

The project follows a clean, modular structure:

```
youbloom_react/
├── .gitignore               # Excludes node_modules and dist/ build output
├── index.html               # Main HTML entry with accessible metadata
├── jest.config.cjs          # Jest test configuration with jsdom and CSS mocks
├── jest.setup.js            # RTL jest-dom matchers and TextEncoder/Decoder setup
├── package.json             # Scripts and dependencies (pnpm)
├── vite.config.js           # Vite build and development configuration
├── __mocks__/
│   └── styleMock.cjs        # CSS import stub for Jest
└── src/
    ├── main.jsx             # React DOM root entry
    ├── App.jsx              # BrowserRouter routing and route guard hierarchy
    ├── css/
    │   └── index.css        # Global design tokens, typography, CSS reset, header styles
    ├── hooks/
    │   └── useAuth.js       # Global hook consuming AuthContext (shared across pages)
    ├── components/
    │   ├── Header.jsx       # Persistent header with app title and Logout button
    │   ├── Layout.jsx       # Authenticated layout wrapping protected pages
    │   └── ProtectedRoute.jsx # Route guard redirecting unauthenticated users to /login
    ├── context/
    │   └── AuthContext.jsx  # React Context provider for auth state + localStorage sync
    ├── pages/
    │   ├── LoginPage/
    │   │   ├── LoginPage.jsx      # Login form UI (pure renderer, delegates logic to hook)
    │   │   ├── LoginPage.test.jsx # Unit tests: empty, wrong format, wrong number, success
    │   │   ├── css/
    │   │   │   └── LoginPage.css  # Responsive login styles (verified at 360px & desktop)
    │   │   └── hooks/
    │   │       └── useLoginForm.js # Login validation logic and auth state management
    │   ├── MainPage/
    │   │   ├── MainPage.jsx       # Users directory UI with search and list view
    │   │   ├── MainPage.test.jsx  # Unit tests: fetch, search filtering, routing, errors
    │   │   ├── css/
    │   │   │   └── MainPage.css   # Responsive grid layout for user cards
    │   │   └── hooks/
    │   │       └── useUsers.js    # Users fetch + search/filter state management
    │   └── DetailPage/
    │       ├── DetailPage.jsx     # Single user detail view (pure renderer)
    │       ├── DetailPage.test.jsx # Unit tests: loading, 404 error, details display
    │       ├── css/
    │       │   └── DetailPage.css # Structured definition list layout for user details
    │       └── hooks/
    │           └── useUserDetail.js # Single user fetch by URL param + state management
    └── services/
        ├── userService.js   # Isolated API service for fetching /users and /users/:id
        └── userService.test.js # Unit tests verifying error handling (404, 500, malformed)
```

---

## 6. Design and Architecture Decisions

1. **Routing Architecture**:
   - `/login`: Public login view. Automatically redirects already authenticated users to `/users`.
   - `/users`: Protected main directory. Redirects unauthenticated users to `/login`.
   - `/users/:id`: Protected detail view. Directly accessible and refresh-safe via URL parameter.
   - `/` & `*`: Catch-all route that navigates to `/users` (which cascades to `/login` if unauthenticated).

2. **Authentication State & Storage**:
   - Managed via React Context (`AuthContext`) and synchronized with `localStorage` under the single key `auth_phone`.
   - Direct access or page refreshes retain authentication.
   - Includes a **Logout** button in the authenticated header (the only permitted extra) to clear storage and return to `/login`.

3. **Data Fetching & Cleanup**:
   - API calls are isolated strictly to `src/services/userService.js`. Pages never contain raw fetch URLs.
   - Every fetch effect uses `AbortController` to abort in-flight requests on unmount or fast navigation, preventing stale updates or double-invocation race conditions in React StrictMode.
   - Non-2xx HTTP responses (`response.ok === false`) and empty objects (`{}` returned on 404 by JSONPlaceholder) throw explicit errors that are caught and surfaced via accessible UI alert banners.

4. **Accessibility (a11y)**:
   - Form inputs have explicit, visible `<label>` tags linked with `htmlFor`/`id`.
   - Error messages are linked using `aria-describedby` and `aria-invalid="true"` with `role="alert"`.
   - High-contrast `:focus-visible` outlines (`3px solid #0b57d0`, `outline-offset: 2px`) provide clear keyboard navigation cues.
   - Minimum 48px touch targets for mobile interactive controls.

5. **Page Architecture — Hooks Extraction**:
   - Each page lives in its own folder (`src/pages/LoginPage/`, `MainPage/`, `DetailPage/`) with co-located `css/` and `hooks/` subdirectories.
   - Page components are **pure renderers**: they contain only JSX markup and delegate all state management, effects, and logic to a custom hook in their local `hooks/` folder (e.g., `useLoginForm`, `useUsers`, `useUserDetail`).
   - Hooks shared across pages (e.g., `useAuth`) live in the global `src/hooks/` directory; global styles and CSS tokens live in `src/css/`.

6. **Responsive Styling**:
   - Built with plain custom CSS using modern CSS variables, CSS Grid with `repeat(auto-fill, minmax(260px, 1fr))`, and Flexbox.
   - Fully responsive and verified at **360px** mobile widths and wide desktop viewports.
