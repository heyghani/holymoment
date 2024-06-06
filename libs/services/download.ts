'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { getLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp } from '@/libs/interfaces/common';

// import utils
import { axiosClient, encryptUtils, loggerUtils } from '@/utils';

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
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const viewTransaction = async (param: { downloadId: number }): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/photo/download/' + param.downloadId, {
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
        cart: {
          session_id: data.data.session_id,
          is_current_active: data.data.is_current_active,
          is_at_checkout: data.data.is_at_checkout,
          photos: data.data.photos,
          free_photos: data.data.free_photos,
          paid_photos: data.data.paid_photos,
          taxes: data.data.taxes,
          promos: data.data.promos,
          total_price: data.data.total,
          total: data.data.photos.length
        }
      }
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const downloadPhoto = async (param: { url: string; filename: string }): Promise<any> => {
  try {
    const session = await getLoginSession();
    const response = await fetch('https://dev-holymoment-v2-be.holywings.id/api/photo/download/2', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${session?.session}`
      }
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const arrayBuffer = await response.arrayBuffer();

    return encryptUtils.arrayBufferToBase64(arrayBuffer);
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`cart, ${error}`);
    throw new Error(message);
  }
};
