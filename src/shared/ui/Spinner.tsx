export function Spinner({ label = 'Загрузка' }: { label?: string }) {
  return <div className="spinner" role="progressbar" aria-label={label} />;
}
