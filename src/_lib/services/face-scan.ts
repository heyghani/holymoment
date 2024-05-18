'use server';

import { isAxiosError } from 'axios';
import { axiosClient, loggerUtils } from '@/_utils';
import { IResponseHttp } from '../interfaces/common';
import { getLoginSession } from '../auth/session';

const fetchFaceScan = async (body: any): Promise<IResponseHttp> => {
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
      status: data.data.status || status,
      message: data.data.message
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

export default fetchFaceScan;
