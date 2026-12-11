import { useState } from 'react';
import { errorMessage } from '@/shared/api';
import { useAuditQuery } from '@/entities/hotel';
import { formatDateTime } from '@/shared/lib/format';
import { Alert, Empty, Pager, Spinner } from '@/shared/ui';
import { actionLabel, actorLabel } from '../lib/labels';

/** Журнал действий по отелю (постранично). */
export function AuditLog({ hotelId }: { hotelId: string }) {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useAuditQuery({ hotel_id: hotelId, page });
  const pages = data ? Math.max(1, Math.ceil(data.total / data.page_size)) : 1;

  return (
    <>
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : !data || data.items.length === 0 ? (
        <Empty>Записей пока нет</Empty>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Когда</th>
                <th>Кто</th>
                <th>Действие</th>
                <th>Объект</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((r) => (
                <tr key={r.id}>
                  <td data-label="Когда">{formatDateTime(r.at)}</td>
                  <td data-label="Кто">{actorLabel(r)}</td>
                  <td data-label="Действие">{actionLabel(r.action)}</td>
                  <td data-label="Объект" className="muted" style={{ fontSize: 12 }}>
                    {r.entity_id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={page} pages={pages} onChange={setPage} />
    </>
  );
}
