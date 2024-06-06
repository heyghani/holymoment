import { IPhotoData } from './user';

export interface IDownloadPhoto {
  image: IPhoto[];
  page: number;
  lastPage: number;
  total: number;
}

export interface IPhoto {
  session_id: string;
  photos: {
    photo: IPhotoDownload;
  }[];
  payment_gateway: number;
  purchased_at: string;
}

export interface IPhotoDownload extends IPhotoData {
  download_url: string;
  is_downloaded: boolean;
}
