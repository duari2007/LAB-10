import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { validateCheckout } from '../utils/validators';
import { calcTotal } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import styles from './CheckoutPage.module.css';

const MAX_COMMENT = 200;

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    deliveryType: '',
    comment: '',
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateCheckout(values);
  const totals = useMemo(
    () => calcTotal(items.reduce((s, it) => s + it.price * it.quantity, 0)),
    [items]
  );

  const showError = (field) =>
    submitted || touched[field] ? errors[field] : undefined;

  const setField = (field, value) =>
    setValues((v) => ({ ...v, [field]: value }));

  const onBlur = (field) =>
    setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    clearCart();
    navigate('/', { replace: true });
  };

  return (
    <section>
      <h1>Оформление заказа</h1>

      <form noValidate onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="fullName">ФИО *</label>
          <input
            id="fullName"
            value={values.fullName}
            onChange={(e) => setField('fullName', e.target.value)}
            onBlur={() => onBlur('fullName')}
            aria-invalid={!!showError('fullName')}
            aria-describedby={showError('fullName') ? 'fullName-err' : undefined}
          />
          {showError('fullName') && (
            <span id="fullName-err" role="alert" className={styles.error}>
              {showError('fullName')}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            onBlur={() => onBlur('email')}
            aria-invalid={!!showError('email')}
            aria-describedby={showError('email') ? 'email-err' : undefined}
          />
          {showError('email') && (
            <span id="email-err" role="alert" className={styles.error}>
              {showError('email')}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Телефон *</label>
          <input
            id="phone"
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            onBlur={() => onBlur('phone')}
            aria-invalid={!!showError('phone')}
            aria-describedby={showError('phone') ? 'phone-err' : undefined}
          />
          {showError('phone') && (
            <span id="phone-err" role="alert" className={styles.error}>
              {showError('phone')}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="address">Адрес *</label>
          <input
            id="address"
            value={values.address}
            onChange={(e) => setField('address', e.target.value)}
            onBlur={() => onBlur('address')}
            aria-invalid={!!showError('address')}
            aria-describedby={showError('address') ? 'address-err' : undefined}
          />
          {showError('address') && (
            <span id="address-err" role="alert" className={styles.error}>
              {showError('address')}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="deliveryType">Способ доставки *</label>
          <select
            id="deliveryType"
            value={values.deliveryType}
            onChange={(e) => setField('deliveryType', e.target.value)}
            onBlur={() => onBlur('deliveryType')}
            aria-invalid={!!showError('deliveryType')}
            aria-describedby={showError('deliveryType') ? 'deliveryType-err' : undefined}
          >
            <option value="">— выберите —</option>
            <option value="courier">Курьер</option>
            <option value="pickup">Самовывоз</option>
          </select>
          {showError('deliveryType') && (
            <span id="deliveryType-err" role="alert" className={styles.error}>
              {showError('deliveryType')}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="comment">Комментарий к заказу</label>
          <textarea
            id="comment"
            value={values.comment}
            maxLength={MAX_COMMENT}
            onChange={(e) => setField('comment', e.target.value)}
            onBlur={() => onBlur('comment')}
          />
          <span className={styles.counter}>
            {values.comment.length} / {MAX_COMMENT}
          </span>
        </div>

        <aside className={styles.summary}>
          <div><span>Подытог:</span><span>{formatPrice(totals.subtotal)}</span></div>
          <div><span>Скидка:</span><span>−{formatPrice(totals.discount)}</span></div>
          <div><span>НДС:</span><span>{formatPrice(totals.vat)}</span></div>
          <div className={styles.grand}><span>Итого:</span><span>{formatPrice(totals.total)}</span></div>
        </aside>

        <button type="submit" className={styles.submit}>
          Подтвердить заказ
        </button>
      </form>
    </section>
  );
}