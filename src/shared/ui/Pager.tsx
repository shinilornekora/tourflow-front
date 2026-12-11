import { Button } from './Button';

/** Переключатель страниц «Назад · 2 из 5 · Вперёд»; при одной странице не рисуется. */
export function Pager({
  page,
  pages,
  onChange,
}: {
  page: number;
  pages: number;
  onChange: (p: number) => void;
}) {
  if (pages <= 1) return null;
  return (
    <div className="row" style={{ justifyContent: 'center' }}>
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Назад
      </Button>
      <span className="muted">
        {page} из {pages}
      </span>
      <Button disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Вперёд
      </Button>
    </div>
  );
}
