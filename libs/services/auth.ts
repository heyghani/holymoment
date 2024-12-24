'use server';

import DeviceDetector from 'device-detector-js';
// import modules
import { isAxiosError } from 'axios';
import { redirect } from 'next/navigation';

// import auth
import { deleteLoginSession, getLoginSession, setLoginSession } from '@/libs/auth/session';

// import interfaces
import { IResponseHttp, IResponseType, ISession } from '@/libs/interfaces/common';
import { ISignIn, ISignInToken, ISignUp, IVerificationOTP } from '@/libs/interfaces/auth';

// import utils
import { axiosClient, loggerUtils, phoneNumberUtils } from '@/utils';

export const postVerification = async (body: IVerificationOTP, userAgent: string): Promise<IResponseHttp> => {
  try {
    const deviceDetector = new DeviceDetector();
    const device = deviceDetector.parse(userAgent);

    const response = await axiosClient.post('/api/auth/verification', body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'user-agent': userAgent,
        platform: `${device?.client?.name} ${device?.os?.name}, ${device?.client?.version} - ${device?.device?.type}`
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
      message: 'Please verify your phone number we just sent a code via WhatsApp.'
    } as IResponseHttp;
  } catch (error: any) {
    console.log(error.response);
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    loggerUtils.error(`validationOTP, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postSignUp = async (body: ISignUp): Promise<IResponseHttp> => {
  try {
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
      status: status,
      message: 'Thanks for registering! Please verify your phone number we just sent a code via WhatsApp.'
    } as IResponseHttp;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    loggerUtils.error(`register, ${error}`);
    return {
      isSuccess: false,
      status,
      message
    } as IResponseHttp;
  }
};

export const postSignIn = async (body: ISignIn, userAgent: string): Promise<IResponseHttp> => {
  try {
    const deviceDetector = new DeviceDetector();
    const device = deviceDetector.parse(userAgent);

    const response = await axiosClient.post('/api/auth/login', body, {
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
      type: 'user',
      isSelfie: data.data.user.is_selfie_uploaded
    };

    await setLoginSession({
      session: data.data.token,
      sessionCustomer: data.data.customer_token,
      type: type
    });

    console.log('ini data', data);

    return {
      isSuccess: true,
      status: status,
      message: type.isSelfie ? 'Welcome Back!' : 'Now scan your face to find your moment!',
      data: {
        type
      }
    } as IResponseHttp;
  } catch (error: any) {
    console.log(error.response);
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
      message,
      code: error.response.data.data.code
    } as IResponseHttp;
  }
};

export const postSignInByToken = async (token: string, userAgent: string): Promise<IResponseHttp> => {
  try {
    const deviceDetector = new DeviceDetector();
    const device = deviceDetector.parse(userAgent);

    const response = await axiosClient.post(
      '/api/auth/token',
      { token: token },
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'user-agent': userAgent,
          platform: `${device?.client?.name} ${device?.os?.name}, ${device?.client?.version} - ${device?.device?.type}`
        }
      }
    );

    const { status, data } = response;

    if (status >= 400 || !response) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    if (!data.data.token) {
      throw new Error(data?.data?.message || 'Oops! Something went wrong');
    }

    const type: IResponseType = {
      type: 'user',
      isSelfie: data.data.user.is_selfie_uploaded
    };

    await setLoginSession({
      session: data.data.token,
      sessionCustomer: data.data.customer_token,
      type: type
    });

    return {
      isSuccess: true,
      status: status,
      message: type.isSelfie ? 'Welcome Back!' : 'Now scan your face to find your moment!',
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
      message,
      code: error.response.data.code
    } as IResponseHttp;
  }
};

export const postSignout = async (token: string, customerToken: string): Promise<boolean> => {
  try {
    const _ = await axiosClient.post(
      '/api/_sso-customer/logout',
      {},
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
          'customer-token': `${customerToken}`
        }
      }
    );

    return true;
  } catch (error: any) {
    let status = 500;
    let message = 'Oops! Something went wrong';

    if (isAxiosError(error) && error.response) {
      message = error.response.data?.data?.message || message;
      status = error.response.status || status;
    }

    console.log(error);

    loggerUtils.error(`signout, ${error}`);
    return false;
  }
};

export const getSignOut = async () => {
  const session = await getLoginSession();
  const { type, session: token, sessionCustomer } = session as ISession;

  await postSignout(token, sessionCustomer);

  deleteLoginSession();
  if (type.type === 'photographer') {
    redirect('/auth/photographer');
  } else {
    redirect('/');
  }
};
