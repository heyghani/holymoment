'use server';
import { phoneUtils, axiosClient, loggerUtils } from '@/_utils';
import { isAxiosError } from 'axios';
import { IRegister } from '../interfaces/register';
import { IResponseHttp } from '../interfaces/common';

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
      status: data.data.status,
      message: data.data.message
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

export default fetchRegister;
