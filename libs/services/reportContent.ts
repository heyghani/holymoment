'use server';
// import modules
import { isAxiosError } from 'axios';

// import auth
import { getLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp } from '@/libs/interfaces/common';
import { BodyReportContent } from '../interfaces/reportContent';

// import utils
import { axiosClient, loggerUtils } from '@/utils';

export const reportContent = async (body: BodyReportContent): Promise<IResponseHttp> => {
  try {
    const session = await getLoginSession();

    const response = await axiosClient.post('/api/report-content', body, {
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
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`report-content, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const getReportContent = async (): Promise<IResponseHttp> => {
  const session = await getLoginSession();
  try {
    const response = await axiosClient.get('/api/report-content/type', {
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
        report_content: data.data
      }
    } as IResponseHttp;
  } catch (error) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.data?.data?.status || status;
    }

    loggerUtils.error(`report-content, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};
