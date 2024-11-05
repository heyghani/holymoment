'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { getLoginSession, setLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp, IResponseType } from '@/libs/interfaces/common';
import {} from '@/libs/interfaces/auth';

// import utils
import { axiosClient, loggerUtils } from '@/utils';
import { getSignOut } from './auth';
import { data } from '@tensorflow/tfjs';

export const postFaceScan = async (body: FormData): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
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

    // update session information
    const type: IResponseType = {
      type: 'user',
      isSelfie: true
    };

    await setLoginSession({
      session: session?.session as string,
      type: type
    });

    return {
      isSuccess: true,
      status: status,
      message: `Your face scan is matched. We're finding photos that look like you!`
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

    loggerUtils.error(`faceScan, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getUserMe = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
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
        user: {
          fullname: data.data.name,
          imageUrl: data.data.imageUrl || 'https://i.pravatar.cc/150?img=12'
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

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message,
      data: {
        user: {
          fullname: '',
          imageUrl: 'https://i.pravatar.cc/150?img=12'
        }
      }
    } as IResponseHttp;
  }
};

export const getResultPhoto = async (
  page: number | null = null,
  outlet_ids: string | null = null
): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  let params = {};
  if (page) {
    params.page = page;
  }
  if (outlet_ids) {
    params.outlet_id = outlet_ids;
  }
  try {
    const response = await axiosClient.get(`/api/photos`, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${session?.session}`
      },
      params
    });

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    if (status == 202) {
      return {
        data: {
          inProgress: true
        }
      } as IResponseHttp;
    }

    return {
      isSuccess: true,
      status: status,
      message: data.data.message || 'ok',
      data: {
        inProgress: false,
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

export const getCountPhoto = async (outlet_ids: string): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get(`/api/photos/count${`?outlet_id=${outlet_ids}`}`, {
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

    if (status == 202) {
      return {
        data: {
          inProgress: true
        }
      } as IResponseHttp;
    }

    return {
      isSuccess: true,
      status: status,
      data: data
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

export const postReportBug = async (body: FormData): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.post('/api/report-bug', body, {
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
      message: `Successfully Reported`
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

    loggerUtils.error(`reportBug, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const checkSelfie = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/selfie/check', {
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
        allowed: data.data.allowed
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

    loggerUtils.error(`user, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};
