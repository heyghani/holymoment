'use server';
import { axiosClient, loggerUtils } from '@/utils';
import { isAxiosError } from 'axios';
import { getLoginSession } from '../auth/session';
import { IResponseHttp } from '../interfaces/common';

export const postReportBug = async (body: FormData): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();
    const response = await axiosClient.post(
      `/api${session?.type.type === 'photographer' ? '/photographer' : ''}/report-bug`,
      body,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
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
      message: `Successfully Reported`
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`reportBug, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};
