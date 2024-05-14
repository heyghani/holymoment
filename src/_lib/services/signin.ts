import { numberUtils } from '@/_utils';
import HttpClient from '@/_utils/httpClient';
import loggerUtils from '@/_utils/logger';

const axiosClient = HttpClient.initializeHttpClient();

interface ISignIn {
  phone_number: string;
}

interface IResponseSignIn {
  status: number;
  message: string;
  isSuccess: boolean;
}

export const fetchSignIn = async (body: ISignIn): Promise<IResponseSignIn> => {
  try {
    body.phone_number = numberUtils.formatMobilePhone(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/register', body, {
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response) {
      return {
        isSuccess: false
      } as IResponseSignIn;
    }

    return response.data;
  } catch (error: any) {
    loggerUtils.error(`signin, ${error}`);
    if (error.response) {
      const responseData = error.response.data;
      return responseData;
    }
    return {
      isSuccess: false
    } as IResponseSignIn;
  }
};

export default {
  fetchSignIn
};
