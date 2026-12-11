import { useState } from 'react';
import { errorMessage } from '@/shared/api';
import { useUsersQuery, type UsersFilter } from '@/entities/user';
import { RoleSelect } from '@/features/user-change-role';
import { Alert, Spinner } from '@/shared/ui';
import { initialUsersFilter, UsersSearch } from './UsersSearch';

/** Поиск пользователей и смена ролей (админ). */
export function UsersTable() {
  const [filter, setFilter] = useState<UsersFilter>(initialUsersFilter);
  const [roleError, setRoleError] = useState<string | null>(null);
  const { data: users = [], isLoading, error } = useUsersQuery(filter);

  return (
    <>
      <UsersSearch onSearch={setFilter} />
      {(error || roleError) && <Alert>{error ? errorMessage(error) : roleError}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Пользователь</th>
                <th>ID</th>
                <th>Роль</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td data-label="Пользователь">
                    <div className="cell-text">
                      <b>{u.full_name}</b>
                      <div className="muted">{u.email}</div>
                    </div>
                  </td>
                  <td data-label="ID" className="muted" style={{ fontSize: 12 }}>
                    {u.id}
                  </td>
                  <td data-label="Роль">
                    <RoleSelect user={u} onError={setRoleError} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
