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
