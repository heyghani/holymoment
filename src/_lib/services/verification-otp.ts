'use server';
import { phoneUtils, axiosClient, loggerUtils } from '@/_utils';
import { IVerificationOTP } from '../interfaces/verification-otp';
import { IResponseHttp } from '../interfaces/common';
import { isAxiosError } from 'axios';

const verificationOTP = async (body: IVerificationOTP): Promise<IResponseHttp> => {
  try {
    body.phone_number = phoneUtils(body.phone_number, '08');
    const response = await axiosClient.post('/api/auth/verification', body, {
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

    loggerUtils.error(`validationOTP, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export default verificationOTP;
