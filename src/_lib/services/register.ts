import { numberUtils } from '@/_utils';
import HttpClient from '@/_utils/httpClient';
import loggerUtils from '@/_utils/logger';

const axiosClient = HttpClient.initializeHttpClient();

interface IRegister {
  email: string;
  phone_number: string;
  fullname: string;
}

interface IResponseRegister {
  status: number;
  message: string;
  isSuccess: boolean;
}

export const fetchRegister = async (body: IRegister): Promise<IResponseRegister> => {
  try {
    body.phone_number = numberUtils.formatMobilePhone(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/register', body, {
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response) {
      return {
        isSuccess: false,
        message: 'terjadi kesalahan pada sistem',
        status: 502
      } as IResponseRegister;
    }

    return {
      isSuccess: true,
      message: response.data.data.message,
      status: response.data.data.status
    } as IResponseRegister;
  } catch (error: any) {
    loggerUtils.error(`register, ${error}`);

    if (error.response) {
      return {
        isSuccess: false,
        message: error.response.data.data.message,
        status: error.response.data.data.status
      } as IResponseRegister;
    }

    return {
      isSuccess: false,
      message: 'terjadi kesalahan pada sistem',
      status: 500
    } as IResponseRegister;
  }
};

export default {
  fetchRegister
};
