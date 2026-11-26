import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';

export default function Layout() {
  return (
    <div className="app-layout">
      <Header />
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
