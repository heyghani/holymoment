export interface IGetCurrentCart {
  promo_code: string;
}

export interface IAddPhoto {
  photo_ids: number[];
}

export interface ICheckoutPhoto {
  paid: number[];
  free: number[];
  promo_code: string;
}

export interface ICartPhotos {
  plan_type: 'free' | 'paid' | null;
  photoId: number;
}
