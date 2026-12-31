import { NotificationsContextType } from '@/types/notifications';
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export const NotificationsContext =
  createContext<NotificationsContextType | null>(null);

export const NotificationsContextProvider = ({
  children,
}: PropsWithChildren) => {
  const [notif, setNotif] = useState<
    NotificationsContextType['notification'] | null
  >(null);

  const onSet: NotificationsContextType['onSet'] = useCallback(value => {
    setNotif(value);
  }, []);

  const onClear: NotificationsContextType['onClear'] = useCallback(() => {
    setNotif(null);
  }, []);

  const values: NotificationsContextType = useMemo(
    () => ({
      notification: notif,
      onSet,
      onClear,
    }),
    [notif, onSet, onClear],
  );

  return <NotificationsContext value={values}>{children}</NotificationsContext>;
};

export const useNotificationsCtx = () => {
  const ctx = useContext(NotificationsContext);

  if (!ctx)
    throw new Error(
      'useNotificationsCtx must be used within a NotificationsContextProvider',
    );

  return ctx;
};
