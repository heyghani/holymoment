'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { getLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp } from '@/libs/interfaces/common';
import {
  IAddPhoto,
  ICheckoutPhoto,
  IDirectCheckoutPhoto,
  IGetCurrentCart,
  IPaymentBody,
  IPrecheckBodyPayment
} from '../interfaces/cart';

// import utils
import { axiosClient, loggerUtils } from '@/utils';
import { getSignOut } from './auth';

export const addPhoto = async (body: IAddPhoto): Promise<IResponseHttp> => {
  const session = await getLoginSession();

  try {
    const response = await axiosClient.post('/api/cart/add/photo', body, {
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
      message: data.data.message || 'ok'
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

export const removePhoto = async (param: { photoId: number }): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.delete('/api/cart/remove/photo/' + param.photoId, {
      headers: {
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

export const getCurrentCart = async (param: IGetCurrentCart): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/cart/active?promo_code=' + param.promo_code || '', {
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
          total: data.data.total,
          expired_at: data.data.expired_at,
          is_payment_pending: data.data.is_payment_pending,
          payment_pending_url: data.data.payment_pending_url
        }
      }
    } as IResponseHttp;
  } catch (error) {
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

export const checkoutPhoto = async (body: ICheckoutPhoto): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/cart/checkout/photo', body, {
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
      message: data.data.message || 'ok'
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

export const payment = async (body: IPaymentBody): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/cart/payment', body, {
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
        payment: { ...data.data }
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

export const checkPromo = async (body: { promo_code: string }): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/cart/promo', body, {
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
        promo: data.data
      }
    } as IResponseHttp;
  } catch (error) {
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

export const directCheckoutPhoto = async (body: IDirectCheckoutPhoto): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/cart/direct-checkout', body, {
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
        direct_checkout: data.data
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

export const preCheckPayment = async (body: IPrecheckBodyPayment): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/cart/payment/precheck', body, {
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
        preCheckPayment: data.data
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

export const preDefinedPromo = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/cart/_special_code', {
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
        code: data.data.code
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
