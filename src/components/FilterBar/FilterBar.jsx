import { useState, useEffect } from 'react';
import { validateRange } from '../../utils/validators';
import styles from './FilterBar.module.css';

export default function FilterBar({ filters, onChange }) {
  const [local, setLocal] = useState(filters);
  const [errors, setErrors] = useState({});

  useEffect(() => { setLocal(filters); }, [filters]);

  const update = (field, value) => {
    const next = { ...local, [field]: value };
    setLocal(next);
    const errs = validateRange(next.priceMin, next.priceMax);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onChange(next);
  };

  return (
    <section className={styles.bar} aria-label="Фильтры товаров">
      <input
        type="search"
        placeholder="Поиск по названию…"
        value={local.query}
        onChange={(e) => update('query', e.target.value)}
        className={styles.input}
        aria-label="Поиск по названию"
      />
      <input
        type="text"
        placeholder="Категория"
        value={local.category}
        onChange={(e) => update('category', e.target.value)}
        className={styles.input}
        aria-label="Категория"
      />
      <input
        type="number"
        placeholder="Цена от"
        value={local.priceMin}
        onChange={(e) => update('priceMin', e.target.value)}
        aria-invalid={!!errors.min}
        aria-describedby={errors.min ? 'min-err' : undefined}
        className={styles.input}
      />
      <input
        type="number"
        placeholder="Цена до"
        value={local.priceMax}
        onChange={(e) => update('priceMax', e.target.value)}
        aria-invalid={!!errors.max || !!errors.range}
        aria-describedby={errors.max || errors.range ? 'max-err' : undefined}
        className={styles.input}
      />
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={local.inStockOnly}
          onChange={(e) => update('inStockOnly', e.target.checked)}
        />
        Только в наличии
      </label>
      {errors.range && (
        <span id="max-err" role="alert" className={styles.error}>
          {errors.range}
        </span>
      )}
    </section>
  );
}