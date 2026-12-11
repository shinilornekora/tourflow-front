import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/ui';
import { useLogoutMutation } from '../api/logoutApi';

export function LogoutButton() {
  const [logout, { isLoading }] = useLogoutMutation();
  const navigate = useNavigate();
  return (
    <Button
      small
      disabled={isLoading}
      onClick={() => {
        void logout()
          .unwrap()
          .catch(() => undefined)
          .finally(() => navigate('/'));
      }}
    >
      Выйти
    </Button>
  );
}
