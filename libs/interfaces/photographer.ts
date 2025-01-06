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
  is_free: number;
  event_tags: string[];
}

export interface IContentData {
  id: number;
  location: string;
  total_photos: number;
  photo_date: string;
  session_id: string;
  session_uploaded_at: string;
  in_progress: number;
}

export interface IPhotoList {
  content: IPhotoData[] | [];
  page: number;
  lastPage: number;
  total: number;
}

export interface IWithdrawData {
  id: number;
  status: 'Accepted' | 'Rejected' | 'Recieved';
  requested_at: 'string';
  payout_request: number;
  destination_bank: 'string';
  destination_value: 'string';
}

export interface IWithdrawRequest {
  payout_request: number;
  payout_target: string;
  payout_target_value: string;
}
