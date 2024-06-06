import { IPhotos } from './cart';
import { IPhotoData, IUserPhoto } from './user';
import { IContentData, IPhotoList } from './photographer';
import { IDownloadPhoto } from './download';

export interface ISession {
  session: string;
  type: IResponseType;
}
export interface IResponseHttp {
  isSuccess: boolean;
  status: number;
  message: string;
  code?: string;
  data?: IResponseData;
}

export interface IReqQuery {
  page?: string;
  query?: string;
  start_date?: string;
  end_date?: string;
}

interface IResponseData {
  type?: IResponseType;
  token?: string;
  inProgress?: boolean;
  image?: IUserPhoto;
  user?: IResponseUser;
  location?: IResponseSelect[];
  event?: IResponseSelect[];
  cart?: IResponseCart;
  session_id?: string;
  payment?: IResponsePayment;
  notification?: INotificationList;
  content?: IContentList;
  contentDetail?: IContentDetail;
  total_earning?: string | number;
  total_uploaded_photo?: string | number;
  total_downloaded?: string | number;
  sold?: string | number;
  photoList?: IPhotoList;
  download?: IDownloadPhoto;
}

export interface IResponseSelect {
  id?: number;
  name: string;
}

export interface IResponseUser {
  fullname: string;
  imageUrl: string;
}

export interface IResponseType {
  type: 'user' | 'photographer';
  roles?: IUserRole[];
  isSelfie?: boolean;
}

export interface IResponseCart {
  session_id: string;
  is_current_active: boolean;
  is_at_checkout: boolean;
  photos: IPhotos[];
  total: number;
  free_photos: IPhotos[];
  paid_photos: IPhotos[];
  taxes: ITaxes[];
  promos: IPromos[];
  total_price: number;
}

export interface IResponsePayment {
  is_payment_pending: boolean;
  checkout_url: string;
  amount: number;
  session_id: string;
}

interface IUserRole {
  id: number;
  name: string;
}

interface ITaxes {
  id: number;
  name: string;
  value: string;
}

interface IPromos {
  id: number;
  name: string;
  code: string;
  value: string;
}

export interface INotificationList {
  notification: INotification[];
  page: number;
  lastPage: number;
  total: number;
}

export interface INotification {}

export interface IContentList {
  content: IContentData[] | [];
  page: number;
  lastPage: number;
  total: number;
}

export interface IContentDetail extends IContentData {
  photos: IPhotoData[];
}

// "data": [
//   {
//       "session_id": "d9344959-f1f8-499b-b428-1b8a29b1c32c",
//       "photos": [
//           {
//               "photo": {
//                   "id": 515,
//                   "location": "QBIG Gold Dragon",
//                   "uploaded_by": 3,
//                   "price": 100000,
//                   "date_taken": "2024-04-14",
//                   "time_taken": "08:18:31",
//                   "status": 1,
//                   "filename": "mm3qRr9RmRXbbLkCf49ZDlLnKvl3KtglZfzGEwvO.jpg",
//                   "url": "https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/2024/May/31/dBXc0LS527eb58e1-e8ad-44d7-a310-8ac36d3432a3.jpg",
//                   "uploaded_date": "2024-05-20 13:50:20",
//                   "photographer": {
//                       "id": 3,
//                       "user_id": 1161,
//                       "profile_image": "https://customer-api-files.s3.ap-southeast-3.amazonaws.com/hwmomentv2/profile/dWOTAtP9a753e949-d5cb-495f-b919-ae15161c6e5b.png",
//                       "name": "holywings",
//                       "username": "holywings"
//                   }
//               },
//               "download_url": "https://dev-holymoment-v2-be.holywings.id/api/photo/download/2",
//               "is_downloaded": false,
//               "status": 2
//           },
//       ],
//       "payment_gateway": 1,
//       "purchased_at": "2024-06-02 13:20:48"
//   }
// ],
// "links": {
//   "first": "https://dev-holymoment-v2-be.holywings.id/api/photos/purchased?page=1",
//   "last": "https://dev-holymoment-v2-be.holywings.id/api/photos/purchased?page=1",
//   "prev": null,
//   "next": null
// },
// "meta": {
//   "current_page": 1,
//   "from": 1,
//   "last_page": 1,
//   "links": [
//       {
//           "url": null,
//           "label": "&laquo; Previous",
//           "active": false
//       },
//       {
//           "url": "https://dev-holymoment-v2-be.holywings.id/api/photos/purchased?page=1",
//           "label": "1",
//           "active": true
//       },
//       {
//           "url": null,
//           "label": "Next &raquo;",
//           "active": false
//       }
//   ],
//   "path": "https://dev-holymoment-v2-be.holywings.id/api/photos/purchased",
//   "per_page": 15,
//   "to": 1,
//   "total": 1
// }
