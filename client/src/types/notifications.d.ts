export type NotifiactionsTypes = 'error' | 'warning' | 'success';

export interface NotificationType {
  notif: {
    code: string;
    title: string;
    description: string;
  };
  type: NotifiactionsTypes;
  duration: number;
}

export interface NotificationsContextType {
  notification: NotificationType | null;
  onSet: (notif: NotificationType) => void;
  onClear: () => void;
}
