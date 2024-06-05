import { IPhotoData } from './user';

export interface IBulkUpload {
  photos: BulkImage[];
}

export interface BulkImage {
  photo: string;
  location: string;
  date_taken: string;
  time_taken: string;
  price: string;
  event_tags: string[];
}

export interface IContentData {
  id: number;
  location: string;
  total_photos: number;
  photo_date: string;
  session_id: string;
  session_uploaded_at: string;
}

export interface IPhotoList {
  content: IPhotoData[];
  page: number;
  lastPage: number;
  total: number;
}
