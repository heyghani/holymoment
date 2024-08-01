import { IPhotoData } from './user';

export interface IDownloadPhoto {
  image: IPhoto[];
  page: number;
  lastPage: number;
  total: number;
}

export interface IPhoto {
  session_id: string;
  photos: IPhotoDownload[];
  payment_gateway: number;
  purchased_at: string;
  is_pending: boolean;
}

export interface IPhotoDownload {
  download_url: string;
  is_downloaded: boolean;
  photo: IPhotoData;
  status: number;
}
