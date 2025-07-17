import { IPhotos } from './cart';
import { IPhotoData, IUserPhoto } from './user';
import { IContentData, IPhotoList, IWithdrawData } from './photographer';
import { IDownloadPhoto, IPhotoDownload } from './download';

export interface ISession {
  session: string;
  sessionCustomer: string;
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
  bankList?: IResponseSelect[];
  cart?: IResponseCart;
  session_id?: string;
  payment?: IResponsePayment;
  notification?: INotificationList;
  notificationDetail?: INotification;
  content?: IContentList;
  contentDetail?: IContentDetail;
  total_earning?: IMetricData;
  total_uploaded_photo?: IMetricData;
  total_downloaded?: IMetricData;
  sold?: IMetricData;
  photo?: IPhotoData;
  photoList?: IPhotoList;
  download?: IDownloadPhoto;
  view_transaction?: IResponseViewTransaction;
  url_download?: string;
  withdrawList?: IWithdrawList;
  report_content?: IResponseReportContent;
  promo?: IPromos;
  direct_checkout?: IResponseDirectCheckout;
  detail_photo?: IPhotoData;
  commission?: string | number;
  withdraw?: string | number;
  preCheckPayment?: IPreCheckPayment;
  faq?: IResponseFAQ[];
  direct_chat?: IResponseDirectChat;
  account_setting?: IResponseAccountSetting;
  total_balance?: string | number;
  isSelfie?: boolean;
  code?: string;
  allowed?: boolean;
}

export interface IResponseAccountSetting {
  account_setting_link: string;
  status: number;
}

export interface IResponseDirectChat {
  direct_chat_link: string;
  status: number;
}

export interface IPreCheckPayment {
  bypass_payment: boolean;
  session_id: string;
}

export interface IResponseReportContent {
  types: string[];
  status: number;
}

export interface IResponseSelect {
  id?: number;
  name: string;
  icon?: string;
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
  expired_at: string | null;
  is_payment_pending: boolean;
  payment_pending_url: string | null;
}

export interface IResponseDirectCheckout {
  session_id: string;
  payment_status: number;
  user_id: number;
  is_current_active: boolean;
  is_at_checkout: boolean;
  checkout_at: string | null;
  photos: IPhotos[];
  total: number;
  free_photos: IPhotos[];
  paid_photos: IPhotos[];
  taxes: ITaxes[];
  promos: IPromos[];
  expired_at: string | null;
  is_payment_pending: boolean;
  payment_pending_url: string | null;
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
  discount_type: 'FixPrice' | 'Percentage';
  raw_value: number;
}

export interface IPromos {
  id: number;
  name: string;
  code: string;
  value: string;
  discount_type: 'FixPrice' | 'Percentage';
  raw_value: number;
}

export interface INotificationList {
  notification: INotification[];
  page: number;
  lastPage: number;
  total: number;
}

export interface INotification {
  id: number;
  title: string;
  created_at: string;
  short_content: string;
  content: string;
  icon: string | null;
  banner_image: string | null;
  notification_type: 'Content' | 'OpenApp' | 'Redirect' | 'DirectAccess' | 'Download';
  payload: any;
  is_read: boolean;
}

export interface IContentList {
  content: IContentData[] | [];
  page: number;
  lastPage: number;
  total: number;
}

export interface IContentDetail extends IContentData {
  photos: IPhotoData[];
}

export interface IWithdrawList {
  data: IWithdrawData[] | [];
  page: number;
  lastPage: number;
  total: number;
}

export interface IResponseViewTransaction {
  session_id: string;
  photos: IPhotoDownload[];
  payment_gateway: string;
  purchased_at: string;
  taxes: ITaxes[];
  promos: IPromos[];
  free: IPhotoDownload[];
  paid: IPhotoDownload[];
}

export interface IResponseFAQ {
  id: number;
  name: string;
  items: FAQItems[];
}

interface FAQItems {
  id: number;
  title: string;
  content: string;
}

export interface IMetricData {
  total_uploaded_photo?: number;
  total_downloaded?: number;
  sold?: number;
  total_earning?: number;
  this_month: number;
  last_month: number;
  percentage: number;
  level: 'UP' | 'DOWN' | string;
}

export interface IResponsePaidMode {
  status: number;
  paid_mode?: boolean;
  message?: string;
}
