export interface IResponseHttp {
  isSuccess: boolean;
  status?: number;
  message?: string;
  user?: IResponseUser;
  token?: string;
  user_id?: number;
  uploaded_at: string;
}

export interface IResponseUser {
  id?: number;
  username?: number;
  name: string;
  roles: IUserRole[];
  phone_number?: string;
  email?: string;
  is_selfie_uploaded?: boolean;
}

interface IUserRole {
  id: number;
  name: string;
}

export interface ISession {
  session: string;
  user: IResponseUser;
}
