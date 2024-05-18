'use server';
import { phoneUtils, axiosClient, loggerUtils } from '@/_utils';
import { ISignIn } from '../interfaces/signin';
import { IResponseHttp } from '../interfaces/common';
import { isAxiosError } from 'axios';
import { setLoginSession } from '../auth/session';

const fetchSignIn = async (body: ISignIn): Promise<IResponseHttp> => {
  try {
    body.phone_number = phoneUtils(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/login', body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }
    if (!data.data.token) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    await setLoginSession({ session: data.data.token, user: data.data.user });

    return {
      isSuccess: true,
      status: data.data.status,
      message: data.data.message,
      user: data.data.user
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`signin, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export default fetchSignIn;
