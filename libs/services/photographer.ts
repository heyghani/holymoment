'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { getLoginSession, setLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp, IResponseType } from '@/libs/interfaces/common';
import { ISignInPhotographer } from '@/libs/interfaces/auth';

// import utils
import { axiosClient, loggerUtils } from '@/utils';

export const postSignInPhotographer = async (body: ISignInPhotographer): Promise<IResponseHttp> => {
  try {
    const response = await axiosClient.post('/api/auth/photographer/login', body, {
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

    const type: IResponseType = {
      type: 'photographer',
      roles: data.data.user.roles[0]
    };

    await setLoginSession({
      session: data.data.token,
      type: type
    });

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        type
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    loggerUtils.error(`signin, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postSingleUpload = async (body: FormData): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();
    const response = await axiosClient.post('/api/photographer/photo', body, {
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

    if (!data.data.token) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    const type: IResponseType = {
      type: 'photographer',
      roles: data.data.user.roles[0]
    };

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        type
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    loggerUtils.error(`signin, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};
