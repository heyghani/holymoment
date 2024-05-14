export interface Action {
  type: string;
  payload: any;
}

interface NotificationPosition {
  vertical: 'bottom' | 'top';
  horizontal: 'left' | 'center' | 'right';
}

export interface InitialState {
  notification: Notification;
}

export interface Notification {
  show: boolean;
  message: string;
}
