export interface IResponseHttp {
  isSuccess: boolean;
  status: number;
  message: string;
  User?: IResponseUser;
  token?: string;
}

interface IResponseUser {
  name: string;
  phone_number: string;
  email: string;
}
