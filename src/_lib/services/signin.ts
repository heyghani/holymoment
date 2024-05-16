import { numberUtils } from '@/_utils';
import HttpClient from '@/_utils/httpClient';
import loggerUtils from '@/_utils/logger';

const axiosClient = HttpClient.initializeHttpClient();

interface ISignIn {
  phone_number: string;
}

interface IResponseSignIn {
  isSuccess: boolean;
  user?: IResponseUser;
  token?: string;
  status: number;
  message: string;
}

interface IResponseUser {
  name: string;
  phone_number: string;
  email: string;
}

export const fetchSignIn = async (body: ISignIn): Promise<IResponseSignIn> => {
  try {
    body.phone_number = numberUtils.formatMobilePhone(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/login', body, {
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response) {
      return {
        isSuccess: false,
        message: 'terjadi kesalahan pada sistem',
        status: 502
      } as IResponseSignIn;
    }

    return {
      isSuccess: true,
      message: response.data.data.message,
      status: response.data.data.status
    } as IResponseSignIn;
  } catch (error: any) {
    loggerUtils.error(`signin, ${error}`);

    if (error.response) {
      return {
        isSuccess: false,
        message: error.response.data.data.message,
        status: error.response.data.data.status
      } as IResponseSignIn;
    }

    return {
      isSuccess: false,
      message: 'terjadi kesalahan pada sistem',
      status: 500
    } as IResponseSignIn;
  }
};

export default {
  fetchSignIn
};
