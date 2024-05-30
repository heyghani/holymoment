import { IUserPhoto } from './user';

export interface ISession {
  session: string;
  type: IResponseType;
}
export interface IResponseHttp {
  isSuccess: boolean;
  status: number;
  message: string;
  data?: IResponseData;
}

interface IResponseData {
  type?: IResponseType;
  token?: string;
  image?: IUserPhoto;
  user?: IResponseUser;
  location?: IResponseSelect[];
  event?: IResponseSelect[];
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

interface IUserRole {
  id: number;
  name: string;
}
