'use server';

import { axiosClient, loggerUtils } from '@/_utils';
import { IResponseHttp } from '../interfaces/common';
import { isAxiosError } from 'axios';
import { getLoginSession } from '../auth/session';

const fetchUserData = async (): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();
    const response = await axiosClient.get('/api/auth/me', {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${session?.session}`
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: data.data.status,
      message: data.data.message,
      user: data.data.user
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export default fetchUserData;
