'use server';

import { isAxiosError } from 'axios';
import { setLoginSession } from '@/_lib/auth/session';
import { IResponseHttp } from '@/_lib/interfaces/common';
import { phoneUtils, axiosClient, loggerUtils } from '@/_utils';
import { IRegister, ISignIn, IVerificationOTP } from '@/_lib/interfaces/auth';

export const fetchRegister = async (body: IRegister): Promise<IResponseHttp> => {
  try {
    body.phone_number = phoneUtils(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/register', body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok'
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`register, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const fetchSignIn = async (body: ISignIn): Promise<IResponseHttp> => {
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
      status: status,
      message: data.data.message || 'ok',
      data: {
        user: data.data.user
      }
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

export const fetchVerification = async (body: IVerificationOTP): Promise<IResponseHttp> => {
  try {
    body.phone_number = phoneUtils(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/verification', body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok'
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`validationOTP, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};
