// import modules
import { AlertColor } from '@mui/material';

export interface Action {
  type: string;
  payload: any;
}

interface NotificationPosition {
  vertical: 'bottom' | 'top';
  horizontal: 'left' | 'center' | 'right';
}

export interface InitialState {
  loginOTP: LoginOTP;
  notification: Notification;
}

export interface Notification {
  show: boolean;
  type: AlertColor;
  position: NotificationPosition;
  message: string;
}

export interface LoginOTP {
  phone_number: string;
}
