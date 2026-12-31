import { PortalHost } from '@rn-primitives/portal';
import { PropsWithChildren } from 'react';
import { ThemeProvider } from './ThemeProvider';
import NotificationsProvider from './NotificationsProvider';
import { NotificationsContextProvider } from '@/store/contexts/notifications.context';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <NotificationsContextProvider>
        <NotificationsProvider />
        {children}
        <PortalHost />
      </NotificationsContextProvider>
    </ThemeProvider>
  );
}
