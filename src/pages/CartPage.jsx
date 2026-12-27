import { Link, useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { calcTotal } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import { EmptyState } from '../components/StatusView/StatusView';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const totals = useMemo(
    () => calcTotal(items.reduce((s, it) => s + it.price * it.quantity, 0)),
    [items]
  );

  if (items.length === 0) {
    return (
      <section>
        <h1>Корзина</h1>
        <EmptyState text="Корзина пуста" />
        <Link to="/" className={styles.link}>Перейти в каталог</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Корзина</h1>
      <div className={styles.list}>
        {items.map((it) => (
          <article key={it.productId} className={styles.row}>
            <img
              src={it.image || '/placeholder.svg'}
              alt={it.title}
              onError={(e) => (e.currentTarget.src = '/placeholder.svg')}
              className={styles.thumb}
            />
            <div className={styles.info}>
              <Link to={`/product/${it.productId}`}>{it.title}</Link>
              <span>{formatPrice(it.price)}</span>
            </div>
            <div className={styles.qty}>
              <button onClick={() => updateQuantity(it.productId, -1)} aria-label="Уменьшить">−</button>
              <span>{it.quantity}</span>
              <button onClick={() => updateQuantity(it.productId, 1)} aria-label="Увеличить">+</button>
            </div>
            <button onClick={() => removeItem(it.productId)} className={styles.remove} aria-label="Удалить">✕</button>
          </article>
        ))}
      </div>

      <aside className={styles.totals}>
        <div><span>Подытог:</span><span>{formatPrice(totals.subtotal)}</span></div>
        <div><span>Скидка 5% (от 50 000 ₽):</span><span>−{formatPrice(totals.discount)}</span></div>
        <div><span>НДС 20%:</span><span>{formatPrice(totals.vat)}</span></div>
        <div className={styles.grand}><span>Итого:</span><span>{formatPrice(totals.total)}</span></div>
        <div className={styles.actions}>
          <button onClick={clearCart} className={styles.secondary}>Очистить</button>
          <button onClick={() => navigate('/checkout', { state: { from: '/cart' } })} className={styles.primary}>
            Оформить заказ
          </button>
        </div>
      </aside>
    </section>
  );
}