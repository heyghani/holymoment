'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { deleteLoginSession, getLoginSession, setLoginSession } from '@/libs/auth/session';

// import interfaces
import { IReqQuery, IResponseHttp, IResponsePaidMode, IResponseType } from '@/libs/interfaces/common';
import { ISignInPhotographer } from '@/libs/interfaces/auth';
import { IBulkUpload, IWithdrawRequest } from '@/libs/interfaces/photographer';

// import utils
import { axiosClient, loggerUtils } from '@/utils';
import { getSignOut } from './auth';
import { redirect } from 'next/navigation';
import DeviceDetector from 'device-detector-js';

export const postSignInPhotographer = async (body: ISignInPhotographer, userAgent: string): Promise<IResponseHttp> => {
  try {
    const deviceDetector = new DeviceDetector();
    const device = deviceDetector.parse(userAgent);

    const response = await axiosClient.post('/api/auth/photographer/login', body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'user-agent': userAgent,
        platform: `${device?.client?.name} ${device?.os?.name}, ${device?.client?.version} - ${device?.device?.type}`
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
      type: 'photographer'
      // roles: data.data.user.roles[0]
    };

    await setLoginSession({
      session: data.data.token,
      type: type
    });

    return {
      isSuccess: true,
      status: status,
      message: 'Welcome Back!',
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
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/photographer/photo', body, {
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
      message: data.data.message || 'ok',
      data: { photo: data.data }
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

    loggerUtils.error(`single upload, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getPhotoLocation = async (): Promise<IResponseHttp> => {
  try {
    const response = await axiosClient.get('/api/location', {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    const dataWithIds = data.data.map((item: any, index: number) => ({
      id: index + 1,
      ...item
    }));

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        location: dataWithIds
      }
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`photo location, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getPhotoEvent = async (): Promise<IResponseHttp> => {
  try {
    const response = await axiosClient.get('/api/event', {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      }
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    const dataWithIds = data.data.map((item: any, index: number) => ({
      id: index + 1,
      ...item
    }));

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        event: dataWithIds
      }
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`event location, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postTemporaryPhoto = async (body: FormData): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/photographer/temporary/photo', body, {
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
      message: data.data.message || 'ok',
      data: {
        session_id: data.data.session_id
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

    loggerUtils.error(`temp photo, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postBulkUpload = async (body: IBulkUpload): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('api/photographer/bulk/photo', body, {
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
        session_id: data.data.session_id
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

    loggerUtils.error(`bulk upload, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getNotificationPhotographer = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/photographer/notifications', {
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
        notification: {
          notification: data.data,
          page: data.meta.current_page,
          lastPage: data.meta.last_page,
          total: data.meta.total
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

    loggerUtils.error(`notification, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getContentPhotoList = async (body: IReqQuery): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const queryString = Object.keys(body)
      .filter(key => body[key as keyof IReqQuery] !== undefined && body[key as keyof IReqQuery] !== '')
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(body[key as keyof IReqQuery] as string)}`)
      .join('&');

    const response = await axiosClient.get(`/api/photographer/photosBySession?${queryString}`, {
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
        content: {
          content: data.data,
          page: data.meta.current_page,
          lastPage: data.meta.last_page,
          total: data.meta.total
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

    loggerUtils.error(`content, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getContentPhotoDetail = async (id: string): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/photosBySession/${id}`, {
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
        contentDetail: {
          id: data.data.id,
          location: data.data.location,
          total_photos: data.data.total_photos,
          photo_date: data.data.photo_date,
          session_id: data.data.session_id,
          session_uploaded_at: data.data.session_uploaded_at,
          photos: data.data.photos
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

    loggerUtils.error(`content, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postUpdatePhotoDetail = async (id: string, body: FormData): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post(`/api/photographer/photo/edit/${id}`, body, {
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
      message: data.data.message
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

    loggerUtils.error(`update photo, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getTotalEarnings = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/metric/earning`, {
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
      data: { total_earning: data.data }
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

    loggerUtils.error(`earnings, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getTotalDownload = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/metric/downloaded`, {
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
      data: { total_downloaded: data.data }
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

    loggerUtils.error(`total downloaded, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getTotalSold = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/metric/sold`, {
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
      data: { sold: data.data }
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

    loggerUtils.error(`total sold, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getTotalUploaded = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/metric/uploaded_photo`, {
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
      data: { total_uploaded_photo: data.data }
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
    loggerUtils.error(`metric photo, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getPhotoList = async (page: number) => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/photos/downloaded${page > 1 ? `?page=${page}` : ''}`, {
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
        photoList: {
          content: data.data,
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

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getWithdrawList = async (body: IReqQuery, isPending: boolean): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const queryString = Object.keys(body)
      .filter(key => body[key as keyof IReqQuery] !== undefined && body[key as keyof IReqQuery] !== '')
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(body[key as keyof IReqQuery] as string)}`)
      .join('&');

    const response = await axiosClient.get(
      `/api/photographer/withdraw/history${isPending ? '/pending' : ''}?${queryString}`,
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${session?.session}`
        }
      }
    );

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        withdrawList: {
          data: data.data,
          page: data.meta.current_page,
          total: data.meta.total,
          lastPage: data.meta.last_page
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

    if (status === 401) {
      await getSignOut();
      return {
        isSuccess: false,
        status,
        message
      };
    }

    loggerUtils.error(`content, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getBalanceInfo = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/withdraw/balance`, {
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
      data: { total_balance: data.data.balance }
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

    loggerUtils.error(`earnings, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postWithdrawRequest = async (body: IWithdrawRequest) => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post(`/api/photographer/withdraw/process`, body, {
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
      message: data.data.message || 'Request Withdraw has been submitted'
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';
    console.log(error.response);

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

    loggerUtils.error(`earnings, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getAllBankData = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photographer/withdraw/banks`, {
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
      data: { bankList: data.data }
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

    loggerUtils.error(`total downloaded, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getPaidMode = async (): Promise<IResponsePaidMode> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/paid_mode`, {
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
      status: status,
      paid_mode: data.data.paid_mode
    };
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
        status,
        message
      };
    }

    loggerUtils.error(`get paid mode, ${error}`);
    return {
      status,
      message
    };
  }
};
