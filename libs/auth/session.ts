// import modules
import 'server-only';
import { cookies } from 'next/headers';
import { decrypt, encrypt } from './session-cookies';

// import constant
import { SESSION_AGE, SESSION_NAME } from '@/libs/common/constant';

// import interfaces
import { IResponseType, ISession } from '@/libs/interfaces/common';

// define constant
const sessionAge = parseInt(SESSION_AGE as string) || 86400;
const sessionName = SESSION_NAME || 'token-hwmoment';

export const setLoginSession = async (payload: ISession) => {
  const expiredAt = new Date(Date.now() + sessionAge * 1000);
  const token = payload.session;
  const type = payload.type;
  const customerToken = payload.sessionCustomer;

  const session = await encrypt({ expiredAt, token, customerToken, type });

  cookies().set(sessionName, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiredAt,
    path: '/',
    sameSite: 'lax'
  });
};

export const getLoginSession = async (): Promise<ISession | undefined> => {
  const cookie = cookies().get(sessionName)?.value;
  if (!cookie) {
    return;
  }
  const session = await decrypt(cookie);
  if (!session) {
    return;
  }

  return {
    session: session?.token as string,
    sessionCustomer: session?.customerToken as string,
    type: session?.type as IResponseType
  };
};

export const deleteLoginSession = () => {
  cookies().delete(sessionName);
  return;
};
