import { NavLink, Outlet, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Layout.module.css';

export default function Layout() {
  const { items } = useCart();
  const count = items.reduce((s, it) => s + it.quantity, 0);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>TechShop</Link>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : '')}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? styles.active : '')}>
            Корзина {count > 0 && <span className={styles.badge}>{count}</span>}
          </NavLink>
        </nav>
      </header>
      <aside className={styles.sidebar}>
        <h2>Фильтры</h2>
        <p>Поиск и фильтрация доступны на странице каталога.</p>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        © 2026 TechShop — учебный проект
      </footer>
    </div>
  );
}