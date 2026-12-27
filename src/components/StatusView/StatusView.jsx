export function Loader() {
  return <div role="status" aria-live="polite">Загрузка…</div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" style={{ padding: 16, color: 'var(--color-danger)' }}>
      <p>Ошибка: {message}</p>
      {onRetry && <button onClick={onRetry}>Повторить</button>}
    </div>
  );
}

export function EmptyState({ text = 'Ничего не найдено' }) {
  return <p style={{ padding: 16, color: 'var(--color-muted)' }}>{text}</p>;
}