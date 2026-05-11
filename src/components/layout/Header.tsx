import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import styles from '@/components/layout/Header.module.css';

export default function Header() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <ShoppingBag size={22} />
          <span>ProductHub</span>
        </Link>

        <nav className={styles.nav}>
          <Link
            to="/"
            className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
          >
            Listings
          </Link>
          <Link
            to="/admin"
            className={`${styles.navLink} ${location.pathname === '/admin' ? styles.active : ''}`}
          >
            <LayoutDashboard size={15} />
            Admin
          </Link>
        </nav>

        <div className={styles.actions}>
          {user && (
            <span className={styles.email}>{user.email}</span>
          )}
          <button onClick={signOut} className={styles.signOutBtn} title="Sign out">
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
