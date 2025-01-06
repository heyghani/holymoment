'use server';
// import modules
import axios, { isAxiosError } from 'axios';

// import auth
import { deleteLoginSession, getLoginSession } from '@/libs/auth/session';

// import constant
import { API_URL } from '@/libs/common/constant';

// import interfaces
import { IResponseHttp } from '@/libs/interfaces/common';

// import utils
import { axiosClient, encryptUtils, loggerUtils } from '@/utils';
import { getSignOut } from './auth';
import { redirect } from 'next/navigation';

export const getPurchasedPhoto = async (page: number): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photos/purchased${page > 1 ? `?page=${page}` : ''}`, {
      headers: {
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
        download: {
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

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      } as IResponseHttp;
    }

    loggerUtils.error(`download, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const viewTransaction = async (session_id: string): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/photos/purchased/' + session_id, {
      headers: {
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
        view_transaction: { ...data.data }
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      } as IResponseHttp;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const downloadPhoto = async (url: string): Promise<any> => {
  const session = await getLoginSession();

  try {
    const response = await axiosClient.get(`${url}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${session?.session}`
      }
    });

    const { status, data } = response;

    if (response.status >= 400) {
      throw new Error('Network response was not ok');
    }

    return {
      isSuccess: true,
      status,
      data
    };
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      } as IResponseHttp;
    }

    loggerUtils.error(`download, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const downloadPhotoBlob = async (url: string): Promise<any> => {
  try {
    const response = await axios.get(`${url}`, {
      method: 'GET',
      responseType: 'arraybuffer'
    });

    if (response.status >= 400) {
      throw new Error('Network response was not ok');
    }

    const arrayBuffer = response.data;

    return encryptUtils.arrayBufferToBase64(arrayBuffer);
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      } as IResponseHttp;
    }

    loggerUtils.error(`download, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const detailPhoto = async (photoId: number): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photo/${photoId}`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${session?.session}`
      }
    });

    const { status, data } = response;

    console.log(data);

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        detail_photo: data.data
      }
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      } as IResponseHttp;
    }

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message,
      data: {
        inProgress: false
      }
    } as IResponseHttp;
  }
};
