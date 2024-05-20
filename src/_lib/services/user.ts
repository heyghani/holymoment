'use server';

import { axiosClient, loggerUtils } from '@/_utils';
import { IResponseHttp } from '../interfaces/common';
import { isAxiosError } from 'axios';
import { deleteLoginSession, getLoginSession } from '../auth/session';
import { redirect } from 'next/navigation';

export const fetchUserData = async (): Promise<IResponseHttp> => {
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
      status: status,
      message: data.data.message || 'ok',
      data: {
        user: data.data.user
      }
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

export const fetchUserFeed = async (page: number): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();
    const response = await axiosClient.get(`/api/photos${page > 1 ? `?page=${page}` : ''}`, {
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
      status: status,
      message: data.data.message || 'ok',
      data: {
        image: {
          image: data.data,
          page: data.meta.current_page,
          lastPage: data.meta.last_page,
          total: data.meta.total
        }
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message,
      data: {
        image: {
          image: [],
          page: 0,
          lastPage: 0,
          total: 0
        }
      }
    } as IResponseHttp;
  }
};

export const fetchFaceScan = async (body: FormData): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();

    const response = await axiosClient.post('/api/selfie', body, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${session?.session}`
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

    loggerUtils.error(`faceScan, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const fetchLogout = async () => {
  deleteLoginSession();
  redirect('/');
};
