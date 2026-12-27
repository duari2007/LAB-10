import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.wrap}>
      <h1>404</h1>
      <p>Страница не найдена.</p>
      <Link to="/" className={styles.link}>На главную</Link>
    </section>
  );
}