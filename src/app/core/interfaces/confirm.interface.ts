import { ToastType } from '@core/types/toast.types';

export interface ConfirmInterface {
  title: string;
  message: string;
  type: ToastType;
}
