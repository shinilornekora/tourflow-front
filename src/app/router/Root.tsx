import { useEffect } from 'react';
import { restoreSession } from '@/entities/session';
import { useAppDispatch } from '@/shared/lib/store';
import { Layout } from '../ui/Layout';

/** Корневой элемент: при старте восстанавливает сессию по refresh-cookie и рисует layout. */
export function Root() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);
  return <Layout />;
}
