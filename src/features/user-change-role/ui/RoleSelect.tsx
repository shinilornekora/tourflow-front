import { errorMessage, type Role, type User } from '@/shared/api';
import { roleLabel } from '@/shared/lib/format';
import { useChangeRoleMutation } from '../api/roleApi';
import { ROLE_OPTIONS } from '../model/roles';

const ROLES: Role[] = ROLE_OPTIONS.map((o) => o.value);

function isRole(v: string): v is Role {
  return ROLES.some((r) => r === v);
}

export function RoleSelect({ user, onError }: { user: User; onError: (message: string) => void }) {
  const [changeRole, { isLoading }] = useChangeRoleMutation();
  return (
    <select
      className="neu-input"
      aria-label={`Роль ${user.email}`}
      value={user.role}
      disabled={isLoading}
      onChange={(e) => {
        const role = e.target.value;
        if (!isRole(role)) return;
        changeRole({ id: user.id, role })
          .unwrap()
          .catch((err: unknown) => onError(errorMessage(err)));
      }}
    >
      {ROLES.map((r) => (
        <option key={r} value={r}>
          {roleLabel[r]}
        </option>
      ))}
    </select>
  );
}
