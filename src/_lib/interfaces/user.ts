export interface IUserPhoto {
  image: IPhoto[];
  currentPage?: number;
  lastPage?: number;
  from?: number;
  limit?: number;
  total?: number;
}

export interface IPhoto {
  id: number;
  user_id: number;
  selfie: IPhotoSelfie;
  photo: IPhotoData;
  is_purchased: boolean;
}

export interface IPhotoSelfie {
  user_id: number;
  uploaded_at: string;
}

export interface IPhotoData {
  id: number;
  location: string;
  uploaded_by: number;
  price: number;
  date_taken: string;
  time_taken: string;
  status: number;
  filename: string;
  url: string;
  uploaded_date: string;
}

export interface IRequestPhoto {}
