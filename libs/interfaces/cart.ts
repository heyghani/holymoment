import { IPhotoData } from './user';

export interface IGetCurrentCart {
  promo_code: string;
}

export interface IAddPhoto {
  photo_ids: number[];
}

export interface ICheckoutPhoto {
  paid: number[];
  free: number[];
  promo_code?: string;
}

export interface IDirectCheckoutPhoto {
  photo: number;
  promo_code?: string;
}

export interface ICartPhotos {
  plan_type: 'free' | 'premium' | null;
  photoId: number;
}

export type PlanType = '' | 'free' | 'premium';

export interface IPhotos {
  photo_id: number;
  photo: IPhotoData;
  status: number;
  plan_type?: PlanType;
}

export interface IPaymentBody {
  success_redirect_url: string;
  failed_redirect_url: string;
  promo_code?: string;
  session_id?: string;
}

export interface IPrecheckBodyPayment {
  promo_code?: string;
  session_id?: string;
}
