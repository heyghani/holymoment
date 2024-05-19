import { IUserPhoto } from './user';

export interface ISession {
  session: string;
  user: IResponseUser;
}
export interface IResponseHttp {
  isSuccess: boolean;
  status: number;
  message: string;
  data?: IResponseData;
}

interface IResponseData {
  user?: IResponseUser;
  token?: string;
  image?: IUserPhoto;
}

export interface IResponseUser {
  id?: number;
  username?: number;
  name?: string;
  roles?: IUserRole[];
  phone_number?: string;
  email?: string;
  is_selfie_uploaded?: boolean;
}

interface IUserRole {
  id: number;
  name: string;
}
