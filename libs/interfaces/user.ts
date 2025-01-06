export interface IUserPhoto {
  image: IPhoto[];
  page: number;
  lastPage: number;
  total: number;
}

export interface IPhoto {
  id: number;
  user_id: number;
  selfie: IPhotoSelfie;
  photo: IPhotoData;
  is_at_cart: boolean;
  is_purchased: boolean;
  is_paid_premium: boolean;
  is_free: boolean;
}

export interface IPhotoSelfie {
  user_id: number;
  uploaded_at: string;
}

export interface IPhotoData {
  id: number;
  location: string;
  photographer: IPhotographer;
  uploaded_by: number;
  price: number;
  date_taken: string;
  time_taken: string;
  status: number;
  filename: string;
  url: string;
  download_free_url: string;
  uploaded_date: string;
  is_at_cart: boolean;
  is_purchased: boolean;
  is_paid_premium: boolean;
  is_free: boolean;
}

interface IPhotographer {
  id: number;
  name: string;
  user_id: number;
  profile_image: string;
  username: string;
}
